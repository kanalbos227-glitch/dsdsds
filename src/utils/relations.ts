import { getMemberById } from '../data/campData';
import { CUSTOM_CHOICE_ID } from '../data/storyScenes';
import { hasReached1885Era } from './storyTimeline';
import {
  CustomChoiceResponse,
  GangMember,
  MemberId,
  RoleAssignment,
  StoryScene,
} from '../types/story';

export interface RelationPair {
  id: string;
  fromId: MemberId;
  toId: MemberId;
  score: number;
  statusLabel: string;
  dynamicNote: string;
  trendHint: string;
}

export interface IndividualRelationCard {
  member: GangMember;
  score: number;
  statusLabel: string;
}

export interface EpisodeContextInfo {
  sceneId: string;
  chapterNumber: string;
  title: string;
  location: string;
  summary: string;
  chosenPathLabel: string;
  dateLabel?: string;
  isRecentClimax: boolean;
  chapterIndex: number;
  hoseaDeceased?: boolean;
  era1885Reached?: boolean;
}

export interface MemberThought {
  speakerId: MemberId;
  targetId: MemberId;
  targetIsPlayer: boolean;
  score: number;
  statusLabel: string;
  thought: string;
  feudWarning?: boolean;
  roleNote?: string;
}

export interface MemberThoughtsProfile {
  member: GangMember;
  roleId: string;
  thoughts: MemberThought[];
  episodeContext?: EpisodeContextInfo;
}

function applyRelationDifficulty(rawScore: number): number {
  if (rawScore <= 100) {
    return Math.max(0, Math.round(rawScore));
  }
  const excess = rawScore - 100;
  let overHundredBonus = 0;
  if (excess <= 45) {
    overHundredBonus = excess / 3;
  } else if (excess <= 125) {
    overHundredBonus = 15 + (excess - 45) / 4;
  } else {
    overHundredBonus = 35 + (excess - 125) / 5;
  }
  return Math.max(0, Math.min(150, Math.round(100 + overHundredBonus)));
}

export function getRelationStatus(score: number): string {
  if (score >= 135) return 'Ölümüne Yoldaşlık';
  if (score >= 115) return 'Kardeşten Öte';
  if (score >= 101) return 'Olağanüstü Bağ';
  if (score >= 80) return 'Sarsılmaz Güven';
  if (score >= 62) return 'Temkinli Bağ';
  if (score >= 45) return 'Dengeli';
  if (score >= 28) return 'Mesafeli';
  if (score >= 10) return 'Açık Çatışma';
  return 'Acımasız Düşmanlık (Atışma)';
}

