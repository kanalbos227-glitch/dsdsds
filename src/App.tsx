import { useEffect, useMemo, useState } from 'react';
import { AtmospherePanel } from './components/AtmospherePanel';
import { BlackwaterSection } from './components/BlackwaterSection';
import { CampExtrasSection } from './components/CampExtrasSection';
import { GangRosterSection } from './components/GangRosterSection';
import { GangThoughtsDrawer } from './components/GangThoughtsDrawer';
import { HeroSection } from './components/HeroSection';
import { JournalModal } from './components/JournalModal';
import { RoleAssignmentSection } from './components/RoleAssignmentSection';
import { SaveTransferModal } from './components/SaveTransferModal';
import { StorySection } from './components/StorySection';
import { TopBar } from './components/TopBar';
import {
  GANG_MEMBERS,
  createDefaultState,
  getApproachById,
  getMemberById,
  getMemberDisplayAge,
  getRoleById,
} from './data/campData';
import {
  CHAPTER_41_CAMP_BRAWL_FALLBACK,
  CHAPTER_42_HOSEA_DEATH,
  CHAPTER_44_TIME_JUMP,
} from './data/restoredCampaign';
import { CUSTOM_CHOICE_ID, STORY_SCENES } from './data/storyScenes';
import {
  buildRelationsPromptSummary,
  computeCampRelations,
  computeGangThoughts,
} from './utils/relations';
import {
  BlackwaterApproachId,
  CampRoleId,
  CustomChoiceResponse,
  MemberId,
  PersistedCampState,
  RequestedPacing,
  StoryScene,
  SupplyLevels,
} from './types/story';
import {
  computeStoryTimeline,
  hasReached1885Era,
  isChapter44TimeJumpScene,
} from './utils/storyTimeline';

const STORAGE_KEY = 'vdl-1882-camp-state-v4';

function ensureMicahPath(scene: StoryScene, chapterNumber: number): StoryScene {
  if (chapterNumber < 7) return scene;
  const hasMicah = scene.choices.some((c) => c.pathLabel === "Micah'ın Yolu");
  if (hasMicah) return scene;

  const micahChoice = {
    id: `${scene.id}-micah-auto`,
    pathLabel: "Micah'ın Yolu" as const,
    label: '“Fazla beklemenin faydası yok; şimdi hızlıca bastırıp işi bitirelim.”',
    sublabel: 'Hızlı ve sert hamle · Hazırlık +11, Gizlilik -6',
    outcomeProse:
      'Micah’ın gözlerinde karanlık bir kıvılcım parladı ve elini kemerindeki altıpatlara götürdü. “Sonunda korkmadan konuşan biri çıktı,” diye fısıldadı. Gerilim yükselirken geri dönüşün her an daha zorlaşacağını hissettim.',
    journalLine:
      'Micah’ın yolunu seçip beklemek yerine hızlı ve sert bir hamleden yana tavır aldım.',
    moraleDelta: -2,
    stealthDelta: -6,
    readinessDelta: 11,
    trustTarget: 'micah' as const,
    trustDelta: 2,
  };

  const instinctIdx = scene.choices.findIndex((c) => c.pathLabel === 'Kendi İçgüdün');
  const nextChoices = [...scene.choices];
  if (instinctIdx >= 0) {
    nextChoices.splice(instinctIdx, 0, micahChoice);
  } else {
    nextChoices.push(micahChoice);
  }
  return { ...scene, choices: nextChoices };
}

function romanToArabic(roman: string): number {
  const values: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const cur = values[roman[i]] ?? 0;
    const next = values[roman[i + 1]] ?? 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}

function normalizeChapterLabel(text: string): string {
  return text.replace(/\bBölüm ([IVXLCDM]+)\b/g, (_m, r: string) => `Bölüm ${romanToArabic(r)}`);
}

function normalizeSceneChapter(scene: StoryScene): StoryScene {
  return {
    ...scene,
    chapterNumber: normalizeChapterLabel(scene.chapterNumber),
    title: normalizeChapterLabel(scene.title),
  };
}