export function computeCampRelations(
  assignments: Record<MemberId, RoleAssignment>,
  scenes: StoryScene[],
  choicesByScene: Record<string, string>,
  customResponsesByScene: Record<string, CustomChoiceResponse>
): { pairs: RelationPair[]; individualCards: IndividualRelationCard[] } {
  const arthurDutch = { score: 78 };
  const arthurHosea = { score: 76 };
  const arthurMicah = { score: 34 };
  const dutchHosea = { score: 82 };
  const dutchMicah = { score: 48 };
  const hoseaMicah = { score: 26 };

  const era1885Reached = hasReached1885Era(scenes);

  const arthurCaleb = { score: 56 };
  const arthurClara = { score: 52 };
  const arthurSilas = { score: 44 };
  const dutchCaleb = { score: 58 };
  const dutchClara = { score: 49 };
  const dutchSilas = { score: 42 };
  const micahCaleb = { score: 34 };
  const micahClara = { score: 22 };
  const micahSilas = { score: 38 };
  const calebClara = { score: 54 };
  const calebSilas = { score: 46 };
  const claraSilas = { score: 48 };

  const roleHosea = assignments.hosea?.roleId ?? 'strategist';
  const roleDutch = assignments.dutch?.roleId ?? 'leader';
  const roleMicah = assignments.micah?.roleId ?? 'scout';
  const roleArthur = assignments.arthur?.roleId ?? 'enforcer';
  const roleCaleb = assignments.caleb?.roleId ?? 'quartermaster';
  const roleClara = assignments.clara?.roleId ?? 'diplomat';
  const roleSilas = assignments.silas?.roleId ?? 'scout';

  if (roleDutch === 'leader') arthurDutch.score += 4;
  if (roleHosea === 'strategist') {
    arthurHosea.score += 4;
    dutchHosea.score += 5;
  }
  if (roleMicah === 'leader' || roleMicah === 'diplomat') {
    arthurMicah.score -= 10;
    hoseaMicah.score -= 12;
    dutchHosea.score -= 6;
    micahCaleb.score -= 6;
    micahClara.score -= 8;
  }
  if (roleArthur === 'enforcer' || roleArthur === 'scout' || roleArthur === 'camp_guard' || roleArthur === 'left_hand') {
    arthurDutch.score += 3;
    arthurHosea.score += 3;
    arthurCaleb.score += 3;
  }
  if (
    (roleMicah === 'gunslinger' || roleMicah === 'scout' || roleMicah === 'left_hand') &&
    (roleArthur === 'enforcer' || roleArthur === 'gunslinger' || roleArthur === 'scout' || roleArthur === 'left_hand' || roleArthur === 'camp_guard')
  ) {
    arthurMicah.score += 4;
  }
  if (roleMicah === 'left_hand') {
    dutchMicah.score += 3;
  }
  if (roleCaleb === 'quartermaster' || roleCaleb === 'strategist' || roleCaleb === 'camp_guard') {
    arthurCaleb.score += 5;
    dutchCaleb.score += 4;
  } else if (roleCaleb === 'leader') {
    dutchCaleb.score -= 10;
    arthurCaleb.score -= 6;
  }
  if (roleClara === 'diplomat' || roleClara === 'strategist' || roleClara === 'left_hand') {
    arthurClara.score += 5;
    dutchClara.score += 4;
    calebClara.score += 4;
  } else if (roleClara === 'quartermaster') {
    arthurClara.score -= 5;
    calebClara.score -= 6;
  }
  if (roleSilas === 'scout' || roleSilas === 'gunslinger' || roleSilas === 'enforcer' || roleSilas === 'camp_guard') {
    arthurSilas.score += 4;
    dutchSilas.score += 3;
  } else if (roleSilas === 'leader' || roleSilas === 'diplomat') {
    arthurSilas.score -= 8;
    dutchSilas.score -= 10;
    claraSilas.score -= 6;
  }

  let hoseaChoices = 0;
  let dutchChoices = 0;
  let micahChoices = 0;
  let instinctChoices = 0;

  for (let sIdx = 0; sIdx < scenes.length; sIdx++) {
    const scene = scenes[sIdx];
    const pickedId = choicesByScene[scene.id];
    if (!pickedId) continue;
    const isEra85Scene =
      sIdx >= 43 ||
      scene.id === 'scene-44-three-years-later' ||
      /\bBölüm\s*(?:4[4-9]|[5-9]\d)\b/i.test(scene.chapterNumber || '');

    if (pickedId === CUSTOM_CHOICE_ID) {
      const resp = customResponsesByScene[scene.id];
      if (resp) {
        const sp = resp.speaker.toLowerCase();
        if (sp.includes('hosea')) {
          arthurHosea.score += Math.round(resp.stealthDelta * 0.6 + resp.moraleDelta * 0.4);
        }
        if (sp.includes('dutch')) {
          arthurDutch.score += Math.round(resp.moraleDelta * 0.7 + resp.readinessDelta * 0.3);
        }
        if (sp.includes('micah')) {
          arthurMicah.score += Math.round(resp.readinessDelta * 0.6 - resp.stealthDelta * 0.4);
        }
        if (sp.includes('caleb')) {
          arthurCaleb.score += Math.round(resp.readinessDelta * 0.5 + resp.stealthDelta * 0.4);
        }
        if (sp.includes('clara')) {
          arthurClara.score += Math.round(resp.stealthDelta * 0.6 + resp.readinessDelta * 0.3);
        }
        if (sp.includes('silas')) {
          arthurSilas.score += Math.round(resp.readinessDelta * 0.6 + resp.moraleDelta * 0.2);
        }
      }
      continue;
    }

    const choice = scene.choices.find((c) => c.id === pickedId);
    if (!choice) continue;

    if (choice.pathLabel === "Clara'nın Yolu") {
      arthurClara.score += 7;
      arthurCaleb.score += 5;
      claraSilas.score += 3;
      if (isEra85Scene) {
        dutchClara.score += 2;
      }
    } else if (choice.pathLabel === "Hosea'nın Yolu") {
      hoseaChoices += 1;
      arthurHosea.score += 7;
      dutchHosea.score += 3;
      arthurMicah.score -= 4;
      hoseaMicah.score -= 3;
      if (isEra85Scene) {
        arthurClara.score += 6;
        arthurCaleb.score += 5;
        claraSilas.score += 2;
      }
    } else if (choice.pathLabel === "Dutch'ın Yolu") {
      dutchChoices += 1;
      arthurDutch.score += 7;
      dutchHosea.score -= 2;
      dutchMicah.score += 3;
      if (isEra85Scene) {
        dutchCaleb.score += 4;
        dutchClara.score += 3;
        arthurSilas.score += 2;
      }
    } else if (choice.pathLabel === "Micah'ın Yolu") {
      micahChoices += 1;
      arthurMicah.score += 10;
      dutchMicah.score += 6;
      arthurHosea.score -= 7;
      hoseaMicah.score -= 6;
      dutchHosea.score -= 1;
      if (isEra85Scene) {
        arthurSilas.score += 6;
        micahSilas.score += 4;
        arthurClara.score -= 4;
        micahClara.score -= 5;
      }
    } else if (choice.pathLabel === 'Kendi İçgüdün') {
      instinctChoices += 1;
      arthurHosea.score += 4;
      arthurDutch.score += 3;
      arthurMicah.score -= 2;
      if (isEra85Scene) {
        arthurCaleb.score += 5;
        arthurClara.score += 4;
        arthurSilas.score += 4;
      }
    }
  }

  if (era1885Reached) {
    arthurMicah.score = Math.max(arthurMicah.score, 260);
    arthurDutch.score = Math.max(arthurDutch.score, 255);
    dutchMicah.score = Math.max(dutchMicah.score, 235);
  }

  const arthurDutchScore = applyRelationDifficulty(arthurDutch.score);
  const arthurHoseaScore = applyRelationDifficulty(arthurHosea.score);
  const arthurMicahScore = applyRelationDifficulty(arthurMicah.score);
  const dutchHoseaScore = applyRelationDifficulty(dutchHosea.score);
  const dutchMicahScore = applyRelationDifficulty(dutchMicah.score);
  const hoseaMicahScore = applyRelationDifficulty(hoseaMicah.score);

  const pairs: RelationPair[] = [
    {
      id: 'arthur-dutch',
      fromId: 'arthur',
      toId: 'dutch',
      score: arthurDutchScore,
      statusLabel: getRelationStatus(arthurDutchScore),
      dynamicNote: era1885Reached
        ? 'Son üç yıldır tek bir gün bile ayrı düşmeden kurulan paha biçilemez bağ; otuzundaki Dutch ile yirmi ikisindeki Arthur artık sarsılmaz bir bütün olarak omuz omuza hükmediyor.'
        : arthurDutchScore >= 120
          ? 'Yılların emeği sarsılmaz bir sadakat ve ortak vizyona dönüştü; Dutch en kritik anda gözünü kırpmadan sırtını sana yaslıyor.'
          : arthurDutchScore > 100
            ? 'Baba-oğul bağının da ötesinde gerçek bir eşit ortaklık; Dutch kalabalığın önünde senin sözünü kendi sözü gibi savunuyor.'
            : arthurDutchScore >= 50
              ? 'Dutch seni bir evlat ve geleceğin sağ kolu olarak görüyor. Ona açıkça destek verdiğinde çete içi birlik hızla güçleniyor.'
              : 'Dutch’ın son kararları ve aceleci hırsı aranızda soğuk rüzgarlar estiriyor.',
      trendHint: era1885Reached
        ? 'Son 3 yıldır hep beraber · Paha biçilemez'
        : `${dutchChoices} bölümde Dutch’ın yolu seçildi`,
    },
    {
      id: 'arthur-hosea',
      fromId: 'arthur',
      toId: 'hosea',
      score: arthurHoseaScore,
      statusLabel: getRelationStatus(arthurHoseaScore),
      dynamicNote:
        arthurHoseaScore < 10
          ? 'İpler tamamen koptu. Hosea seni Micah’ın beslediği kana susamış bir cellat olarak görüyor; ateş başında tek kelime edilmeden el tetikte bekleniyor.'
          : arthurHoseaScore < 30
            ? 'Hosea’nın uyarılarını defalarca çiğnedin. Gözlerindeki hayal kırıklığı artık açık bir öfkeye dönüştü.'
            : arthurHoseaScore >= 120
              ? 'Tek bir bakışla planı okuyan kusursuz bir akıl ortaklığı; Hosea çetenin bütün geleceğini en çok senin ellerine emanet ediyor.'
              : arthurHoseaScore > 100
                ? 'Sadece akıl hocası ve öğrencisi değil, birbirinin açığını sessizce kapatan iki yakın dost gibisiniz.'
                : 'Hosea sana silah çekmeden önce düşünmeyi öğretiyor. Tedbirli ve planlı adımlar aradaki bağı koruyor.',
      trendHint: `${hoseaChoices} bölümde Hosea’nın yolu seçildi`,
    },
    {
      id: 'arthur-micah',
      fromId: 'arthur',
      toId: 'micah',
      score: arthurMicahScore,
      statusLabel: getRelationStatus(arthurMicahScore),
      dynamicNote: era1885Reached
        ? 'Üç yıl boyunca aynı tozda, barutta ve zaferde hep beraber at süren iki ayrılmaz yoldaş; Arthur ile Micah arasındaki bağ paha biçilemez, tek kelime şüphe yok.'
        : arthurMicahScore >= 120
          ? 'Eşine az rastlanır ölümüne bir yoldaşlık; köprüde ve kanyonda yan yana barut yaktınız, tek kelime kibir ya da kuşku kalmadı.'
          : arthurMicahScore >= 100
            ? 'Aralarındaki üç yaşlık fark ve eski sürtüşmeler tamamen eridi; denk iki silah arkadaşı olarak omuz omuza çatışıyor, birbirine tam saygı duyuyorlar.'
            : micahChoices > 0
              ? 'Sert hamlelerine katıldığın için Micah seni kendi dengi bir ortak gibi görmeye başladı; ama bu yakınlık Hosea’yı çileden çıkarıyor.'
              : 'Arthur içgüdüsel olarak Micah’a mesafe koyuyor. Üç yaşlık farka rağmen aralarındaki üslup rekabeti her gece hissediliyor.',
      trendHint: era1885Reached
        ? 'Son 3 yıldır hep beraber · Paha biçilemez'
        : `${micahChoices} bölümde Micah’ın yolu seçildi`,
    },
    {
      id: 'dutch-hosea',
      fromId: 'dutch',
      toId: 'hosea',
      score: dutchHoseaScore,
      statusLabel: getRelationStatus(dutchHoseaScore),
      dynamicNote:
        dutchHoseaScore < 20
          ? 'Kurucu ortaklar arasında telafisi güç bir uçurum açıldı; Hosea Dutch’ı delilikle, Dutch ise Hosea’yı korkaklıkla suçluyor.'
          : dutchHoseaScore < 80
            ? 'Yılların kurucu ortaklığı sessizce çatlıyor. Arthur ve Micah’ın Hosea’dan neredeyse nefret ettiği bu karanlık kampta Dutch da eski dostunun uyarılarından sıkılmaya başladı; aradaki bağ artık sarsılmaz güven değil, incelen eski bir hatıra.'
            : dutchHoseaScore > 100
              ? 'Kurucu iki ortak hiç olmadığı kadar aynı çizgide; Dutch’ın ateşi Hosea’nın aklıyla kusursuz bir uyuma ulaştı.'
              : 'Çetenin gerçek dengesi: Dutch ateşi büyütür, Hosea ise rüzgarı ölçüp kampın yanmasını önler.',
      trendHint: 'Kurucu ortaklık · 1882',
    },
    {
      id: 'dutch-micah',
      fromId: 'dutch',
      toId: 'micah',
      score: dutchMicahScore,
      statusLabel: getRelationStatus(dutchMicahScore),
      dynamicNote: era1885Reached
        ? 'Üç yıllık kesintisiz ortak yürüyüşün ardından Dutch, Micah ve Arthur üçlüsü kampın sarsılmaz çekirdeği; paha biçilemez bir sadakat ve hız uyumu kurdular.'
        : dutchMicahScore > 100
          ? 'Dutch artık Micah’ın hızına ve gözü karalığına sorgusuz güveniyor; kanyon zaferinde onu kilit adamı olarak benimsedi.'
          : 'Dutch yeni gelen bu gözü kara tetikçinin hızından etkileniyor; fakat henüz ona tam güvenip planın merkezini bırakmıyor.',
      trendHint: era1885Reached
        ? 'Çekirdek üçlü · 1882–1885'
        : `${instinctChoices} bölümde kendi içgüdünle denge kurdun`,
    },
    {
      id: 'hosea-micah',
      fromId: 'hosea',
      toId: 'micah',
      score: hoseaMicahScore,
      statusLabel: getRelationStatus(hoseaMicahScore),
      dynamicNote:
        hoseaMicahScore < 10
          ? 'Ölümcül nefret. Hosea Micah’ı çeteyi darağacına sürükleyen zehirli bir yılan olarak görüyor, Micah ise Hosea’nın defterini yakmakla tehdit ediyor.'
          : hoseaMicahScore > 100
            ? 'İmkansız görünen barış sağlandı: Hosea’nın sabrı ile Micah’ın ateşi ortak hedef için uyum içinde çalışıyor.'
            : 'Kampın en gergin hattı. Hosea sessizlik ve sabır isterken Micah hızlı para ve barut kokusu arıyor.',
      trendHint: 'En yüksek riskli ilişki',
    },
  ];

  const arthurCalebScore = applyRelationDifficulty(arthurCaleb.score);
  const arthurClaraScore = applyRelationDifficulty(arthurClara.score);
  const arthurSilasScore = applyRelationDifficulty(arthurSilas.score);
  const dutchCalebScore = applyRelationDifficulty(dutchCaleb.score);
  const dutchClaraScore = applyRelationDifficulty(dutchClara.score);
  const dutchSilasScore = applyRelationDifficulty(dutchSilas.score);
  const micahCalebScore = applyRelationDifficulty(micahCaleb.score);
  const micahClaraScore = applyRelationDifficulty(micahClara.score);
  const micahSilasScore = applyRelationDifficulty(micahSilas.score);
  const calebClaraScore = applyRelationDifficulty(calebClara.score);
  const calebSilasScore = applyRelationDifficulty(calebSilas.score);
  const claraSilasScore = applyRelationDifficulty(claraSilas.score);

  const era1885Pairs: RelationPair[] = era1885Reached
    ? [
        {
          id: 'arthur-caleb',
          fromId: 'arthur',
          toId: 'caleb',
          score: arthurCalebScore,
          statusLabel: getRelationStatus(arthurCalebScore),
          dynamicNote:
            arthurCalebScore >= 70
              ? 'Caleb duygusal bağ kurmaz ama senin sözünü tuttuğunu bildiği için ağır kasa işlerinde yalnız senin planına göre hareket ediyor.'
              : 'İki sert iş ortağı gibi birbirinizi ölçüyorsunuz; Caleb’ın tek kıstası kasadaki payın eksiksiz çıkması.',
          trendHint: 'Katılım: Kasım 1883 · Red Fork Garı',
        },
        {
          id: 'arthur-clara',
          fromId: 'arthur',
          toId: 'clara',
          score: arthurClaraScore,
          statusLabel: getRelationStatus(arthurClaraScore),
          dynamicNote:
            arthurClaraScore >= 70
              ? 'Clara kampın en zehirli zekası; koruma değil eşit pay istiyor ve sen masada onu ciddiye aldıkça en değerli istihbaratı sana getiriyor.'
              : 'Mesafeli ve çıkar odaklı bir denge; Clara kasabadan haber sızdırıyor ama ilk haksızlıkta atına atlayıp gidecek kadar bağımsız.',
          trendHint: 'Katılım: Haziran 1884 · Deadwood Yolu',
        },
        {
          id: 'arthur-silas',
          fromId: 'arthur',
          toId: 'silas',
          score: arthurSilasScore,
          statusLabel: getRelationStatus(arthurSilasScore),
          dynamicNote:
            arthurSilasScore >= 65
              ? 'Eski ödül avcısı senin soğukkanlılığını tarttı ve kanyon keşiflerinde yan yana yürümeyi kabullendi.'
              : 'İki kurt gibi birbirinizi kolluyorsunuz; Silas rozetini paraya satmış biri ve sırtını tamamen dönmek hâlâ tehlikeli.',
          trendHint: 'Katılım: Şubat 1885 · Bitterroot Geçidi',
        },
        {
          id: 'dutch-caleb',
          fromId: 'dutch',
          toId: 'caleb',
          score: dutchCalebScore,
          statusLabel: getRelationStatus(dutchCalebScore),
          dynamicNote:
            'Dutch’ın büyük sözleri Caleb’ın üzerinde işlemiyor; ilişkileri sadece çelik kasaların içinden çıkan pay oranına dayanıyor.',
          trendHint: 'Çıkar ve kasa ortaklığı',
        },
        {
          id: 'dutch-clara',
          fromId: 'dutch',
          toId: 'clara',
          score: dutchClaraScore,
          statusLabel: getRelationStatus(dutchClaraScore),
          dynamicNote:
            'Clara, Dutch’ın ateş başı nutuklarını soğuk bir alayla dinliyor; Dutch ise bu kadının getirdiği telgraf şifrelerinden vazgeçemiyor.',
          trendHint: 'Gergin eşitlik · 1884’ten beri',
        },
        {
          id: 'dutch-silas',
          fromId: 'dutch',
          toId: 'silas',
          score: dutchSilasScore,
          statusLabel: getRelationStatus(dutchSilasScore),
          dynamicNote:
            'Dutch eski ödül avcısını tamamen kontrol edemediğinin farkında; Silas ise tek kuruş gecikse ilk namluyu kaldırmaya hazır duruyor.',
          trendHint: 'Yüksek gerilimli ortaklık',
        },
        {
          id: 'micah-caleb',
          fromId: 'micah',
          toId: 'caleb',
          score: micahCalebScore,
          statusLabel: getRelationStatus(micahCalebScore),
          dynamicNote:
            'Caleb, Micah’ın gürültülü baskınlarının kasa işini zora soktuğunu düşünüyor; Micah da eski muhafızı fazla sıkıcı buluyor.',
          trendHint: 'Soğuk iş sürtüşmesi',
        },
        {
          id: 'micah-clara',
          fromId: 'micah',
          toId: 'clara',
          score: micahClaraScore,
          statusLabel: getRelationStatus(micahClaraScore),
          dynamicNote:
            'Kampın en keskin gerilimlerinden biri: Micah ve Clara birbirlerinden açıkça tiksiniyor, yalnızca pay bölüşümü masasında silah çekmeden duruyorlar.',
          trendHint: 'Açık nefret · Çıkar ateşkesi',
        },
        {
          id: 'micah-silas',
          fromId: 'micah',
          toId: 'silas',
          score: micahSilasScore,
          statusLabel: getRelationStatus(micahSilasScore),
          dynamicNote:
            'Birbirini öldürmeye geldiği dağ kulübesinden ortak çıktılar ama ikisi de diğerinin gözünü kırpmadan satabileceğini biliyor.',
          trendHint: 'Bitterroot anlaşması · 1885',
        },
        {
          id: 'caleb-clara',
          fromId: 'caleb',
          toId: 'clara',
          score: calebClaraScore,
          statusLabel: getRelationStatus(calebClaraScore),
          dynamicNote:
            '1884’ten beri hesap kitap ve telgraf saatlerini en az gürültüyle birleştiren iki gerçekçi ortak.',
          trendHint: 'Sessiz hesap ortaklığı',
        },
        {
          id: 'caleb-silas',
          fromId: 'caleb',
          toId: 'silas',
          score: calebSilasScore,
          statusLabel: getRelationStatus(calebSilasScore),
          dynamicNote:
            'İkisi de az konuşup payına bakar; kanyon yolunda ve vagon başında soğuk bir iş disiplini tutturmuş durumdalar.',
          trendHint: 'Profesyonel mesafe',
        },
        {
          id: 'clara-silas',
          fromId: 'clara',
          toId: 'silas',
          score: claraSilasScore,
          statusLabel: getRelationStatus(claraSilasScore),
          dynamicNote:
            'Clara’nın sokaktan getirdiği bilgiyi Silas dağ yollarında avına çeviriyor; yine de birbirlerine hiç sırt dönmüyorlar.',
          trendHint: 'İstihbarat & iz sürme',
        },
      ]
    : [];

  const filteredBasePairs = era1885Reached
    ? pairs.filter((p) => p.fromId !== 'hosea' && p.toId !== 'hosea')
    : pairs;
  const allPairs = [...filteredBasePairs, ...era1885Pairs];

  const cardTargets: MemberId[] = era1885Reached
    ? ['dutch', 'micah', 'caleb', 'clara', 'silas']
    : ['dutch', 'hosea', 'micah'];

  const individualCards: IndividualRelationCard[] = cardTargets.map((id) => {
    const m = getMemberById(id);
    const pair = allPairs.find((p) => p.fromId === 'arthur' && p.toId === id)!;
    return {
      member: m,
      score: pair.score,
      statusLabel: pair.statusLabel,
    };
  });

  return { pairs: allPairs, individualCards };
}

function getRelationToneGuidance(score: number): string {
  if (score >= 135) {
    return '100 üstü ÖLÜMÜNE YOLDAŞLIK — birbirinin cümlesini tamamlayan, bakışla anlaşan, ateşte ilk birbirini kollayan, ince mizahlı ve eşit kardeşlik';
  }
  if (score >= 115) {
    return '100 üstü KARDEŞTEN ÖTE — çok derin güven, gözü kapalı sırt kollama, samimi takılma, tam saygı ve sıfır kibir';
  }
  if (score >= 101) {
    return '100 üstü OLAĞANÜSTÜ BAĞ — standart sınırların ötesinde yakınlık, hızlı uyum, sıcak destek ve denk ortaklık';
  }
  if (score >= 80) return 'çok samimi, sırt sırta, denk ve yüksek saygılı';
  if (score >= 62) return 'sıcak, anlaşmaya yatkın';
  if (score >= 45) return 'ölçülü, iş odaklı';
  if (score >= 28) return 'soğuk, mesafeli, şüpheci';
  if (score >= 10) return 'sert, söz kesen, açık çatışma';
  return 'ACIMASIZ DÜŞMANLIK (ATIŞMA) — sıfıra inmiş ilişki, ağır Vahşi Batı hakaretleri, silah çekme iması, sert yüzleşme';
}

export function buildRelationsPromptSummary(pairs: RelationPair[]): string {
  const nameMap: Record<MemberId, string> = {
    arthur: 'Arthur',
    dutch: 'Dutch',
    hosea: 'Hosea',
    micah: 'Micah',
    caleb: 'Caleb',
    clara: 'Clara',
    silas: 'Silas',
  };
  return pairs
    .map(
      (p) =>
        `${nameMap[p.fromId]}↔${nameMap[p.toId]}: ${p.score}/150 (${getRelationToneGuidance(p.score)})`
    )
    .join(' | ');
}

export function extractEpisodeContext(
  scenes: StoryScene[],
  choicesByScene: Record<string, string>,
  customResponsesByScene?: Record<string, CustomChoiceResponse>
): EpisodeContextInfo {
  const hasReachedHoseaDeath =
    scenes.length >= 42 ||
    scenes.some(
      (s) =>
        s.id === 'scene-42-hosea-death' ||
        /\bBölüm 42\b/i.test(s.chapterNumber)
    );
  const era1885Reached = hasReached1885Era(scenes);

  for (let i = scenes.length - 1; i >= 0; i--) {
    const scene = scenes[i];
    const pickedId = choicesByScene[scene.id];
    if (pickedId) {
      let chosenPathLabel = 'Kendi Kararın';
      let summary = scene.openingParagraphs[0] || '';

      if (pickedId === CUSTOM_CHOICE_ID) {
        const custom = customResponsesByScene?.[scene.id];
        if (custom) {
          chosenPathLabel = `Özel Yanıt (${custom.speaker})`;
          summary = custom.outcomeProse || custom.journalLine || summary;
        }
      } else {
        const ch = scene.choices.find((c) => c.id === pickedId);
        if (ch) {
          chosenPathLabel = ch.pathLabel;
          summary = ch.outcomeProse || ch.journalLine || summary;
        }
      }

      const chNum = scene.chapterNumber.trim();
      const isRecentClimax =
        scene.id === 'scene-42-hosea-death' ||
        scene.id === 'scene-41-knife-duel' ||
        scene.id === 'scene-27-weight-of-gold' ||
        scene.id === 'scene-26-shoulder-to-shoulder' ||
        scene.id === 'scene-25-bridge-cataclysm' ||
        chNum === 'Bölüm 27' ||
        chNum === 'Bölüm 26' ||
        chNum === 'Bölüm 25' ||
        chNum === 'Bölüm XXVII' ||
        chNum === 'Bölüm XXVI' ||
        chNum === 'Bölüm XXV' ||
        i >= 24;

      return {
        sceneId: scene.id,
        chapterNumber: scene.chapterNumber,
        title: scene.title,
        location: scene.location,
        summary,
        chosenPathLabel,
        dateLabel: scene.dateLabel,
        isRecentClimax,
        chapterIndex: i + 1,
        hoseaDeceased: hasReachedHoseaDeath,
        era1885Reached,
      };
    }
  }

  const first = scenes[0];
  return {
    sceneId: first?.id || 'scene-dutch-fire',
    chapterNumber: first?.chapterNumber || 'Bölüm 1',
    title: first?.title || 'Közlerin Başında: Dutch’ın Hayali',
    location: first?.location || 'Blackwater Sırtındaki Kamp Ateşi',
    summary: 'İlk akşam kamp ateşi başında gelecek konuşuluyor.',
    chosenPathLabel: 'Başlangıç',
    dateLabel: first?.dateLabel,
    isRecentClimax: false,
    chapterIndex: 1,
    hoseaDeceased: hasReachedHoseaDeath,
    era1885Reached,
  };
}

function cleanTitle(title: string): string {
  return title.replace(/^Bölüm\s+[IVXLCDM\d]+:\s*/i, '').trim();
}