function loadInitialState(): PersistedCampState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const defaults = createDefaultState();
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PersistedCampState>;

    // If stored data has fewer scenes than our 27 chapters, upgrade to full restored campaign
    const defaultCh27 = defaults.generatedScenes.find(
      (s) => s.id === 'scene-27-weight-of-gold'
    );
    const defaultJ27 = defaults.journalEntries.find(
      (e) => e.id === 'journal-scene-27'
    );
    const genScenes =
      Array.isArray(parsed.generatedScenes) &&
      parsed.generatedScenes.length >= defaults.generatedScenes.length
        ? parsed.generatedScenes.map((scene, idx) => {
            const chapterNum = STORY_SCENES.length + idx + 1;
            const isLegacyCh27 =
              scene.id === 'scene-27-weight-of-gold' &&
              defaultCh27 &&
              (!scene.storyBeats ||
                scene.storyBeats.length < 10 ||
                !scene.location.includes('Sırt Üstü Kamp') ||
                scene.openingParagraphs.some((p) => p.includes('atlı şerif müfrezesi')));
            if (isLegacyCh27 && defaultCh27) {
              return normalizeSceneChapter(defaultCh27);
            }
            if (chapterNum === 41 && scene.id !== CHAPTER_41_CAMP_BRAWL_FALLBACK.id) {
              const sceneText = [
                scene.title,
                ...scene.openingParagraphs,
                ...scene.dialogue.map((d) => d.line),
              ]
                .join(' ')
                .toLowerCase();
              const isLatestCh41 = idx === (parsed.generatedScenes?.length ?? 0) - 1;
              const hasNoChoice = !parsed.choicesByScene?.[scene.id];
              const hasKnifeDuel =
                sceneText.includes('bıçak') &&
                (sceneText.includes('düello') ||
                  sceneText.includes('kesiyor') ||
                  sceneText.includes('kesti'));
              if ((isLatestCh41 || hasNoChoice) && !hasKnifeDuel) {
                return normalizeSceneChapter(CHAPTER_41_CAMP_BRAWL_FALLBACK);
              }
            }
            if (chapterNum === 42 && scene.id !== CHAPTER_42_HOSEA_DEATH.id) {
              const sceneText = [
                scene.title,
                ...scene.openingParagraphs,
                ...scene.dialogue.map((d) => d.line),
              ]
                .join(' ')
                .toLowerCase();
              const isLatestCh42 = idx === (parsed.generatedScenes?.length ?? 0) - 1;
              const hasNoChoice = !parsed.choicesByScene?.[scene.id];
              const hasHoseaDeath =
                sceneText.includes('gözleri kapanıyordu') &&
                sceneText.includes('hosea') &&
                (sceneText.includes('öldü') || sceneText.includes('can vermişti'));
              if ((isLatestCh42 || hasNoChoice) && !hasHoseaDeath) {
                return normalizeSceneChapter(CHAPTER_42_HOSEA_DEATH);
              }
            }
            if (chapterNum === 44) {
              const sceneText = [
                scene.title,
                scene.dateLabel || '',
                ...scene.openingParagraphs,
                ...scene.dialogue.map((d) => `${d.speaker} ${d.line}`),
              ]
                .join(' ')
                .toLowerCase();
              const hasHoseaChoiceLabel = scene.choices.some(
                (c) => c.pathLabel === "Hosea'nın Yolu"
              );
              const hasHoseaLeak =
                sceneText.includes('hosea') ||
                sceneText.includes('gömdüğümüz') ||
                hasHoseaChoiceLabel;
              const hasRewritten1885 =
                sceneText.includes('caleb') &&
                sceneText.includes('clara') &&
                sceneText.includes('silas') &&
                sceneText.includes('1885') &&
                sceneText.includes('paha biçilemez');
              const isLatestCh44 = idx === (parsed.generatedScenes?.length ?? 0) - 1;
              const hasNoChoice = !parsed.choicesByScene?.[scene.id];
              if (hasHoseaLeak || ((isLatestCh44 || hasNoChoice) && !hasRewritten1885)) {
                return normalizeSceneChapter(CHAPTER_44_TIME_JUMP);
              }
            }
            return normalizeSceneChapter(ensureMicahPath(scene, chapterNum));
          })
        : defaults.generatedScenes;

    const jEntries =
      Array.isArray(parsed.journalEntries) &&
      parsed.journalEntries.length >= defaults.journalEntries.length
        ? parsed.journalEntries.map((entry) => {
            if (
              entry.id === 'journal-scene-27' &&
              defaultJ27 &&
              (entry.body.includes('şerif') || entry.body.includes('Kanyonda'))
            ) {
              return {
                ...defaultJ27,
                dateLabel: normalizeChapterLabel(defaultJ27.dateLabel),
                title: normalizeChapterLabel(defaultJ27.title),
              };
            }
            if (
              entry.sceneId === CHAPTER_44_TIME_JUMP.id &&
              entry.source === 'scene' &&
              (/hosea|gömdüğümüz/i.test(entry.body) || /hosea/i.test(entry.title))
            ) {
              const savedChoiceId = parsed.choicesByScene?.[CHAPTER_44_TIME_JUMP.id];
              const matchedChoice =
                CHAPTER_44_TIME_JUMP.choices.find((c) => c.id === savedChoiceId) ??
                CHAPTER_44_TIME_JUMP.choices[0];
              return {
                ...entry,
                dateLabel: normalizeChapterLabel(CHAPTER_44_TIME_JUMP.dateLabel || entry.dateLabel),
                title: `${normalizeChapterLabel(CHAPTER_44_TIME_JUMP.title)} (${matchedChoice.pathLabel})`,
                body: matchedChoice.journalLine,
              };
            }
            return {
              ...entry,
              dateLabel: normalizeChapterLabel(entry.dateLabel),
              title: normalizeChapterLabel(entry.title),
            };
          })
        : defaults.journalEntries;

    const choices = {
      ...defaults.choicesByScene,
      ...(parsed.choicesByScene || {}),
    };

    return {
      assignments: parsed.assignments
        ? { ...defaults.assignments, ...parsed.assignments }
        : defaults.assignments,
      choicesByScene: choices,
      customChoicesByScene: {
        ...defaults.customChoicesByScene,
        ...(parsed.customChoicesByScene || {}),
      },
      customResponsesByScene: {
        ...defaults.customResponsesByScene,
        ...(parsed.customResponsesByScene || {}),
      },
      generatedScenes: genScenes,
      journalEntries: jEntries,
      selectedApproachId: parsed.selectedApproachId ?? defaults.selectedApproachId,
      charterLocked: Boolean(parsed.charterLocked || defaults.charterLocked),
      strongboxBalance:
        typeof parsed.strongboxBalance === 'number'
          ? parsed.strongboxBalance
          : defaults.strongboxBalance,
      supplyLevels: parsed.supplyLevels
        ? { ...defaults.supplyLevels!, ...parsed.supplyLevels }
        : defaults.supplyLevels,
      scoutedLocationIds: Array.isArray(parsed.scoutedLocationIds)
        ? parsed.scoutedLocationIds
        : defaults.scoutedLocationIds,
    };
  } catch {
    return createDefaultState();
  }
}