function getDirectedThoughtText(
  speakerId: MemberId,
  targetId: MemberId,
  score: number,
  episode: EpisodeContextInfo,
  micahChoicesCount: number
): string {
  const chNum = episode.chapterNumber.trim();
  const isCh27 =
    episode.sceneId === 'scene-27-weight-of-gold' ||
    chNum === 'Bölüm 27' ||
    chNum === 'Bölüm XXVII' ||
    episode.chapterIndex === 27;

  const isCh26 =
    episode.sceneId === 'scene-26-shoulder-to-shoulder' ||
    chNum === 'Bölüm 26' ||
    chNum === 'Bölüm XXVI' ||
    episode.chapterIndex === 26;

  const isCh25 =
    episode.sceneId === 'scene-25-bridge-cataclysm' ||
    chNum === 'Bölüm 25' ||
    chNum === 'Bölüm XXV' ||
    episode.chapterIndex === 25;

  const isCh42 =
    episode.sceneId === 'scene-42-hosea-death' ||
    chNum === 'Bölüm 42' ||
    episode.chapterIndex === 42;
  const isCh44 =
    episode.sceneId === 'scene-44-three-years-later' ||
    chNum === 'Bölüm 44' ||
    episode.chapterIndex === 44;
  const isEra1885 = Boolean(episode.era1885Reached) || episode.chapterIndex >= 44;
  const isHoseaDead = Boolean(episode.hoseaDeceased) || episode.chapterIndex >= 42;
  const isGeneratedPost27 = episode.chapterIndex >= 28;
  const shortTitle = cleanTitle(episode.title);

  // =========================================================================
  // 1. ARTHUR MORGAN (19 -> 22) PERSPECTIVE
  // =========================================================================
  if (speakerId === 'arthur') {
    if (isEra1885) {
      if (targetId === 'dutch') {
        return isCh44
          ? 'Son üç yıldır Dutch’la neredeyse tek bir gün bile ayrı düşmedik; o otuzuna geldi, ben yirmi iki oldum ve aramızdaki bağ artık paha biçilemez. Eyaletten eyalete at koştururken ne ben onun sözünden şaştım ne o benim sırtımı boş bıraktı. Yeni ortaklar gelip geçer ama bu kampın direği hâlâ ikimizle Micah.'
          : `${episode.chapterNumber} (‘${shortTitle}’) geride kaldı; üç yıldır omuz omuza yürüdüğümüz Dutch’la aramızdaki bağ her yeni işte daha da sarsılmaz hale geliyor.`;
      }
      if (targetId === 'micah') {
        return isCh44
          ? 'Son üç yıldır hep beraber takılıyoruz Micah’la — yollarda, baskınlarda, ateş başında tek bir an ayrılmadık. Ben yirmi iki oldum, o yirmi beş; aramızda ne kibir var ne de şüphe, kurduğumuz kardeşlik gerçekten paha biçilemez. Yeni ortaklar kendi payının hesabında dursun, benim gözüm kapalı sırtımı yaslayacağım adam hâlâ o.'
          : `${episode.chapterNumber} sonrasında da üç yıllık yoldaşım Micah’la aynı hızda hareket ediyoruz; kimin ne konuştuğunun önemi yok, ikimizin sırtı birbirine emanet.`;
      }
      if (targetId === 'caleb') {
        return score >= 70
          ? 'Caleb’ı 1883 Kasımında Red Fork tren garında kendi patronunu sattığı gece tanıdık. Lafı uzatmaz, duygulanmaz; ama çelik bir kapının kilidini açtığında ya da mühimmat defterini tuttuğunda tek kuruş şaşmaz.'
          : '1883’ten beri bizimle ama hâlâ sadece yüzde yirmi payının hesabını yapar; kasa sağlam oldukça yanımızda.';
      }
      if (targetId === 'clara') {
        return score >= 70
          ? '1884 yazında elinde şerif telgraf tarifesiyle kampa geldiği günden beri Clara bu ekibin en keskin zekası. Duygusal bağ peşinde değil, net bilgi ve eşit pay ister; işini temiz çıkardığı sürece masadaki yerini kimse tartışamaz.'
          : 'Clara konuşurken insanın yüzüne değil cebindeki anahtara bakar. Çıkarımız uyduğu sürece Winchester’ıyla arkamızı kollar, ters düşersek gözünü kırpmaz.';
      }
      if (targetId === 'silas') {
        return score >= 65
          ? 'Geçen kış Bitterroot Geçidi’nde Micah’ı yakalamaya gelip rozetini sobaya atan adam. Otuz iki yaşında, her kanyondan iz çıkarıyor — yine de eski bir ödül avcısına tamamen sırt dönülmez.'
          : 'Silas’ın sadakati çeyrek pay kadar ağır. Daha iyi bir fiyat duysa hepimizi birden satabilecek bir suratı var; bu yüzden gözüm hep üstünde.';
      }
    }
    // Arthur -> Dutch
    if (targetId === 'dutch') {
      if (score < 10) {
        return 'Aramız tamamen koptu Dutch’la. Bizi altın masallarıyla kandırıp kanyonlarda ölüme sürüklüyor. İlk fırsatta atımı çevirip kendi yoluma bakacağım.';
      }
      if (isCh42) {
        return 'Ona “Bırak Dutch, karışma, ölsün ikisinden biri” dedim ve o da vagonun tekerleğine yaslanıp ıslak purosunu toprağa attı. Yedi yıllık ortağının gözleri kapanırken yüzünde tek bir şefkat kırıntısı bile yoktu. Artık kampta sadece üçümüz varız ve aramızdaki bağ merhametle değil, çamurdaki o kanla mühürlendi.';
      }
      if (isHoseaDead && isGeneratedPost27) {
        return `${episode.chapterNumber} geride kaldı; Hosea’yı yağmurun altında gömdüğümüz o geceden beri bu kampta üç kişi kaldık. '${shortTitle}' sonrasında da Dutch aynı soğuk kararlılıkla yolunu çizdi — geri dönüş yok artık.`;
      }
      if (isCh27) {
        return 'Köprü işinden sonra altın çuvallarını kampta saydığımız akşam Hosea yüzümüze bağırıp kavgayı çıkardığında Dutch son anda aramıza girdi. Paltosunda hâlâ yol tozu ve barut vardı ama gözleri yalnızca altın keselerine odaklıydı. Eskisi gibi bizi tek bir aile gibi birleştirmeye uğraşmıyor; sesinde soğuk, yorgun bir sabırsızlık var. Hosea gibi kenarda ağlayacak halim yok; bu kampta sonuna kadar Dutch’ın işaretindeyim.';
      }
      if (isCh26) {
        return 'Dutch’ın kanyon boğazında güneşe karşı yaptığı o zafer konuşması kampın bütün şüphelerini sildi. Büyük risk aldık ama büyük kazandık. Onun inancı olmadan bu altınlar elimize geçmezdi.';
      }
      if (isCh25) {
        return 'Köprüyü havaya uçurduğumuzda Dutch uzaktan atını şaha kaldırıp bizi izliyordu. Çatışmanın ortasında bile planın bir sonraki adımını hesapladığını biliyorum.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} geride kaldı; '${shortTitle}' sonrasında Dutch yine masaya ağırlığını koydu. Gözlerindeki o soğuk kararlılık olmasa bu çete çoktan dağılırdı.`;
      }
      if (score >= 120) {
        return 'Dutch konuştuğunda tek kelime şüphe duymuyorum. Sadece bizi büyüten lider değil; ateşin ortasında sırtımı yasladığım gerçek ortağım.';
      }
      if (score >= 101) {
        return 'Bana artık sadece yetiştirdiği genç gibi değil, masadaki eşit ortağı gibi bakıyor. Blackwater günü geldiğinde gözümüz kapalı birbirimizi koruyacağız.';
      }
      return 'Büyük planlar kurmayı seviyor ama son kararlarda biraz fazla gaza basıyor gibi. Yine de gözüm onun işaretinde.';
    }

    // Arthur -> Hosea (CRITICAL FEUD / DECEASED AT CHAPTER 42+)
    if (targetId === 'hosea') {
      if (isHoseaDead) {
        return 'Yağmurun altında Micah’ın bıçağı boğazına inerken kütüğün üstünde kımıldamadan oturdum; Dutch’a “karışma” dedim. On dört yaşımda bana okumayı öğreten adam çamurun içinde acı içinde öldü ve ben hiçbir şey hissetmedim. Çamların arkasında ıslak toprağın altında yatıyor şimdi — artık bu kampta üç kişiyiz.';
      }
      if (score < 10) {
        if (isCh27) {
          return 'Ateşin başında kahve cezvesi taşarken Micah’ın üzerine atlayıp koca kampta bağıra çağıra yumruk salladın, sonra da dönüp bana akıl vermeye kalktın. Kaburgana indirdiğim o yumruktan sonra hâlâ aynı köşeden dik dik bakıyorsun. Dutch bile artık senin o bitmeyen mezar vaazlarından bıktı; arada sadece eski yılların külleri kaldı. Defterini al, ister kurut ister yak ama bir daha bu kampta bana el kaldırmaya ya da nutuk çekmeye kalkarsan yaşın başın demem.';
        }
        if (isCh26) {
          return 'Dutch The Count’ın üstünde zaferi müjdelerken senin yüzün sirke satıyordu. Sen bu kampta oturup ömrünü kâğıt karalayarak bitirebilirsin Hosea ama bu dünya korkakların sözüyle dönmüyor. Bana bir daha çocuk muamelesi yaparsan fena bozuşuruz.';
        }
        if (isCh25) {
          return 'Micah ile ben kurşun yağmurunun altına girip köprüyü havaya uçurduk! Senin o süslü planlarınla kalsaydık şimdi Blackwater zindanında çürüyorduk. Çeneni kapat ve kenarda bekle, bu işi yapanların önünde durma.';
        }
        if (isGeneratedPost27) {
          return `${episode.chapterNumber} bittiğinde hâlâ aynı köşede homurdanıyordun Hosea. '${shortTitle}' boyunca da herkesin sinirini bozup felaket tellallığı yapmaktan başka bir şey yapmadın. Artık kimse seni dinlemiyor; önümüzden çekil.`;
        }
        return 'Yetmişine merdiven dayamış gibi mızmızlanıp durmandan usandım artık. Her hamlemizde ayağımıza dolanıyorsun. Dutch seni eski hatıra diye kampta tutuyor olabilir ama benim sabrım kalmadı; gözümün önünden çekil!';
      }
      if (score < 30) {
        return `Aldığım sert kararlar aramızı tamamen soğuttu${micahChoicesCount > 0 ? '; Micah’a yakın durmam onu çileden çıkarıyor' : ''}. Bakışlarında artık baba şefkati değil, açık bir düşmanlık var.`;
      }
      if (score >= 120) {
        return 'Tek bir bakışımız haritadaki bütün açıkları çözmeye yetiyor. Bu çetede aklıma ve canıma en çok güvendiğim insan o.';
      }
      if (score >= 101) {
        return 'Bana sabrı ve sessizliği öğretmekle kalmadı; artık bir adım atmadan önce ilk onun yüzüne bakmam gerekmiyor, aynı anda aynı şeyi düşünüyoruz.';
      }
      return 'Bazen fazla temkinli davranıp bizi yavaşlattığını düşünsem de yaşının ve tecrübesinin hakkını veriyorum.';
    }

    // Arthur -> Micah (HIGH BROTHERHOOD: Score is 130 in Chapter 27)
    if (targetId === 'micah') {
      if (score < 10) {
        return 'Sırıtıp durma Micah! Hızlı ateş ediyorsun diye her boka burnunu sokmana izin vermeyeceğim. Bir sonraki hamlede beni ateşe atmaya kalkarsan o iki tabancanı da boğazına tıkarım.';
      }
      if (score < 30) {
        return 'Gülüşü de sabırsızlığı da tekin değil. Aramızda üç yaş bile yok ama sürekli üst perdeden hamle yapmaya çalışması sinirimi bozuyor.';
      }
      if (isCh42) {
        return 'Micah’ın böğrüne savrulan bıçağı atlatıp Hosea’nın bileğini yakalamasını izledim; kütüğün üstünde elimi bıçağıma götürdüm ama yerimden kalkmadım. Sonunda boğazına bastırılan çelikle ihtiyar acı içinde gözlerini kapattı. Kim ne derse desin, bu çete artık sadece ikimizin yan yana durabildiği kadar ayakta kalacak.';
      }
      if (isHoseaDead && isGeneratedPost27) {
        return `${episode.chapterNumber} boyunca kampta kalan üç kişiden en çok Micah’la aynı safta durduk. Hosea’nın öldüğü o yağmurlu geceden beri ne o sızlanan birini özlüyor ne ben; '${shortTitle}' sonrasında da sırtımızı sadece birbirimize yasladık.`;
      }
      if (isCh27) {
        return 'Kampta kahve cezvesi taşarken Micah’ın o küstah tavrı Hosea’yı çıldırttı, sonra da çamurda birbirine girdiler. Dürüst olayım: Micah’ın viski dökmesi de boş değil ama Hosea iki gündür hepimizin tepesinde vızıldayıp duruyordu, en sonunda yumruk yiyeceği belliydi. Kavgada hiç düşünmeden Micah’ın tarafını tutup ihtiyarı sandığa ittim; o da çenesi patlamış halde bana bakıp başını salladı. Bu kampta yaş farkıymış, eski gevezelikmiş hepsi çöp oldu. Kim ne derse desin, en zor anda sırtımı gözüm kapalı sadece ona yaslarım.';
      }
      if (isCh26) {
        return 'Kanyon dumanının ortasında omuz omuza durduk. Micah iki elinde altıpatlarlarla kurşun yağdırırken bir an bile tereddüt etmedi. Dutch’ın hayali gerçek olacaksa, bunu bizim bu ortak ateşimize borçlu olacak.';
      }
      if (isCh25) {
        return 'Micah’la köprüye dinamiti döşerken tam bir uyum içindeydik. Tek kelime etmeden fitili ateşledik, patlama havayı yardığında sırt sırta verip geri çekildik. Ondan daha sağlam bir çatışma ortağı düşünemiyorum.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} boyunca Micah’la yine aynı safta durduk. '${shortTitle}' olayında da kimin ne düşündüğüne aldırmadan birbirimizin açığını kapattık. Bu kampta onun kadar gözü kara bir ortak yok.`;
      }
      if (score >= 120) {
        return 'Başta barut fıçısı sandığım adam, şimdi en dar sokakta gözümü kırpmadan yanımda duran yoldaşım oldu. Birbirimizin hamlesini tek söz etmeden okuyoruz.';
      }
      if (score >= 101) {
        return 'Aramızdaki üç yaşlık gerginlik tamamen eridi. Aynı safta omuz omuza çatışırken birbirimize tam saygı duyan iki denk silah arkadaşıyız.';
      }
      return 'Sivri ve sabırsız ama iş ciddiye bindiğinde eli titremiyor. Aynı tarafta durduğumuz sürece ondan daha hızlı destek bulmak zor.';
    }
  }

  // =========================================================================
  // 2. DUTCH VAN DER LINDE (27 -> 30) PERSPECTIVE
  // =========================================================================
  if (speakerId === 'dutch') {
    if (isEra1885) {
      if (targetId === 'arthur') {
        return 'Son üç yıldır hep beraber at koşturduk Arthur; yirmi ikine bastığın bugün paha biçilemez bir sadakat ve akılla benim en sarsılmaz ortağımsın. Yeni ortaklar pay için gelir ama bu kampın kalbi seninle, Micah’la ve benim aramda.';
      }
      if (targetId === 'micah') {
        return 'Üç yıldır seninle ve Arthur’la tek bir gün bile ayrı düşmedik Micah; yirmi beşinde hâlâ kampın en hızlı silahı ve paha biçilemez bir yoldaşsın. Üçümüz sırt sırta durdukça bu yeni ortakların hiçbiri çizgiden çıkamaz.';
      }
      if (targetId === 'caleb') {
        return 'Red Fork’tan beri kasa işini şansa bırakmadık; Caleb duygusuz olabilir ama demir vagonlar ve mühimmat hesabı söz konusuysa ondan iyisi yok.';
      }
      if (targetId === 'clara') {
        return 'Clara konuşmalarıma gülümsemiyor bile — tek sorduğu banka sevkiyat saati ve yüzdelik pay. Zor bir kadın ama getirdiği her telgraf altın değerinde.';
      }
      if (targetId === 'silas') {
        return 'Eski bir ödül avcısını kendi kampında uyutmak ateşle oynamaktır. Yine de peşimizdeki kanun adamlarının kokusunu bizden önce aldığı sürece çeyrek payını öderim.';
      }
    }
    // Dutch -> Arthur
    if (targetId === 'arthur') {
      if (isCh42) {
        return '“Bırak Dutch. Karışma. Ölsün ikisinden biri.” Arthur kütüğün üstünden o buz gibi sesle konuştuğunda elimin altındaki puroyu çamura attım. Yıllar önce yanıma aldığım çocuk artık benim kadar sert, belki de benden bile soğuk; artık bu kampı üç kişi sırtlayacağız.';
      }
      if (isHoseaDead && isGeneratedPost27) {
        return `Hosea’yı çamların altına gömdüğümüz o geceden beri bu kampta sadece üçümüz varız. ${episode.chapterNumber} (‘${shortTitle}’) sırasında da Arthur tek kelime tereddüt etmeden ağırlığını koydu; artık birbirimizden başka kimsemiz yok.`;
      }
      if (isCh27) {
        return 'Kampta fasulye kazanının yanında ortalık birbirine girdiğinde Arthur tereddüt bile etmeden aramıza atladı; yumrukları konuşurken bile gözünde korku yoktu. On dokuz yaşında bir delikanlının bana yıllarca yoldaşlık etmiş Hosea’yı sandığa savurmasını izlemek biraz tuhaf hissettirdi, yalan söylemem… ama bu kampta artık kimin sözünün ağırlığı olduğunu gördüm. Biraz sertleşti, belki gereğinden fazla karardı; ama bu dünyada merhametle ayakta kalınmıyor.';
      }
      if (isCh26) {
        return 'Oğlum Arthur Micah ile birlikte yolu kanla ve barutla açtı! O köprünün dumanı tüterken yanımda durduğu an bu çetenin geleceğinden en ufak bir şüphe duymadım.';
      }
      if (isCh25) {
        return 'Köprü paramparça olurken Arthur’un soğukkanlılığını izledim. Bu çocuk artık sadece bir uygulayıcı değil, vizyonumu gerçeğe dönüştüren ateşin ta kendisi.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} sürecinde Arthur yine ağırlığını koydu. '${shortTitle}' sırasında aldığı tavır tam beklediğim gibiydi. Sırtımı ona yasladığımda kimse önümde duramaz.`;
      }
      if (score >= 120) {
        return 'Arthur benim sadece sağ kolum değil, bu çetenin omurgası. Onun durduğu yerde kurşun yağsa bile planım sarsılmaz.';
      }
      if (score >= 101) {
        return 'On dokuz yaşında olduğuna inanmak güç; olgunluğu ve sadakatiyle artık yanımda yürüyen tam denk bir lider ortağı.';
      }
      return 'Büyüttüğüm en sağlam adam. Sözümü ikiletmeden durumu tartıyor; gelecekte bu kampı gözüm kapalı ona bırakabilirim.';
    }

    // Dutch -> Hosea
    if (targetId === 'hosea') {
      if (isHoseaDead) {
        return 'Vagonun tekerleğine yaslanıp ıslak puroyu toprağa attım ve yedi yıllık kurucu ortağımın çamurda acı içinde ölmesini seyrettim. Cep saati hâlâ cebimde ağır duruyor… Belki merhametsizdik ama çürüyen bu yapı başka türlü ayakta kalmayacaktı. Senin devrin o yağmurlu gece yarısında kapandı Hosea.';
      }
      if (score < 20) {
        return 'Hosea delirdiğimi söylüyor ama asıl delilik korkudan donup kalmaktır! Altınlar heybelerdeyken hala mezar kazmaktan bahsediyor. Ya arkamda dursun ya da sussun!';
      }
      if (score >= 101) {
        return 'Hosea ile yıllardır hiç olmadığımız kadar aynı frekanstayız; benim ateşim onun soğukkanlılığıyla kusursuz çalışıyor.';
      }
      if (isCh27) {
        return 'Hosea’yla aramızda yılların emeği var, onu tek kalemde silemem… ama akşam kamptaki o yumruklu kavgadan sonra aynı ateşe baktığımda içim daralıyor. Defterine iki damla viski sıçradı diye bağırıp çağırarak koca kampı ayağa kaldırdı, Arthur’un bile üzerine yürüdü. Bütün ekip ondan soğudu. Eski dostumu kaybetmek istemiyorum ama bu kampta her akşam huzur kaçıran bir ihtiyar da istemiyorum. Eski hatır daha ne kadar yeter bilmiyorum.';
      }
      if (isCh26) {
        return 'Hosea kanyon zaferimize bile şüpheyle bakıyor. Yılların hatırı olmasa sesimi yükseltirdim; ama artık çetenin ateşi onun soğuk hesaplarını aştı.';
      }
      if (isCh25) {
        return 'Köprü patladığında Hosea’nın yüzündeki o dehşeti gördüm. Bazen dostumun yaşlandığını ve artık bu büyük rüzgarı taşıyamadığını hissediyorum.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} boyunca Hosea yine defterine gömüldü. '${shortTitle}' sırasında bile homurdanıp duruyor; eski hatırımız giderek inceliyor ve ekip artık onu dinlemekten yoruldu.`;
      }
      return 'Her adımı gereğinden fazla hesaplayıp ekibin hızını kesiyor; yine de eski hatırı için sesimi yükseltmiyorum.';
    }

    // Dutch -> Micah
    if (targetId === 'micah') {
      if (isCh42) {
        return 'Hosea’nın böğrüne savurduğu bıçağı durdurup boğazına bastırdığı an bu kampın yeni gerçeği yazıldı. Çamurdan kalkıp kanlı bıçağını sildiğinde gözümde eski ortağımın hayaleti vardı ama geride duran adam artık Micah’tı. Bundan sonra üç kişiyiz — birbirimize bıçak çekmediğimiz sürece önümüzde kimse duramaz.';
      }
      if (isHoseaDead && isGeneratedPost27) {
        return `Hosea’nın mezarını kapattığımız geceden sonra kamp soğudu ama disiplin arttı. ${episode.chapterNumber} (‘${shortTitle}’) olayında da Micah’ın gözü karalığı bize yol açtı; artık geri adım atacak lüksümüz yok.`;
      }
      if (isCh27) {
        return 'Kamp ateşinin başındaki o yumruklu kavgada fasulye tenceresi devrildi, kaşı açıldı, çamur içinde yuvarlandılar… Hosea’nın çığlığı vadiyi inletti. Micah da az değil ama Hosea artık herkese sataşıyor. Öte yandan Hosea defterini çamurdan toplarken elinde viski lekesi vardı; bütün kamp ondan yüz çevirmişken bir o köşede tek başına kalıyor. Onun yumuşak kalbi bizi yaşatmaz, Micah ile Arthur’un sertliği yaşatır… yine de eski dostumu bu halde görmek içimi burkmuyor değil.';
      }
      if (isCh26) {
        return 'Micah kurşun yağmurunun ortasında bir an bile sendelemedi. Hosea’nın tereddütlerine inat Micah bana zaferi getiren silahlardan biri oldu.';
      }
      if (isCh25) {
        return 'Micah dinamiti ateşlerkenki cesaretiyle takdirimi kazandı. Bazen dizginlemek zor olsa da büyük işler cesur adamlarla yapılır.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} bittiğinde ('${shortTitle}') Micah yine geri adım atmadı. Bazen kampta ortalığı karıştırsa da iş başa düştüğünde yanında duran nadir adamlardan.`;
      }
      if (score >= 101) {
        return 'Micah’ın hızına ve gözü karalığına artık tam güveniyorum; büyük hamlelerde geri çekilmeyen nadir adamlardan.';
      }
      return 'Yeni ama tehlikeli derecede istekli bir silah. Doğru yere yönlendirdiğim sürece Blackwater yolunda çok işimize yarayacak.';
    }
  }

  // =========================================================================
  // 3. HOSEA MATTHEWS (38) PERSPECTIVE (BRUTAL FEUD / DECEASED AT CHAPTER 42+)
  // =========================================================================
  if (speakerId === 'hosea') {
    // Hosea -> Arthur (CRITICAL FEUD / DECEASED)
    if (targetId === 'arthur') {
      if (isHoseaDead) {
        return '† (Son Nefesi — Bölüm 42): Boğazımdaki çelik nefesimi keserken kütüğün üstündeki gözlerine baktım Arthur… “Bırak Dutch, karışma” dedin. On dört yaşında elimden tuttuğum çocuk, ölümümü seyredip elini kınına koydu. O yağmurlu çamurda sadece ben değil, senin vicdanın da gömüldü.';
      }
      if (score < 10) {
        if (isCh27) {
          return 'Ateşin bu yakasında kaburgamı tutarak oturuyorum ve kampa baktığımda midem bulanıyor. On dokuz yaşında bir çocuğu aldım, okumayı öğrettim, ilk tüfeğini verirken gözlerine baktım… şimdi kampta Micah’ın yüzsüzlüğünü savunup hiç düşünmeden bana yumruk sallıyor, yakamdan tutup erzak sandığına savuruyor. Gözlerinde ne pişmanlık var ne eski hürmet; sadece soğuk bir nefret. Bu çete artık benim yuvam değil, Arthur da benim büyüttüğüm çocuk değil.';
        }
        if (isCh26) {
          return 'O köprünün dumanı göğe yükselirken Dutch’ın peşinden nara atıyordun. Gençliğin ve vicdanın o uçurumdan aşağı yuvarlandı Arthur. Dutch seni altınla sarhoş etti, Micah ise parmağını tetiğe yapıştırdı. Bu kampta artık benim sözümü dinleyecek bir oğlum kalmadı.';
        }
        if (isCh25) {
          return 'Köprüyü havaya uçurdunuz... Tahta parçalarıyla birlikte bu çetenin bütün onuru da parçalandı. Çığlıkları duymadın mı Arthur? Sana sabrı ve aklı öğreten adama sırt çevirip bir delinin arkasından dinamit patlattın. Yazıklar olsun verdiğim her emeğe.';
        }
        if (isGeneratedPost27) {
          return `Yine durmadınız değil mi Arthur? '${shortTitle}' oldu bitti, ortalığı germekten başka ne yaptınız? Bana dik dik bakıp durma; Micah’ın kuyruğuna takılmış bir zorbadan başka hiçbir şey değilsin artık.`;
        }
        return 'Bana hala "Hosea" demeye utanmıyor musun? Dutch’ın hayalleriyle Micah’ın zehri seni bitirdi. Bir daha çadırımın etrafında dolaşıp bana akıl kesmeye kalkarsan bu yaşlı elin de altıpatlara uzanabileceğini sakın unutma.';
      }
      if (score < 30) {
        return `Arthur benim yolumdan tamamen saptı. Gözü dönmüş bir sertlikle ilerliyor${micahChoicesCount > 0 ? '; Micah’la yan yana yürüdükçe ruhunu kaybediyor' : ''}. Onu kurtarmak için artık çok geç olabilir.`;
      }
      if (score >= 120) {
        return 'Arthur öğrettiğim her şeyi benden bile berrak görmeye başladı. Bu çete bir gün dağılmayacaksa bunu en çok onun aklına ve vicdanına borçlu olacak.';
      }
      if (score >= 101) {
        return 'Artık öğrencim değil, en güvendiğim akıl ortağım. Çetenin en zor gecelerinde bile tek bakışta ne yapacağımızı biliyoruz.';
      }
      return 'İyi niyetli ama zaman zaman aceleye veya sertliğe kapılıyor. Ona hala nefes alıp düşünmeyi hatırlatmam gerekiyor.';
    }

    // Hosea -> Dutch
    if (targetId === 'dutch') {
      if (isHoseaDead) {
        return '† (Son Nefesi — Bölüm 42): Vagonun tekerleğine yaslanıp ıslak purosunu yere atan o gözleri asla unutmayacağım Dutch… Yedi yıllık dostunun boğazı çamurda kesilirken yüzünde en ufak bir şefkat yoktu. Cebindeki cep saatim her tıkırdadığında bu çetenin nasıl kendi kendini yediğini hatırlayacaksın.';
      }
      if (score < 20) {
        return 'Dutch’ın gözünü hırs değil düpedüz delilik bürüdü. Kanyona kan döktü, çocukları katil yaptı ve buna "özgürlük" diyor. Hepimizi kendi elleriyle darağacına asacak!';
      }
      if (score >= 101) {
        return 'Dutch sonunda büyük hayalleriyle gerçekçi hesapları aynı masaya koymayı başardı. Eski günlerimizdeki gibi tek bir akıl gibiyiz.';
      }
      if (isCh27) {
        return 'Dutch’ı yıllardır tanırım, o yüzden bana hâlâ bağırmadığına bakıp kendimi kandırmıyorum. Micah’la çamurda yumruk yumruğa girdiğimizde bile aramıza girip beni değil, ikimizi susturdu; sonra gidip altın çuvallarının başına oturdu. Ona “bu köpek kampı çürütüyor, Arthur bile bana el kaldırdı” dedim; sadece buz gibi bir sessizlikle yüzüme baktı. Ne düşman olduk ne eski dostuz… Dutch yavaş yavaş elimden kayıp gidiyor ve bu beni ölümden bile çok korkutuyor.';
      }
      if (isCh26) {
        return 'Büyük risk büyük ödül getirdi diyor... Ama ödenen bedeli hesaba katmıyor. Çetenin gençlerini kana alıştırdı; bu yolun sonu felaket Dutch, bunu ne zaman anlayacaksın?';
      }
      if (isCh25) {
        return 'Köprüyü patlatmak Dutch’ın sonunu hazırlayan kibir oldu. Bir posta arabası için bütün eyaleti ayağa kaldırdı. Bu ateşi söndüremeyeceğiz.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} boyunca ('${shortTitle}') Dutch bir adım daha uzaklaştı. Eski dostluk artık sadece kâğıt üzerinde kaldı; sesimi duymak bile istemiyor.`;
      }
      return 'Hırsı gözünü örtmeye başladı; freni bırakırsak hepimizi Blackwater kayalıklarına sürükleyecek.';
    }

    // Hosea -> Micah (CRITICAL FEUD / DECEASED)
    if (targetId === 'micah') {
      if (isHoseaDead) {
        return '† (Son Nefesi — Bölüm 42): Bileğimi tutup bütün ağırlığınla bıçağı gırtlağıma bastırırken gözlerindeki o bulanık sevinci gördüm Bell… Acı içinde gözlerim kapandı ama şunu bil: Dutch’ın da Morgan’ın da gözünde artık sadece kana bulanmış bir hayvansın; bir sonraki bıçak senin sırtına inecek.';
      }
      if (score < 10) {
        if (isCh27) {
          return 'Defterimin üstüne viski döküp kahkaha attığın an elin kolun bağlı kalsaydı keşke Bell! Çenene indirdiğim o yumruğun acısı yetmez sana. Çamurda boğuşurken yakamdan tutup boğazımı sıkmaya kalktın, yetmedi Arthur’u da üstüme saldın. Bu kampı ahıra çevirdin, erzağından nöbetine kadar her düzeni bozdun. Bir gece uyurken gırtlağına yapışmazsam bana da Hosea demesinler.';
        }
        if (isCh26) {
          return 'Altın çuvallarının üstüne oturup sırıtan bir çakalsın Micah. Genç çocuğu da kendine benzettin. Dutch’ın gözünü boyayabilirsin ama benim namlumun ucunu asla unutma.';
        }
        if (isCh25) {
          return 'Köprüyü havaya uçururken yüzündeki o deli gülüşünü gördüm. Sen bu çeteyi kurtarmıyorsun Bell; boynumuza ilmiği geçiriyorsun. Seni bu kampa alan güne lanet olsun.';
        }
        if (isGeneratedPost27) {
          return `${episode.chapterNumber} boyunca yine rahat durmadın Micah. '${shortTitle}' sırasında bile kampta huzur bırakmadın. Bu çete senin yüzünden dağılacak, ama önce senin hesabını göreceğim.`;
        }
        return 'Pis sırıtışını yüzünden sil yoksa o dişleri tek tek dökerim Micah Bell. Sen bu çeteye ayak bastığın gün cehennemin kapısını araladın. Dutch seni görmüyor olabilir ama ben ne mal olduğunu çok iyi biliyorum; arkamı sana asla dönmeyeceğim.';
      }
      if (score < 30) {
        return 'Kibrit gibi adam; barut fıçısının yanında gülümseyerek bekliyor. İlk fırsatta hepimizi ateşe atabilir.';
      }
      if (score >= 101) {
        return 'Yanılmışım demek zor ama Micah nihayet barutunu başıboş savurmak yerine ekibin planına uydurmayı öğrendi.';
      }
      return 'Elini çabuk tuttuğu zaman işe yarıyor fakat kampın huzuru için onu hep göz önünde tutmak şart.';
    }
  }

  // =========================================================================
  // 4. MICAH BELL (22 -> 25) PERSPECTIVE
  // =========================================================================
  if (speakerId === 'micah') {
    if (isEra1885) {
      if (targetId === 'arthur') {
        return 'Son üç yıldır hep beraberiz Morgan — sen yirmi iki, ben yirmi beş oldum ve birlikte sayısız beladan sıyrıldık. Aramızdaki yoldaşlık benim için paha biçilemez; şu yeni çıkar ortaklarının hepsi gitse bile ben yine seninle ve Dutch’la omuz omuza kalırım.';
      }
      if (targetId === 'dutch') {
        return 'Üç yıldır seninle ve Morgan’la aynı tozda, aynı ateşin başında hep beraber yürüdük Dutch; otuzuna geldiğin bugün bile senin vizyonuna ve hızımıza duyduğum güven paha biçilemez. Yeni gelenleri oyuna aldık ama bu çetenin gerçek sahipleri biz üçümüzüz.';
      }
      if (targetId === 'caleb') {
        return 'Eski demiryolu köpeği bütün gün kilit ve mermi sayıyor. İyi kasa açıyor ama sıkıcı herif — payını aldığı sürece işini yapıyor, yine de gözüm üstünde.';
      }
      if (targetId === 'clara') {
        return 'O kendini beğenmiş kumarbaz kadın sürekli tepeden bakıyor. İş getirdiği için Dutch ve Morgan’la şimdilik ses çıkarmıyoruz ama kendi payından fazlasına göz dikerse hesabını keserim.';
      }
      if (targetId === 'silas') {
        return 'Bitterroot’ta beni öldürmeye gelip daha fazla para görünce yanıma oturan herif… Ona güvendiğimi sanıyorsa yanılıyor; sadece işimi gördüğü sürece nefes alıyor.';
      }
    }
    // Micah -> Arthur (HIGH BROTHERHOOD: Score is 130 in Chapter 27)
    if (targetId === 'arthur') {
      if (score < 10) {
        return 'Bana emir vermeyi kes Morgan! Dutch’ın gözdesi olabilirsin ama bu dağlarda yaşamak istiyorsan tetiğe basacaksın. Önüme çıkarsan kim olduğunu sormadan namluyu sana da çeviririm.';
      }
      if (score < 30) {
        return 'Aynı yaş kuşağındayız ama fazla ağır kanlı ve şüpheci davranıyor. Her işin altına kural koyup durmasa sahada çok daha hızlı ilerleriz.';
      }
      if (isCh42) {
        return 'Dutch’a “karışma, ölsün ikisinden biri” dediğinde anladım ki artık bu kampta benden yana kimse yok — senden başka Morgan. İhtiyarın boğazındaki bıçağı bastırırken arkamda taş gibi durdun. Çamların dibine gömdüğümüz o geceden sonra artık üçümüz varız; seninle sırt sırta durdukça bu dağlarda kimse bize diş geçiremez.';
      }
      if (isHoseaDead && isGeneratedPost27) {
        return `${episode.chapterNumber} (‘${shortTitle}’) geride kaldı; Hosea çamların altında soğurken kampta işler artık seninle benim hızımda dönüyor Morgan. Üç kişiyiz artık ve kimse elini korkak alıştırmıyor.`;
      }
      if (isCh27) {
        return 'Kampın ortasında çamurda yuvarlanırken tereddüt etmeden atlayıp o bunak ihtiyarı sırtımdan çektiğin an iş bitti Morgan. İhtiyar bana yumruk attı ama kaburgasını ezdiğin an suratının halini görmeliydin, hâlâ gülesim geliyor! Aramızda üç yaş var ama aynı ateşten geçmiş gibiyiz; ne sen benim önüme eğilirsin ne ben senin. Hosea gibi çadıra sinip ağlasın; bu kamp seninle benim gibi dik duranlara kalacak.';
      }
      if (isCh26) {
        return 'Arthur kanyon çıkışında altınları yüklerken bana göz kırptı. İşte aradığım ortak bu! İhtiyarların laf kalabalığına karnımız tok; biz tetiği çekeriz, altınları toplarız. Arthur benim bu kamptaki tek dengim.';
      }
      if (isCh25) {
        return 'Köprü paramparça olurken Arthur’la yan yana kayanın arkasındaydık. Birimiz şarjör boşaltırken diğeri dolduruyordu; kusursuz bir kan banyosuydu. Morgan’la sırt sırta durduğumuz sürece bu çetenin sırtı yere gelmez.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} boyunca yine aynı saftaydık Morgan! '${shortTitle}' sırasında da kimsenin ne dediğine bakmadan dik durduk. Aramızdaki ortaklık sürdükçe bu kampta kimse bize diş geçiremez.`;
      }
      if (score >= 120) {
        return 'Arthur’la aramızda ne kibir kaldı ne kuşku. Kurşun yağarken ilk onun kanadını kapatırım, bilirim ki o da hiç düşünmeden benimkini kapatır. Öyle yoldaş zor bulunur.';
      }
      if (score >= 101) {
        return 'Aramızda zaten üç yaş var, baştaki saçma rekabeti gömdük. Arthur hem aklı çalışan hem eli hiç titremeyen denk bir ortak; onunla her baskına gözüm kapalı girerim.';
      }
      return 'Arthur sandığımdan çok daha sağlam çıktı. Boş laf etmiyor, sert kararlarda geri adım atmıyor; tam aradığım türden bir silah arkadaşı.';
    }

    // Micah -> Dutch
    if (targetId === 'dutch') {
      if (isCh42) {
        return 'Vagonun tekerleğine yaslanıp ıslak puroyu toprağa attığı an Dutch’ın gerçek yüzünü gördüm: eski ortağının boğazı kesilirken kılını kıpırdatmadı. Sonra da cep saatini cebine koyup “artık üç kişiyiz” dedi. İşte gerçek liderlik budur — duygusallığı çamura gömdü!';
      }
      if (isHoseaDead && isGeneratedPost27) {
        return `${episode.chapterNumber} sonrasında Dutch artık geçmişe değil sadece önümüzdeki ganimete bakıyor. '${shortTitle}' olayında da gördük; Hosea’nın korkaklığı mezarla kapandı, üç silah tek hedefiz.`;
      }
      if (isCh27) {
        return 'Dutch kamptaki o yumruklu kavgayı ayırdı ama gözlerini gördüm; Hosea’nın çığlıklarından en az benim kadar bıkmış durumda. Altınları tartarken ihtiyarın gelip tencereyi devirmesi bardağı taşırdı. Doğrusu da bu: Dutch büyük hayaller kuruyor ama bu kampı ayakta tutan benimle Morgan. Yeter ki o moruğun ağlamalarına yine yumuşamasın.';
      }
      if (isCh26) {
        return 'Dutch The Count’ın üstünde kanyona daldığında tam bir efsaneydi. İhtiyar Hosea’ya kalsaydık hala çalı diplerinde saklanıyorduk. Dutch’ın arkasından cehenneme bile giderim.';
      }
      if (isCh25) {
        return 'Dutch köprünün havaya uçmasına izin verdiğinde doğru liderin yanında olduğumu anladım. O büyük hedefler koyuyor, ben de yolunu temizliyorum.';
      }
      if (isGeneratedPost27) {
        return `${episode.chapterNumber} sonrasında Dutch’ın yüzündeki o sert çizgiyi gördüm. '${shortTitle}' boyunca yaşananlar Hosea’nın sızlanmalarının ne kadar boş olduğunu bir kez daha gösterdi.`;
      }
      if (score >= 101) {
        return 'Dutch bu işin kitabını yazmış; onun büyük hedefleriyle benim hızım birleşince önümüzde duracak şerif tanımam.';
      }
      return 'Liderliği güçlü ve büyük düşünüyor, tam benim kalemim. Yeter ki Hosea’nın korkaklığına takılıp kalmasın.';
    }

    // Micah -> Hosea (CRITICAL FEUD / DECEASED)
    if (targetId === 'hosea') {
      if (isHoseaDead) {
        return 'Böğrümdeki ceketimi yardı ama bileğini yakalayıp bıçağı gırtlağına bastırdığım an gözlerindeki ışık söndü. Kendi istedi bunu — bıçağı çeken de oydu, kampa zehir saçan da! Çamların dibinde soğuyup gitti; artık kulağımızın dibinde sızlanan bir moruk yok.';
      }
      if (score < 10) {
        if (isCh27) {
          return 'Bak şu sandığa sinmiş moruğa… İki damla viski defterine sıçradı diye kahve başında kudurup yumruk savurdu, sonra da Morgan’ın yumruğunu yiyip çamura oturdu. Çenemin kenarı hâlâ sızlıyor ama değdi; bütün kamp gerçek yüzünü gördü. Bir daha elini kaldırmaya kalkarsa o yaşlı kemiklerini kırmadan bırakmam. Gece yarısı atına binip defolsa herkes rahat nefes alacak.';
        }
        if (isCh26) {
          return 'Dutch atının üstünde naralar atarken sen arkada kadınlar gibi titriyordun Hosea. Kanyonda barut kokusu varken sen ancak defterine ağlarsın. Çekil aramızdan!';
        }
        if (isCh25) {
          return 'Dinamitin sesini duyunca yüreğin ağzına geldi değil mi ihtiyar? Arthur’la ben o köprüyü cehenneme çevirirken sen dizlerini dövüyordun. Artık bu kampta söz geçiremezsin, kapa o kokuşmuş çeneni!';
        }
        if (isGeneratedPost27) {
          return `${episode.chapterNumber} geride kaldı Hosea, hâlâ aynı köşede zehir kusuyorsun! '${shortTitle}' sırasında bile surat asıp milletin keyfini kaçırdın. Karşıma bir daha dikilirsen o bastonunu kırar eline veririm.`;
        }
        return 'Sürekli arkamdan konuşup Dutch’ın kulağına zehir akıtıyorsun bunak herif. Bak bana iyi kulak ver: Benimle Arthur kurşunun önünde dururken sen çadırda titriyorsun. Karşıma bir daha dikilirsen o bastonunu sana yediririm.';
      }
      if (score < 30) {
        return 'Her planı korkuyla törpülüyor; onun hızıyla beklersek Blackwater kasasını torunlarımız soyar.';
      }
      if (score >= 101) {
        return 'Yaşlı kurt plan kurarken boşuna nefes tüketmiyormuş; soğukkanlılığı bizim hızımıza beklenmedik bir zırh ekledi.';
      }
      return 'Fazla kâğıt kalem meraklısı ama tuzakları önceden sezdiğini kabul etmek lazım.';
    }
  }

  // =========================================================================
  // 5. CALEB VANCE (26 · JOINED NOV 1883)
  // =========================================================================
  if (speakerId === 'caleb') {
    if (targetId === 'arthur') {
      return score >= 70
        ? 'Bu kampta Dutch ve Micah’la kurduğun üç yıllık çekirdek zaten her işi sırtlıyor Morgan. Ben aile bağlarına inanmam ama kasa kapağını açarken senin ekibinin yanında durmak kârlı iş.'
        : 'İyi tetik çekiyorsun, hesabını da biliyorsun. Payım eksiksiz çıktığı sürece seninle Red Fork’taki gibi temiz iş çıkarırız.';
    }
    if (targetId === 'dutch') {
      return 'Dutch, Arthur ve Micah’la üç yıldır sarsılmaz bir çekirdek kurmuş; ben büyük vizyonlara değil demir kasadaki altın ağırlığına bakarım. Sözünü tuttuğu sürece kapıları açarım.';
    }
    if (targetId === 'micah') {
      return 'Gürültücü herif ama Morgan’la ve Dutch’la üç yıllık uyumu inkâr edilemez. Ben sessiz kilit açarım, o ön hattı dağıtır; payımıza zarar vermese iyi eder.';
    }
    if (targetId === 'clara') {
      return 'Clara duygusal saçmalıklarla uğraşmaz, doğru bilgiyi doğru saate oturtur. Bu kampta kafası çalışan nadir insanlardan biri.';
    }
    if (targetId === 'silas') {
      return 'Eski ödül avcısı işini biliyor ama fazla soğuk. Mühimmat çantalarımın yakınına izinsiz sokulmadığı sürece sorun yok.';
    }
  }

  // =========================================================================
  // 6. CLARA BOONE (24 · JOINED JUN 1884)
  // =========================================================================
  if (speakerId === 'clara') {
    if (targetId === 'arthur') {
      return score >= 70
        ? 'Sen, Dutch ve Micah üç yıldır birbirinize etle tırnak gibisiniz Arthur. İşin aslı gereğinden fazla yakışıklı ve taş gibi ciddisin; yine de gözünü kâğıtlardan ayırmadığın ve getirdiğim telgraf saatlerinden eşit payımı çıkardığın sürece ortaklığımız yürür.'
        : 'Yirmi iki yaşında bir sağ kolsun; fazla yakışıklı ve fazla ciddi olman kasabada dikkat çekiyor ama gözün keskin. Yine de benim payıma dokunan ya da akıl vermeye kalkan ilk anda Winchester’ımı doldururum.';
    }
    if (targetId === 'dutch') {
      return 'Dutch büyük laflar etmeyi seviyor ama masayı asıl ayakta tutan bizim getirdiğimiz istihbarat ve kasalar. Rakamlar tuttuğu sürece dinlerim.';
    }
    if (targetId === 'micah') {
      return 'Arthur ve Dutch’ın gözbebeği olduğu için şimdilik önümde duruyor. Kendi işine baktığı ve benim payıma göz dikmediği sürece namlumu başka yöne çeviririm.';
    }
    if (targetId === 'caleb') {
      return 'Caleb saat gibi çalışır. Deadwood’dan getirdiğim her kasa şifresini tereddüt etmeden paraya çeviriyor; en azından duygusuz ve güvenilir.';
    }
    if (targetId === 'silas') {
      return 'Silas geçen kış rozeti ateşe attı ama kanun adamlarının korkusunu hâlâ iyi bilir. Ben kasabanın içini dinlerim, o da dışarıdaki izleri temizler.';
    }
  }

  // =========================================================================
  // 7. SILAS "DEMIR" GRAVES (32 · JOINED FEB 1885)
  // =========================================================================
  if (speakerId === 'silas') {
    if (targetId === 'arthur') {
      return score >= 65
        ? 'Yirmi ikisinde bile eski kurtlardan daha sert bakıyorsun Morgan. Dutch ve Micah’la üç yıldır nasıl omuz omuza yürüdüğünüzü Bitterroot’tan indiğim ilk gün gördüm.'
        : 'Benden hoşlanmadığını biliyorum Morgan, zaten sevilmeye de gelmedim. Çeyrek payımı verin, ben de peşinizdeki kelle avcılarını toprağa gömeyim.';
    }
    if (targetId === 'dutch') {
      return 'Otuzundaki bir hatibin büyük laflarına karnım tok ama ekibini üç yıldır dimdik tuttuğunu inkâr edemem. Ben paraya bakarım — kasa dolmazsa giderim.';
    }
    if (targetId === 'micah') {
      return 'Kışın kulübede namlunun ucundaydı Bell. Arthur ve Dutch’la kurduğunuz üç yıllık düzeni ve kasadaki parayı görünce taraf değiştirdim; payım tam olduğu sürece sorun yok.';
    }
    if (targetId === 'caleb') {
      return 'Az konuşan adamlara saygım vardır. Caleb mühimmatı sayar, atları hazırlar; benim de ihtiyacım olan tek şey sağlam cephane.';
    }
    if (targetId === 'clara') {
      return 'Bu kadını hafife alan adam ölür. Deadwood hikâyesini duydum; gözünü kırpmadan tetik çekiyor, benim için iyi bir izci ortağı.';
    }
  }

  return 'Kamp ateşinin etrafında birbirimizi tartmaya devam ediyoruz.';
}

export function computeGangThoughts(
  assignments: Record<MemberId, RoleAssignment>,
  scenes: StoryScene[],
  choicesByScene: Record<string, string>,
  customResponsesByScene: Record<string, CustomChoiceResponse>
): MemberThoughtsProfile[] {
  const { pairs } = computeCampRelations(
    assignments,
    scenes,
    choicesByScene,
    customResponsesByScene
  );

  const episodeContext = extractEpisodeContext(scenes, choicesByScene, customResponsesByScene);
  const era1885Reached = Boolean(episodeContext.era1885Reached);

  let micahChoicesCount = 0;

  for (const scene of scenes) {
    const pickedId = choicesByScene[scene.id];
    const choice = scene.choices.find((c) => c.id === pickedId);
    if (!choice) continue;
    if (choice.pathLabel === "Micah'ın Yolu") micahChoicesCount += 1;
  }

  function findPair(a: MemberId, b: MemberId): RelationPair {
    return (
      pairs.find(
        (p) => (p.fromId === a && p.toId === b) || (p.fromId === b && p.toId === a)
      ) ?? pairs[0]
    );
  }

  const orderedIds: MemberId[] = era1885Reached
    ? ['arthur', 'dutch', 'micah', 'caleb', 'clara', 'silas']
    : ['arthur', 'dutch', 'hosea', 'micah'];

  return orderedIds.map((speakerId) => {
    const member = getMemberById(speakerId);
    const otherIds = orderedIds.filter((id) => id !== speakerId);

    const thoughts: MemberThought[] = otherIds.map((targetId) => {
      const pair = findPair(speakerId, targetId);
      const targetMember = getMemberById(targetId);
      const targetRoleId = assignments[targetId]?.roleId ?? targetMember.defaultRoleId;

      let roleNote: string | undefined;
      if (targetMember.cautionRoleIds.includes(targetRoleId)) {
        roleNote = `${targetMember.name.split(' ')[0]} şu an riskli bir rolde olduğu için (${targetId === 'micah' ? 'lider/diplomatlık' : 'uygunsuz görev'}) kamp içi gerginlik artıyor.`;
      } else if (targetMember.recommendedRoleIds.includes(targetRoleId) && pair.score >= 80) {
        roleNote = `Kamptaki görevi karakteriyle tam uyuştuğu için aradaki güveni güçlendiriyor.`;
      }

      const feudWarning = pair.score < 10;

      return {
        speakerId,
        targetId,
        targetIsPlayer: targetId === 'arthur',
        score: pair.score,
        statusLabel: pair.statusLabel,
        thought: getDirectedThoughtText(
          speakerId,
          targetId,
          pair.score,
          episodeContext,
          micahChoicesCount
        ),
        feudWarning,
        roleNote,
      };
    });

    return {
      member,
      roleId: assignments[speakerId]?.roleId ?? member.defaultRoleId,
      thoughts,
      episodeContext,
    };
  });
}