export default function App() {
  const [state, setState] = useState<PersistedCampState>(loadInitialState);
  const [journalOpen, setJournalOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const [thoughtsOpen, setThoughtsOpen] = useState(false);
  const [isResponding, setIsResponding] = useState(false);
  const [respondError, setRespondError] = useState<string | null>(null);
  const [isAutoChoosing, setIsAutoChoosing] = useState(false);
  const [autoChoiceError, setAutoChoiceError] = useState<string | null>(null);
  const [isGeneratingNext, setIsGeneratingNext] = useState(false);
  const [continueError, setContinueError] = useState<string | null>(null);
  const [requestedPacing, setRequestedPacing] = useState<RequestedPacing>('auto');
  const [rewritingSceneId, setRewritingSceneId] = useState<string | null>(null);
  const [rewriteError, setRewriteError] = useState<string | null>(null);

  const allScenes = useMemo(() => {
    const rawScenes = [...STORY_SCENES, ...state.generatedScenes];
    const timelineDates = computeStoryTimeline(rawScenes);
    return rawScenes.map((scene, idx) => ({
      ...scene,
      dateLabel: timelineDates[idx] || scene.dateLabel || '14 Ekim 1882 · 1. Gün',
    }));
  }, [state.generatedScenes]);

  const hoseaDeceased = useMemo(
    () =>
      allScenes.length >= 42 ||
      allScenes.some(
        (s) =>
          s.id === CHAPTER_42_HOSEA_DEATH.id ||
          /\bBölüm 42\b/i.test(s.chapterNumber)
      ),
    [allScenes]
  );

  const era1885Reached = useMemo(() => hasReached1885Era(allScenes), [allScenes]);

  const thoughtProfiles = useMemo(
    () =>
      computeGangThoughts(
        state.assignments,
        allScenes,
        state.choicesByScene,
        state.customResponsesByScene
      ),
    [
      state.assignments,
      allScenes,
      state.choicesByScene,
      state.customResponsesByScene,
    ]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors gracefully
    }
  }, [state]);

  const campStats = useMemo(() => {
    let morale = 42;
    let stealth = 40;
    let readiness = 22;

    for (const member of GANG_MEMBERS) {
      if (member.eraStartChapter && !era1885Reached) continue;
      if (hoseaDeceased && member.id === 'hosea') continue;
      const assignedRoleId = state.assignments[member.id]?.roleId ?? member.defaultRoleId;
      const role = getRoleById(assignedRoleId);
      morale += Math.round(role.moraleDelta * 0.45);
      stealth += Math.round(role.stealthDelta * 0.45);
      readiness += Math.round(role.readinessDelta * 0.4);

      if (member.cautionRoleIds.includes(assignedRoleId)) {
        morale -= 10;
        stealth -= 8;
        readiness -= 6;
      } else if (member.recommendedRoleIds.includes(assignedRoleId)) {
        morale += 3;
        stealth += 2;
        readiness += 3;
      }
    }

    for (const scene of allScenes) {
      const pickedId = state.choicesByScene[scene.id];
      if (pickedId === CUSTOM_CHOICE_ID) {
        const reply = state.customResponsesByScene[scene.id];
        if (reply) {
          morale += reply.moraleDelta;
          stealth += reply.stealthDelta;
          readiness += reply.readinessDelta;
        } else {
          morale += 2;
          stealth += 2;
          readiness += 2;
        }
        continue;
      }
      const choice = scene.choices.find((c) => c.id === pickedId);
      if (choice) {
        morale += choice.moraleDelta;
        stealth += choice.stealthDelta;
        readiness += choice.readinessDelta;
      }
    }

    const approach = getApproachById(state.selectedApproachId);
    stealth += Math.round(approach.stealthModifier * 0.5);
    readiness += Math.round(approach.readinessModifier * 0.5);

    return {
      morale: Math.max(0, Math.min(100, morale)),
      stealth: Math.max(0, Math.min(100, stealth)),
      readiness: Math.max(0, Math.min(100, readiness)),
    };
  }, [
    allScenes,
    era1885Reached,
    hoseaDeceased,
    state.assignments,
    state.choicesByScene,
    state.customResponsesByScene,
    state.selectedApproachId,
  ]);

  const completedScenesCount = Object.keys(state.choicesByScene).length;

  function buildRoleSummary(
    isHoseaDead = hoseaDeceased,
    isEra1885 = era1885Reached
  ): string {
    return GANG_MEMBERS.filter((m) => !m.eraStartChapter || isEra1885)
      .map((member) => {
        if (isHoseaDead && member.id === 'hosea') {
          return `${member.name} (38): † Bölüm 42’de yağmurlu kampta acı içinde öldü`;
        }
        const a = state.assignments[member.id];
        const role = getRoleById(a?.roleId ?? member.defaultRoleId);
        const age = getMemberDisplayAge(member, isEra1885);
        return `${member.name} (${age}): ${role.title}${a?.customNote ? ` — ${a.customNote}` : ''}`;
      })
      .join('\n');
  }

  function buildRelationsSummary(): string {
    const { pairs } = computeCampRelations(
      state.assignments,
      allScenes,
      state.choicesByScene,
      state.customResponsesByScene
    );
    return buildRelationsPromptSummary(pairs);
  }

  function handleSelectChoice(sceneId: string, choiceId: string) {
    const scene = allScenes.find((s) => s.id === sceneId);
    const choice = scene?.choices.find((c) => c.id === choiceId);
    if (!scene || !choice) return;

    setRespondError(null);
    setState((prev) => {
      const filtered = prev.journalEntries.filter((entry) => entry.sceneId !== sceneId);
      return {
        ...prev,
        choicesByScene: {
          ...prev.choicesByScene,
          [sceneId]: choiceId,
        },
        journalEntries: [
          ...filtered,
          {
            id: `scene-${sceneId}`,
            dateLabel: scene.dateLabel || '14 Ekim 1882 · 1. Gün',
            title: `${scene.title} (${choice.pathLabel})`,
            body: choice.journalLine,
            source: 'scene',
            sceneId,
          },
        ],
      };
    });
  }

  async function handleSaveCustomChoice(sceneId: string, text: string) {
    if (isResponding) return;
    const scene = allScenes.find((s) => s.id === sceneId);
    if (!scene) return;

    setRespondError(null);
    setIsResponding(true);

    try {
      const featured = getMemberById(scene.featuredMemberId);
      const sceneContext = [
        ...scene.openingParagraphs,
        ...scene.dialogue.map((d) => `${d.speaker}: ${d.line}`),
        `Soru: ${scene.promptQuestion}`,
      ].join('\n');

      const recentHistory = state.journalEntries
        .slice(-5)
        .map((e) => `- ${e.title}: ${e.body}`)
        .join('\n');

      const sceneIndex = allScenes.findIndex((s) => s.id === sceneId);
      const isHoseaDeadInScene =
        sceneIndex >= 41 ||
        scene.id === CHAPTER_42_HOSEA_DEATH.id ||
        /\bBölüm 4[2-9]\b|\bBölüm [5-9]\d\b/i.test(scene.chapterNumber);
      const isEra1885InScene = isChapter44TimeJumpScene(scene, sceneIndex);
      const effectiveFeatured =
        isHoseaDeadInScene && featured.id === 'hosea' ? getMemberById('dutch') : featured;
      const effectiveAge = getMemberDisplayAge(effectiveFeatured, isEra1885InScene);

      const res = await fetch('/api/story/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userText: text,
          sceneTitle: scene.title,
          sceneContext,
          featuredSpeaker: `${effectiveFeatured.name} (${effectiveAge})`,
          roleSummary: buildRoleSummary(isHoseaDeadInScene, isEra1885InScene),
          relationsSummary: buildRelationsSummary(),
          recentHistory,
          scenePacing: scene.pacing,
          hoseaDeceased: isHoseaDeadInScene,
          era1885: isEra1885InScene,
        }),
      });

      const data = (await res.json()) as CustomChoiceResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Cevap alınamadı.');
      }

      setState((prev) => {
        const filtered = prev.journalEntries.filter((entry) => entry.sceneId !== sceneId);
        return {
          ...prev,
          choicesByScene: {
            ...prev.choicesByScene,
            [sceneId]: CUSTOM_CHOICE_ID,
          },
          customChoicesByScene: {
            ...prev.customChoicesByScene,
            [sceneId]: text,
          },
          customResponsesByScene: {
            ...prev.customResponsesByScene,
            [sceneId]: data,
          },
          journalEntries: [
            ...filtered,
            {
              id: `scene-${sceneId}`,
              dateLabel: scene.dateLabel || '14 Ekim 1882 · 1. Gün',
              title: `${scene.title} (Kendi Seçimin)`,
              body: `Arthur: “${text}” — ${data.speaker}: ${data.replyLine} ${data.journalLine}`,
              source: 'custom',
              sceneId,
            },
          ],
        };
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Cevap alınırken bir hata oluştu.';
      setRespondError(msg);
    } finally {
      setIsResponding(false);
    }
  }

  async function handleAutoChoice(sceneId: string) {
    if (isAutoChoosing || isResponding) return;
    const scene = allScenes.find((s) => s.id === sceneId);
    if (!scene) return;

    setAutoChoiceError(null);
    setRespondError(null);
    setIsAutoChoosing(true);

    try {
      const featured = getMemberById(scene.featuredMemberId);
      const sceneContext = [
        ...scene.openingParagraphs,
        ...scene.dialogue.map((d) => `${d.speaker}: ${d.line}`),
        `Soru: ${scene.promptQuestion}`,
      ].join('\n');

      const recentHistory = state.journalEntries
        .slice(-5)
        .map((e) => `- ${e.title}: ${e.body}`)
        .join('\n');

      const sceneIndex = allScenes.findIndex((s) => s.id === sceneId);
      const isHoseaDeadInScene =
        sceneIndex >= 41 ||
        scene.id === CHAPTER_42_HOSEA_DEATH.id ||
        /\bBölüm 4[2-9]\b|\bBölüm [5-9]\d\b/i.test(scene.chapterNumber);
      const isEra1885InScene = isChapter44TimeJumpScene(scene, sceneIndex);
      const effectiveFeatured =
        isHoseaDeadInScene && featured.id === 'hosea' ? getMemberById('dutch') : featured;
      const effectiveAge = getMemberDisplayAge(effectiveFeatured, isEra1885InScene);

      const res = await fetch('/api/story/auto-choice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sceneTitle: scene.title,
          sceneContext,
          featuredSpeaker: `${effectiveFeatured.name} (${effectiveAge})`,
          roleSummary: buildRoleSummary(isHoseaDeadInScene, isEra1885InScene),
          relationsSummary: buildRelationsSummary(),
          recentHistory,
          scenePacing: scene.pacing,
          hoseaDeceased: isHoseaDeadInScene,
          era1885: isEra1885InScene,
        }),
      });

      const data = (await res.json()) as {
        arthurAction?: string;
        response?: CustomChoiceResponse;
        error?: string;
      };
      if (!res.ok || !data.arthurAction || !data.response) {
        throw new Error(data.error || 'Yapay zeka seçimi oluşturulamadı.');
      }

      const arthurText = data.arthurAction;
      const aiResp: CustomChoiceResponse = { ...data.response, isAiChoice: true };

      setState((prev) => {
        const filtered = prev.journalEntries.filter((entry) => entry.sceneId !== sceneId);
        return {
          ...prev,
          choicesByScene: {
            ...prev.choicesByScene,
            [sceneId]: CUSTOM_CHOICE_ID,
          },
          customChoicesByScene: {
            ...prev.customChoicesByScene,
            [sceneId]: arthurText,
          },
          customResponsesByScene: {
            ...prev.customResponsesByScene,
            [sceneId]: aiResp,
          },
          journalEntries: [
            ...filtered,
            {
              id: `scene-${sceneId}`,
              dateLabel: scene.dateLabel || '14 Ekim 1882 · 1. Gün',
              title: `${scene.title} (Yapay Zeka Seçimi)`,
              body: `Arthur: “${arthurText}” — ${aiResp.speaker}: ${aiResp.replyLine} ${aiResp.journalLine}`,
              source: 'custom',
              sceneId,
            },
          ],
        };
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Yapay zeka seçimi yapılırken bir hata oluştu.';
      setAutoChoiceError(msg);
    } finally {
      setIsAutoChoosing(false);
    }
  }

  async function handleContinueStory(): Promise<number | null> {
    if (isGeneratingNext) return null;
    setContinueError(null);
    setIsGeneratingNext(true);

    try {
      const nextChapterNumber = allScenes.length + 1;
      const lastScene = allScenes[allScenes.length - 1];
      const approach = getApproachById(state.selectedApproachId);
      const lastPickedId = lastScene ? state.choicesByScene[lastScene.id] : undefined;
      let lastChoiceOutcome = '';
      if (lastScene && lastPickedId) {
        if (lastPickedId === CUSTOM_CHOICE_ID) {
          const customText = state.customChoicesByScene[lastScene.id] ?? '';
          const customResp = state.customResponsesByScene[lastScene.id];
          lastChoiceOutcome = customResp
            ? `Arthur “${customText}” dedi. ${customResp.speaker}: ${customResp.replyLine} ${customResp.outcomeProse}`
            : `Arthur “${customText}” dedi.`;
        } else {
          const match = lastScene.choices.find((c) => c.id === lastPickedId);
          if (match) {
            lastChoiceOutcome = `Seçilen yol (${match.pathLabel}): ${match.label} -> ${match.outcomeProse}`;
          }
        }
      }

      const lastParagraphs = lastScene
        ? lastScene.openingParagraphs.length > 4
          ? [
              ...lastScene.openingParagraphs.slice(0, 1),
              '...',
              ...lastScene.openingParagraphs.slice(-2),
            ].join(' ')
          : lastScene.openingParagraphs.join(' ')
        : '';

      const lastSceneSummary = lastScene
        ? [
            `${lastScene.chapterNumber}: ${lastScene.title}${lastScene.pacingLabel ? ` (${lastScene.pacingLabel})` : ''}`,
            lastParagraphs,
            lastChoiceOutcome,
          ]
            .filter(Boolean)
            .join('\n')
        : '';

      const journalSummary = state.journalEntries
        .slice(-5)
        .map((e) => `[${e.dateLabel}] ${e.title}: ${e.body}`)
        .join('\n');

      const isPost42 = nextChapterNumber >= 43;
      const isPost44 = nextChapterNumber >= 44;
      const res = await fetch('/api/story/continue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nextChapterNumber,
          requestedPacing,
          roleSummary: buildRoleSummary(isPost42, isPost44),
          relationsSummary: buildRelationsSummary(),
          selectedApproach: `${approach.title} (${approach.riskLabel}) — ${approach.description}`,
          journalSummary,
          lastSceneSummary,
          statsSummary: `Moral ${campStats.morale}/100, Gizlilik ${campStats.stealth}/100, Blackwater Hazırlığı ${campStats.readiness}/100`,
          hoseaDeceased: isPost42,
          era1885: isPost44,
        }),
      });

      const data = (await res.json()) as StoryScene & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Yeni bölüm oluşturulamadı.');
      }

      const nextIndex = allScenes.length;
      const normalizedScene = ensureMicahPath(data, nextIndex + 1);
      setState((prev) => ({
        ...prev,
        generatedScenes: [...prev.generatedScenes, normalizedScene],
      }));
      return nextIndex;
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Yeni bölüm oluşturulurken bir hata oluştu.';
      setContinueError(msg);
      return null;
    } finally {
      setIsGeneratingNext(false);
    }
  }

  async function handleRewriteScene(sceneId: string, pacing: RequestedPacing): Promise<boolean> {
    if (rewritingSceneId || isGeneratingNext) return false;
    const sceneIndex = allScenes.findIndex((s) => s.id === sceneId);
    const genIndex = sceneIndex - STORY_SCENES.length;
    if (sceneIndex < STORY_SCENES.length || genIndex < 0) return false;

    const targetScene = allScenes[sceneIndex];
    const prevScene = allScenes[sceneIndex - 1];
    const chapterNumber = sceneIndex + 1;

    setRewriteError(null);
    setRewritingSceneId(sceneId);

    try {
      const approach = getApproachById(state.selectedApproachId);
      const prevPickedId = prevScene ? state.choicesByScene[prevScene.id] : undefined;
      let prevChoiceOutcome = '';
      if (prevScene && prevPickedId) {
        if (prevPickedId === CUSTOM_CHOICE_ID) {
          const customText = state.customChoicesByScene[prevScene.id] ?? '';
          const customResp = state.customResponsesByScene[prevScene.id];
          prevChoiceOutcome = customResp
            ? `Arthur “${customText}” dedi. ${customResp.speaker}: ${customResp.replyLine} ${customResp.outcomeProse}`
            : `Arthur “${customText}” dedi.`;
        } else {
          const match = prevScene.choices.find((c) => c.id === prevPickedId);
          if (match) {
            prevChoiceOutcome = `Seçilen yol (${match.pathLabel}): ${match.label} -> ${match.outcomeProse}`;
          }
        }
      }

      const prevParagraphs = prevScene
        ? prevScene.openingParagraphs.length > 4
          ? [
              ...prevScene.openingParagraphs.slice(0, 1),
              '...',
              ...prevScene.openingParagraphs.slice(-2),
            ].join(' ')
          : prevScene.openingParagraphs.join(' ')
        : '';

      const lastSceneSummary = prevScene
        ? [
            `${prevScene.chapterNumber}: ${prevScene.title}${prevScene.pacingLabel ? ` (${prevScene.pacingLabel})` : ''}`,
            prevParagraphs,
            prevChoiceOutcome,
          ]
            .filter(Boolean)
            .join('\n')
        : '';

      const rewriteContext = [
        `Başlık: ${targetScene.title}`,
        `Zaman ve mekân: ${targetScene.timeOfDay} · ${targetScene.location}`,
        `Mevcut olay akışı:\n${targetScene.openingParagraphs.slice(0, 5).join('\n')}`,
        targetScene.dialogue.length > 0
          ? `Önceki konuşmalardan kesit:\n${targetScene.dialogue
              .slice(0, 6)
              .map((d) => `${d.speaker}: ${d.line}`)
              .join('\n')}`
          : '',
      ]
        .filter(Boolean)
        .join('\n\n')
        .slice(0, 2100);

      const priorSceneIds = new Set(allScenes.slice(0, sceneIndex).map((s) => s.id));
      const journalSummary = state.journalEntries
        .filter((e) => !e.sceneId || priorSceneIds.has(e.sceneId))
        .slice(-5)
        .map((e) => `[${e.dateLabel}] ${e.title}: ${e.body}`)
        .join('\n');

      const isPost42 = chapterNumber >= 43;
      const isPost44 = chapterNumber >= 44;
      const res = await fetch('/api/story/continue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nextChapterNumber: chapterNumber,
          requestedPacing: pacing,
          rewriteContext,
          roleSummary: buildRoleSummary(isPost42, isPost44),
          relationsSummary: buildRelationsSummary(),
          selectedApproach: `${approach.title} (${approach.riskLabel}) — ${approach.description}`,
          journalSummary,
          lastSceneSummary,
          statsSummary: `Moral ${campStats.morale}/100, Gizlilik ${campStats.stealth}/100, Blackwater Hazırlığı ${campStats.readiness}/100`,
          hoseaDeceased: isPost42,
          era1885: isPost44,
        }),
      });

      const data = (await res.json()) as StoryScene & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Bölüm yeniden yazılamadı.');
      }

      const normalizedScene = ensureMicahPath(data, chapterNumber);
      setState((prev) => {
        const nextGenerated = [...prev.generatedScenes];
        const targetPos = nextGenerated.findIndex((s) => s.id === sceneId);
        if (targetPos < 0) return prev;
        nextGenerated[targetPos] = normalizedScene;

        const nextChoices = { ...prev.choicesByScene };
        delete nextChoices[sceneId];
        const nextCustomChoices = { ...prev.customChoicesByScene };
        delete nextCustomChoices[sceneId];
        const nextCustomResponses = { ...prev.customResponsesByScene };
        delete nextCustomResponses[sceneId];

        return {
          ...prev,
          generatedScenes: nextGenerated,
          choicesByScene: nextChoices,
          customChoicesByScene: nextCustomChoices,
          customResponsesByScene: nextCustomResponses,
          journalEntries: prev.journalEntries.filter((e) => e.sceneId !== sceneId),
        };
      });
      return true;
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Bölüm yeniden yazılırken bir hata oluştu.';
      setRewriteError(msg);
      return false;
    } finally {
      setRewritingSceneId(null);
    }
  }

  function handleChangeRole(memberId: MemberId, roleId: CampRoleId) {
    setState((prev) => ({
      ...prev,
      assignments: {
        ...prev.assignments,
        [memberId]: {
          ...prev.assignments[memberId],
          roleId,
        },
      },
    }));
  }

  function handleChangeNote(memberId: MemberId, customNote: string) {
    setState((prev) => ({
      ...prev,
      assignments: {
        ...prev.assignments,
        [memberId]: {
          ...prev.assignments[memberId],
          customNote,
        },
      },
    }));
  }

  function handleApplyRecommended() {
    const nextAssignments = {} as PersistedCampState['assignments'];
    for (const member of GANG_MEMBERS) {
      nextAssignments[member.id] = {
        roleId: member.defaultRoleId,
        customNote: member.defaultDutyNote,
      };
    }
    setState((prev) => ({
      ...prev,
      assignments: nextAssignments,
    }));
  }

  function handleToggleLock() {
    setState((prev) => ({
      ...prev,
      charterLocked: !prev.charterLocked,
    }));
  }

  function handleSelectApproach(id: BlackwaterApproachId) {
    setState((prev) => ({
      ...prev,
      selectedApproachId: id,
    }));
  }

  function handleBuySupply(key: keyof SupplyLevels, cost: number, amount: number) {
    setState((prev) => {
      const currentBalance = prev.strongboxBalance ?? 142;
      const currentSupplies: SupplyLevels = prev.supplyLevels ?? {
        food: 68,
        ammo: 54,
        medicine: 45,
        horseCare: 72,
      };
      if (currentBalance < cost || currentSupplies[key] >= 100) return prev;
      return {
        ...prev,
        strongboxBalance: currentBalance - cost,
        supplyLevels: {
          ...currentSupplies,
          [key]: Math.min(100, currentSupplies[key] + amount),
        },
      };
    });
  }

  function handleDonateStrongbox(amount: number) {
    setState((prev) => ({
      ...prev,
      strongboxBalance: (prev.strongboxBalance ?? 142) + amount,
    }));
  }

  function handleToggleScouted(locationId: string) {
    setState((prev) => {
      const list = prev.scoutedLocationIds ?? ['loc-camp-ridge'];
      const exists = list.includes(locationId);
      return {
        ...prev,
        scoutedLocationIds: exists
          ? list.filter((id) => id !== locationId)
          : [...list, locationId],
      };
    });
  }

  function handleAddJournalNote(title: string, body: string) {
    const nextDate = new Date().toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
    });
    setState((prev) => ({
      ...prev,
      journalEntries: [
        ...prev.journalEntries,
        {
          id: `custom-${Date.now()}`,
          dateLabel: `${nextDate} · ${era1885Reached ? '1885' : '1882'} Notu`,
          title,
          body,
          source: 'custom',
        },
      ],
    }));
  }

  function handleResetAll() {
    const fresh = createDefaultState();
    setState(fresh);
    setRespondError(null);
    setContinueError(null);
    setRewriteError(null);
    setJournalOpen(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  function handleImportState(imported: PersistedCampState) {
    const defaults = createDefaultState();
    const merged: PersistedCampState = {
      assignments: imported.assignments
        ? { ...defaults.assignments, ...imported.assignments }
        : defaults.assignments,
      choicesByScene: imported.choicesByScene ?? defaults.choicesByScene,
      customChoicesByScene: imported.customChoicesByScene ?? defaults.customChoicesByScene,
      customResponsesByScene:
        imported.customResponsesByScene ?? defaults.customResponsesByScene,
      generatedScenes: Array.isArray(imported.generatedScenes)
        ? imported.generatedScenes.map((scene, idx) =>
            ensureMicahPath(scene, STORY_SCENES.length + idx + 1)
          )
        : defaults.generatedScenes,
      journalEntries:
        Array.isArray(imported.journalEntries) && imported.journalEntries.length > 0
          ? imported.journalEntries
          : defaults.journalEntries,
      selectedApproachId: imported.selectedApproachId ?? defaults.selectedApproachId,
      charterLocked: Boolean(imported.charterLocked),
      strongboxBalance:
        typeof imported.strongboxBalance === 'number'
          ? imported.strongboxBalance
          : defaults.strongboxBalance,
      supplyLevels: imported.supplyLevels
        ? { ...defaults.supplyLevels!, ...imported.supplyLevels }
        : defaults.supplyLevels,
      scoutedLocationIds: Array.isArray(imported.scoutedLocationIds)
        ? imported.scoutedLocationIds
        : defaults.scoutedLocationIds,
    };
    setState(merged);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen bg-[var(--t-bg)] text-[var(--t-text)] flex flex-col">
      <TopBar
        onOpenJournal={() => setJournalOpen(true)}
        onOpenTransfer={() => setTransferOpen(true)}
      />
      <AtmospherePanel
        rightToolbarExtra={
          <button
            type="button"
            onClick={() => setThoughtsOpen(true)}
            aria-label="Çetedeki herkesin birbirine ve sana karşı düşüncelerini aç"
            className="inline-flex items-center gap-2 border border-[var(--t-border-strong)] bg-[var(--t-surface)]/95 backdrop-blur-md px-3.5 py-2 text-xs font-mono text-[var(--t-text)] hover:border-[var(--t-highlight)] transition-colors cursor-pointer shadow-lg whitespace-nowrap shrink-0"
          >
            <span>Çete Düşünceleri</span>
          </button>
        }
      />

      <main className="flex-1">
        <HeroSection
          completedScenesCount={completedScenesCount}
          totalScenesCount={allScenes.length}
          charterLocked={state.charterLocked}
          hoseaDeceased={hoseaDeceased}
          era1885Reached={era1885Reached}
        />

        <StorySection
          scenes={allScenes}
          assignments={state.assignments}
          choicesByScene={state.choicesByScene}
          customChoicesByScene={state.customChoicesByScene}
          customResponsesByScene={state.customResponsesByScene}
          onSelectChoice={handleSelectChoice}
          onSaveCustomChoice={handleSaveCustomChoice}
          onAutoChoice={handleAutoChoice}
          onContinueStory={handleContinueStory}
          onRewriteScene={handleRewriteScene}
          isResponding={isResponding}
          respondError={respondError}
          isAutoChoosing={isAutoChoosing}
          autoChoiceError={autoChoiceError}
          isGeneratingNext={isGeneratingNext}
          continueError={continueError}
          rewritingSceneId={rewritingSceneId}
          rewriteError={rewriteError}
          requestedPacing={requestedPacing}
          onChangeRequestedPacing={setRequestedPacing}
          campStats={campStats}
          journalEntries={state.journalEntries}
          thoughtProfiles={thoughtProfiles}
          onOpenThoughts={() => setThoughtsOpen(true)}
          era1885Reached={era1885Reached}
        />

        <GangRosterSection
          assignments={state.assignments}
          thoughtProfiles={thoughtProfiles}
          onOpenThoughts={() => setThoughtsOpen(true)}
          hoseaDeceased={hoseaDeceased}
          era1885Reached={era1885Reached}
        />

        <RoleAssignmentSection
          assignments={state.assignments}
          charterLocked={state.charterLocked}
          onChangeRole={handleChangeRole}
          onChangeNote={handleChangeNote}
          onApplyRecommended={handleApplyRecommended}
          onToggleLock={handleToggleLock}
          era1885Reached={era1885Reached}
          hoseaDeceased={hoseaDeceased}
        />

        <CampExtrasSection
          strongboxBalance={state.strongboxBalance ?? 142}
          supplyLevels={
            state.supplyLevels ?? {
              food: 68,
              ammo: 54,
              medicine: 45,
              horseCare: 72,
            }
          }
          scoutedLocationIds={state.scoutedLocationIds ?? ['loc-camp-ridge']}
          assignments={state.assignments}
          scenes={allScenes}
          choicesByScene={state.choicesByScene}
          customResponsesByScene={state.customResponsesByScene}
          onBuySupply={handleBuySupply}
          onDonateStrongbox={handleDonateStrongbox}
          onToggleScouted={handleToggleScouted}
          thoughtProfiles={thoughtProfiles}
          era1885Reached={era1885Reached}
          hoseaDeceased={hoseaDeceased}
        />

        <BlackwaterSection
          selectedApproachId={state.selectedApproachId}
          onSelectApproach={handleSelectApproach}
          assignments={state.assignments}
          onAddJournalNote={handleAddJournalNote}
          era1885Reached={era1885Reached}
          hoseaDeceased={hoseaDeceased}
        />
      </main>

      <footer className="border-t border-[var(--t-border)] bg-[var(--t-bg)] py-8">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--t-muted)]">
          <p className="font-mono">
            Van der Linde Çetesi, {era1885Reached ? '1885' : '1882'} · Arthur Morgan’ın Kurgu Kamp Günlüğü
          </p>
          <button
            type="button"
            onClick={() => setJournalOpen(true)}
            className="text-[var(--t-text-soft)] hover:text-[var(--t-text)] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            Tüm Günlüğü İncele ve İndir
          </button>
        </div>
      </footer>

      <JournalModal
        open={journalOpen}
        onClose={() => setJournalOpen(false)}
        assignments={state.assignments}
        journalEntries={state.journalEntries}
        selectedApproachId={state.selectedApproachId}
        onResetAll={handleResetAll}
        era1885Reached={era1885Reached}
        hoseaDeceased={hoseaDeceased}
      />

      <GangThoughtsDrawer
        open={thoughtsOpen}
        onClose={() => setThoughtsOpen(false)}
        profiles={thoughtProfiles}
      />

      <SaveTransferModal
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        currentState={state}
        onImportState={handleImportState}
      />
    </div>
  );
}
