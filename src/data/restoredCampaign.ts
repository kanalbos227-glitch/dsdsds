import {
  CustomChoiceResponse,
  JournalEntry,
  MemberId,
  RoleAssignment,
  StoryScene,
} from '../types/story';

export const RESTORED_ASSIGNMENTS: Record<MemberId, RoleAssignment> = {
  arthur: {
    roleId: 'enforcer',
    customNote: 'Kamp çevresinin emniyeti, gece nöbeti ve Blackwater yolunun sessiz takibi.',
  },
  dutch: {
    roleId: 'leader',
    customNote: 'Çete içi disiplini sağlamak, büyük planın çerçevesini çizmek ve morali yüksek tutmak.',
  },
  hosea: {
    roleId: 'strategist',
    customNote: 'Defter tutmak, kasaba dedikodularını toplamak ve çıkış rotalarını hesaplamak.',
  },
  micah: {
    roleId: 'scout',
    customNote: 'Silah bakımı, dış çevre devriyesi ve sadece acil durumda devreye girecek ateş desteği.',
  },
  caleb: {
    roleId: 'quartermaster',
    customNote: 'Ortak kasa muhasebesi, ağır vagon kilitleri, mühimmat stoku ve demiryolu yük saatleri.',
  },
  clara: {
    roleId: 'diplomat',
    customNote: 'Kasaba salonlarından telgraf ve sevkiyat istihbaratı toplama, sivil sızma ve tüfek desteği.',
  },
  silas: {
    roleId: 'scout',
    customNote: 'Kanyon iz sürme, peşimizdeki ödül avcılarını yanıltma ve uzak keşif hattı.',
  },
};

export const RESTORED_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'journal-prologue',
    dateLabel: '14 Ekim 1882',
    title: 'Sırttaki İlk Kamp',
    body: 'Blackwater’ın ışıkları aşağıda nehir kıvrımının ötesinde parlıyor. Dutch acele etmememizi söyledi; şimdilik dinlenme aşamasındayız. Ateşin başında dört kişiyiz: Dutch, Hosea, yeni gelen Micah ve ben. On dokuz yaşımda ilk kez koca bir planın kıyısında duruyorum.',
    source: 'scene',
    sceneId: 'scene-dutch-fire',
  },
  {
    id: 'journal-scene-1',
    dateLabel: '1882 · Bölüm 1',
    title: 'Közlerin Başında: Dutch’ın Hayali (Hosea\'nın Yolu)',
    body: 'Hosea’nın öğrettiği gibi temkinli konuştum; Dutch’a önce herkesin kamptaki rolünü netleştirmemizi önerdim. Beklediğimden daha sakin dinledi.',
    source: 'scene',
    sceneId: 'scene-dutch-fire',
  },
  {
    id: 'journal-scene-2',
    dateLabel: '1882 · Bölüm 2',
    title: 'Hosea’nın Defteri ve Uyarıları (Hosea\'nın Yolu)',
    body: 'Hosea ile tam mutabık kaldık: dinlenme aşamasını uzatıp Blackwater’ın arka dere yataklarını haritada işaretledik.',
    source: 'scene',
    sceneId: 'scene-hosea-ledger',
  },
  {
    id: 'journal-scene-3',
    dateLabel: '1882 · Bölüm 3',
    title: 'Gölgedeki Yabancı: Micah’ın Teklifi (Dutch\'ın Yolu)',
    body: 'Micah’ın teklifini kesip atmadım, Dutch’ın önüne getirmesini söyledim. Birlik korundu ama acelecilik tohumu çoktan atıldı.',
    source: 'scene',
    sceneId: 'scene-micah-rumor',
  },
  {
    id: 'journal-scene-4',
    dateLabel: '1882 · Bölüm 4',
    title: 'Akşam Keşfi: Blackwater Işıkları (Hosea\'nın Yolu)',
    body: 'Hosea’nın yolunu seçtik: silah çekmeden, sessiz ve dikkatli bir ön keşif yapana kadar kampta beklemeye devam edeceğiz.',
    source: 'scene',
    sceneId: 'scene-blackwater-lights',
  },
  {
    id: 'journal-scene-5',
    dateLabel: '1882 · Bölüm 5',
    title: 'Sisli Şafak: İskele Yolu ve İki Yabancı (Dutch\'ın Yolu)',
    body: 'Yoldaki yabancılarla laf alışverişi yaptık; iskeledeki yük vagonunu öğrendik ama yüzlerimizi de gösterdik.',
    source: 'scene',
    sceneId: 'scene-5-dock-strangers',
  },
  {
    id: 'journal-scene-6',
    dateLabel: '1882 · Bölüm 6',
    title: 'İskeledeki Yük Vagonu ve Yükselen Sesler (Kendi Seçimin)',
    body: 'Arthur: “Hosea haklı olabilir Dutch. Micahla araştırmamıza izin ver.” — Hosea (38): İyi fikir evlat ama Micah\'ın o sabırsız eli tabancaya gitmeden önce gözün üzerinde olsun. Sadece bakın, dinleyin ve o vagonun etrafında kaç kişi dolaşıyor, atlar nereye bağlanmış, bunları aklınıza yazın. Hosea\'nın uyarısını dinleyip Micah\'la birlikte iskeledeki yük vagonunu sessizce gözlemlemek için Dutch\'tan izin aldım.',
    source: 'custom',
    sceneId: 'scene-6-cargo-wagon',
  },
  {
    id: 'journal-scene-7',
    dateLabel: '1882 · Bölüm 7',
    title: 'İskele Gölgesinde İki Yabancı (Micah\'ın Yolu)',
    body: 'Micah’ın yolunu seçip beklemek yerine hızlı ve sert bir hamleden yana tavır aldım.',
    source: 'scene',
    sceneId: 'scene-7-dock-shadows',
  },
  {
    id: 'journal-scene-8',
    dateLabel: '1882 · Bölüm 8',
    title: 'Sırttaki Ateş ve İki Tabanca (Micah\'ın Yolu)',
    body: 'Micah\'ın yanında durup gece baskını önerdim; çete içindeki gerilim ve risk bir anda tavan yaptı.',
    source: 'scene',
    sceneId: 'scene-8-two-guns-ridge',
  },
  {
    id: 'journal-scene-9',
    dateLabel: '1882 · Bölüm 9',
    title: 'Sırtta Gece Yarısı ve Çatlak (Kendi Seçimin)',
    body: 'Arthur: “Bunu başarabiliriz dutch! YARDIRALIM SENİN EMRİN İLE!” — Dutch (27): İşte benim oğlum! O ruhu kaybetmediğimiz sürece önümüzde hiçbir duvar duramaz. Hazırlanın beyler, bu gece Blackwater\'ın kalbine iniyoruz. Dutch\'ın gazıyla iskeleye gece baskını yapmaya karar verdik; Hosea temkinli olsa da zar atıldı.',
    source: 'custom',
    sceneId: 'scene-9-midnight-breach',
  },
  {
    id: 'journal-scene-10',
    dateLabel: '1882 · Bölüm 10',
    title: 'İskele Üstündeki Fırtına (Kendi Seçimin)',
    body: 'Arthur: “Micah gel benle! biz önden gidip devriyeyi haklarız.” — Micah (22): Sonunda kulağıma mantıklı bir şey söylendi Morgan! Hadi göster o devriyelere buraların yabancısı kimmis. Micah\'la birlikte öne atılıp iskele yolundaki devriyeleri sessizce haklamak için yola koyulduk.',
    source: 'custom',
    sceneId: 'scene-10-dock-storm',
  },
  {
    id: 'journal-scene-11',
    dateLabel: '1882 · Bölüm 11',
    title: 'Sisin İçindeki Bıçak Sırtı (Kendi Seçimin)',
    body: 'Arthur: “Yada.. Siktir et! Delik deşik edelim (Güler)” — Micah (22): İşte bu, Morgan! Sonunda o donuk kafanın arkasındaki aslan uyandı! Sık kurşunu, baksınlar bakalım kime çatmışlar! Sessizliği siktir edip tetikleri çektik, Blackwater limanı bir anda kurşun sesleriyle yankılandı.',
    source: 'custom',
    sceneId: 'scene-11-knife-edge-fog',
  },
  {
    id: 'journal-scene-12',
    dateLabel: '1882 · Bölüm 12',
    title: 'Barut Kokulu Şafak (Micah\'ın Yolu)',
    body: 'Micah\'la birlikte kasabaya ikinci bir baskın için yola çıktık.',
    source: 'scene',
    sceneId: 'scene-12-powder-dawn',
  },
  {
    id: 'journal-scene-13',
    dateLabel: '1882 · Bölüm 13',
    title: 'Ateşin Başındaki Hesaplaşma (Dutch\'ın Yolu)',
    body: 'Dutch rüzgarı arkasına aldı, büyük soygun için hazırlıkları hızlandırdık.',
    source: 'scene',
    sceneId: 'scene-13-fire-reckoning',
  },
  {
    id: 'journal-scene-14',
    dateLabel: '1882 · Bölüm 14',
    title: 'Fırtına Öncesi Sessizlik (Micah\'ın Yolu)',
    body: 'Micah ile gece yarısı sınırda keşif yapıp düşmanı yokladık.',
    source: 'scene',
    sceneId: 'scene-14-pre-storm-calm',
  },
  {
    id: 'journal-scene-15',
    dateLabel: '1882 · Bölüm 15',
    title: 'Sakin Suların Altındaki Akıntı (Micah\'ın Yolu)',
    body: 'Micah ile gece karanlığında kasaba sokaklarını yokladık.',
    source: 'scene',
    sceneId: 'scene-15-deep-currents',
  },
  {
    id: 'journal-scene-16',
    dateLabel: '1882 · Bölüm 16',
    title: 'Sınırda Bekleyiş (Micah\'ın Yolu)',
    body: 'Micah ile kasabada biraz huzur kaçırıp ortalığı yokladık.',
    source: 'scene',
    sceneId: 'scene-16-border-vigil',
  },
  {
    id: 'journal-scene-17',
    dateLabel: '1882 · Bölüm 17',
    title: 'Barutun Üstündeki Fısıltılar (Micah\'ın Yolu)',
    body: 'Micah\'la bankanın arka kapısını bizzat gidip yokladık.',
    source: 'scene',
    sceneId: 'scene-17-powder-whispers',
  },
  {
    id: 'journal-scene-18',
    dateLabel: '1882 · Bölüm 18',
    title: 'Barut Fıçısının Ateşi (Micah\'ın Yolu)',
    body: 'Micah ile birlikte ön hattı tutarak düşmanın üzerine mermi yağdırdık.',
    source: 'scene',
    sceneId: 'scene-18-powder-keg',
  },
  {
    id: 'journal-scene-19',
    dateLabel: '1882 · Bölüm 19',
    title: 'Kanlı Çıkmaz Sokak (Micah\'ın Yolu)',
    body: 'Micah ile barikatı dinamitleyip önümüzdeki yolu kanla açtık.',
    source: 'scene',
    sceneId: 'scene-19-bloody-culdesac',
  },
  {
    id: 'journal-scene-20',
    dateLabel: '1882 · Bölüm 20',
    title: 'Sessiz Bekleyiş ve Kanlı Fırtına (Micah\'ın Yolu)',
    body: 'Micah ile ortalığı dinamitlerle ateşe verip düşmanı ezerek geçtik.',
    source: 'scene',
    sceneId: 'scene-20-quiet-bloody-storm',
  },
  {
    id: 'journal-scene-21',
    dateLabel: '1882 · Bölüm 21',
    title: 'Ateşin Külünde Sessizlik (Micah\'ın Yolu)',
    body: 'Micah ile pusu kurup izci birliğini hakladık.',
    source: 'scene',
    sceneId: 'scene-21-ash-silence',
  },
  {
    id: 'journal-scene-22',
    dateLabel: '1882 · Bölüm 22',
    title: 'Kanlı Şafak ve Barut Kokulu Tepeler (Micah\'ın Yolu)',
    body: 'Micah ile birlikte ön hattı dinamitlerle patlatıp kanlı bir yol açtık.',
    source: 'scene',
    sceneId: 'scene-22-bloody-dawn-hills',
  },
  {
    id: 'journal-scene-23',
    dateLabel: '1882 · Bölüm 23',
    title: 'Duman ve Barut Arasında (Micah\'ın Yolu)',
    body: 'Micah ile birlikte ön hattı dinamit ve mermi yağmuruna tutarak yolu temizledik.',
    source: 'scene',
    sceneId: 'scene-23-smoke-powder',
  },
  {
    id: 'journal-scene-24',
    dateLabel: '1882 · Bölüm 24',
    title: 'Şimdilik Dinlen ve İzle (Micah\'ın Yolu)',
    body: 'Micah ile kampta nişan çalışıp silahlarımızı ve reflekslerimizi tazeledik.',
    source: 'scene',
    sceneId: 'scene-24-rest-watch',
  },
  {
    id: 'journal-special-thought',
    dateLabel: '26 Aralık · 1882 Notu',
    title: 'Hosea\'ya ve Micah\'a Olan Düşüncem',
    body: 'Micah ile aramız çok iyi hale geldi. Başta gözüm onu kesmemişti ama yanlış düşünmüşüm. Hosea ise artık bana gereksiz gelmeye başladı.',
    source: 'custom',
  },
  {
    id: 'journal-scene-25',
    dateLabel: '1882 · Bölüm 25',
    title: 'Posta Arabası ve Köprüde Kıyamet (Micah\'ın Yolu)',
    body: 'Micah ile köprüyü darma dağin ettik, kurşun yağmuru altında harika bir çatışmaydı.',
    source: 'scene',
    sceneId: 'scene-25-bridge-cataclysm',
  },
  {
    id: 'journal-scene-26',
    dateLabel: '7 Ekim 1882 · 26. Gün',
    title: 'Bölüm 26: Kurşunlar Arasında Omuz Omuza (Dutch\'ın Yolu)',
    body: 'Dutch yine kazandı, büyük risk büyük ödül getirir.',
    source: 'scene',
    sceneId: 'scene-26-shoulder-to-shoulder',
  },
  {
    id: 'journal-scene-27',
    dateLabel: '22 Ekim 1882 · 9. Gün',
    title: 'Bölüm 27: Altının Ağırlığı (Micah\'ın Yolu)',
    body: 'Kampta altın çuvalları ve erzak yüzünden Hosea ile gırtlak gırtlağa geldik; yumrukların konuştuğu o geceden sonra eski saygının kırıntısı bile kalmadı.',
    source: 'scene',
    sceneId: 'scene-27-weight-of-gold',
  },
];

export const RESTORED_CUSTOM_CHOICES: Record<string, string> = {
  'scene-6-cargo-wagon': 'Hosea haklı olabilir Dutch. Micahla araştırmamıza izin ver.',
  'scene-9-midnight-breach': 'Bunu başarabiliriz dutch! YARDIRALIM SENİN EMRİN İLE!',
  'scene-10-dock-storm': 'Micah gel benle! biz önden gidip devriyeyi haklarız.',
  'scene-11-knife-edge-fog': 'Yada.. Siktir et! Delik deşik edelim (Güler)',
};

export const RESTORED_CUSTOM_RESPONSES: Record<string, CustomChoiceResponse> = {
  'scene-6-cargo-wagon': {
    speaker: 'Hosea (38)',
    replyLine:
      '“İyi fikir evlat ama Micah\'ın o sabırsız eli tabancaya gitmeden önce gözün üzerinde olsun. Sadece bakın, dinleyin ve o vagonun etrafında kaç kişi dolaşıyor, atlar nereye bağlanmış, bunları aklınıza yazın.”',
    outcomeProse:
      'Hosea’nın uyarısını dinleyip Micah’la birlikte iskeledeki yük vagonunu sessizce gözlemlemek için Dutch’tan izin aldım.',
    journalLine:
      'Hosea\'nın uyarısını dinleyip Micah\'la birlikte iskeledeki yük vagonunu sessizce gözlemlemek için Dutch\'tan izin aldım.',
    moraleDelta: 6,
    stealthDelta: 8,
    readinessDelta: 7,
  },
  'scene-9-midnight-breach': {
    speaker: 'Dutch (27)',
    replyLine:
      '“İşte benim oğlum! O ruhu kaybetmediğimiz sürece önümüzde hiçbir duvar duramaz. Hazırlanın beyler, bu gece Blackwater\'ın kalbine iniyoruz.”',
    outcomeProse:
      'Dutch’ın gazıyla iskeleye gece baskını yapmaya karar verdik; Hosea temkinli olsa da zar atıldı.',
    journalLine:
      'Dutch\'ın gazıyla iskeleye gece baskını yapmaya karar verdik; Hosea temkinli olsa da zar atıldı.',
    moraleDelta: 12,
    stealthDelta: -4,
    readinessDelta: 9,
  },
  'scene-10-dock-storm': {
    speaker: 'Micah (22)',
    replyLine:
      '“Sonunda kulağıma mantıklı bir şey söylendi Morgan! Hadi göster o devriyelere buraların yabancısı kimmiş.”',
    outcomeProse:
      'Micah’la birlikte öne atılıp iskele yolundaki devriyeleri sessizce haklamak için yola koyulduk.',
    journalLine:
      'Micah\'la birlikte öne atılıp iskele yolundaki devriyeleri sessizce haklamak için yola koyulduk.',
    moraleDelta: 8,
    stealthDelta: 3,
    readinessDelta: 10,
  },
  'scene-11-knife-edge-fog': {
    speaker: 'Micah (22)',
    replyLine:
      '“İşte bu, Morgan! Sonunda o donuk kafanın arkasındaki aslan uyandı! Sık kurşunu, baksınlar bakalım kime çatmışlar!”',
    outcomeProse:
      'Sessizliği siktir edip tetikleri çektik, Blackwater limanı bir anda kurşun sesleriyle yankılandı.',
    journalLine:
      'Sessizliği siktir edip tetikleri çektik, Blackwater limanı bir anda kurşun sesleriyle yankılandı.',
    moraleDelta: 10,
    stealthDelta: -12,
    readinessDelta: 14,
  },
};

export const RESTORED_CHOICES_BY_SCENE: Record<string, string> = {
  'scene-dutch-fire': 'dutch-hosea',
  'scene-hosea-ledger': 'hosea-hosea',
  'scene-micah-rumor': 'micah-dutch',
  'scene-blackwater-lights': 'bw-hosea',
  'scene-5-dock-strangers': 'sc5-dutch',
  'scene-6-cargo-wagon': '__custom__',
  'scene-7-dock-shadows': 'sc7-micah',
  'scene-8-two-guns-ridge': 'sc8-micah',
  'scene-9-midnight-breach': '__custom__',
  'scene-10-dock-storm': '__custom__',
  'scene-11-knife-edge-fog': '__custom__',
  'scene-12-powder-dawn': 'sc12-micah',
  'scene-13-fire-reckoning': 'sc13-dutch',
  'scene-14-pre-storm-calm': 'sc14-micah',
  'scene-15-deep-currents': 'sc15-micah',
  'scene-16-border-vigil': 'sc16-micah',
  'scene-17-powder-whispers': 'sc17-micah',
  'scene-18-powder-keg': 'sc18-micah',
  'scene-19-bloody-culdesac': 'sc19-micah',
  'scene-20-quiet-bloody-storm': 'sc20-micah',
  'scene-21-ash-silence': 'sc21-micah',
  'scene-22-bloody-dawn-hills': 'sc22-micah',
  'scene-23-smoke-powder': 'sc23-micah',
  'scene-24-rest-watch': 'sc24-micah',
  'scene-25-bridge-cataclysm': 'sc25-micah',
  'scene-26-shoulder-to-shoulder': 'sc26-dutch',
  'scene-27-weight-of-gold': 'sc27-micah',
};

function createScene(
  id: string,
  chapterNumber: string,
  dateLabel: string,
  title: string,
  featuredMemberId: MemberId,
  timeOfDay: string,
  location: string,
  pacing: 'brief' | 'balanced' | 'tense' | 'action',
  openingParagraphs: string[],
  dialogue: { speaker: string; line: string }[],
  promptQuestion: string,
  choices: StoryScene['choices'],
  storyBeats?: StoryScene['storyBeats']
): StoryScene {
  return {
    id,
    chapterNumber,
    dateLabel,
    title,
    featuredMemberId,
    timeOfDay,
    location,
    pacing,
    openingParagraphs,
    dialogue,
    promptQuestion,
    choices,
    ...(storyBeats ? { storyBeats } : {}),
  };
}

export const RESTORED_GENERATED_SCENES: StoryScene[] = [
  createScene(
    'scene-5-dock-strangers',
    'Bölüm 5',
    '16 Ekim 1882 · 3. Gün',
    'Sisli Şafak: İskele Yolu ve İki Yabancı',
    'dutch',
    'Şafak',
    'Blackwater Aşağı İskele Yolu',
    'balanced',
    [
      'Sabahın erken sisi henüz nehrin üstünden kalkmamıştı. Blackwater’ın kereste kokan iskele yolunda Dutch ve ben, atlarımızı yavaş adımlarla sürerken yol kenarındaki barakaların gölgesinde iki yabancıyla karşılaştık.',
      'Yabancılar sıradan hamallar gibi görünmüyordu; kemerlerindeki deri kılıflar ve gözlerini kısarak bizi süzüşleri Dutch’ın ilgisini çekti. Dutch geri adım atmak yerine atını tam önlerine kırdı.',
    ],
    [
      { speaker: 'Dutch (27)', line: '“Güzel bir sabah beyler. İskeledeki o büyük yük vagonunun kime ait olduğunu biliyor musunuz?”' },
      { speaker: 'Yabancı Hamal', line: '“Devlet demiryolları ve maden şirketi adına geliyor süvari kılıklı dostum. Fazla yaklaşmamanızı tavsiye ederiz.”' },
      { speaker: 'Arthur (19)', line: '“Dutch, dikkat çekiyoruz. Bu adamlar gözlerini üstümüzden ayırmıyor.”' },
    ],
    'Arthur olarak bu ilk karşılaşmada nasıl bir tavır alırsın?',
    [
      {
        id: 'sc5-dutch',
        pathLabel: "Dutch'ın Yolu",
        label: '“Dutch haklı; lafı dolandırmadan vagondaki yükün ne zaman kalkacağını öğrenelim.”',
        sublabel: 'Açık ve cüretkar · Moral +9, Gizlilik -4',
        outcomeProse: 'Yoldaki yabancılarla laf alışverişi yaptık; iskeledeki yük vagonunu öğrendik ama yüzlerimizi de gösterdik.',
        journalLine: 'Yoldaki yabancılarla laf alışverişi yaptık; iskeledeki yük vagonunu öğrendik ama yüzlerimizi de gösterdik.',
        moraleDelta: 9,
        stealthDelta: -4,
        readinessDelta: 8,
        trustTarget: 'dutch',
        trustDelta: 2,
      },
      {
        id: 'sc5-hosea',
        pathLabel: "Hosea'nın Yolu",
        label: '“Hiç bulaşmadan atları çevirip arka patikadan kampa dönelim.”',
        sublabel: 'Temkinli geri çekilme · Gizlilik +8, Moral -2',
        outcomeProse: 'Sessizce atlarımızı geri çevirdik; adamlar arkamızdan kuşkuyla baktı.',
        journalLine: 'Hosea’nın uyarısını hatırlayıp temas kurmadan uzaklaştık.',
        moraleDelta: -2,
        stealthDelta: 8,
        readinessDelta: 3,
        trustTarget: 'hosea',
        trustDelta: 1,
      },
      {
        id: 'sc5-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Bu iki herifi köşeye çekip silah zoruyla bildiklerini öttürelim.”',
        sublabel: 'Sert sorgu · Hazırlık +10, Gizlilik -8',
        outcomeProse: 'Micah elini kabzaya götürdü ancak şimdilik ortamı büsbütün ateşe vermedik.',
        journalLine: 'Micah adamları hemen orada köşeye sıkıştırmak istedi.',
        moraleDelta: 2,
        stealthDelta: -8,
        readinessDelta: 10,
        trustTarget: 'micah',
        trustDelta: 2,
      },
    ]
  ),

  createScene(
    'scene-6-cargo-wagon',
    'Bölüm 6',
    '17 Ekim 1882 · 4. Gün',
    'İskeledeki Yük Vagonu ve Yükselen Sesler',
    'hosea',
    'Öğleden Sonra',
    'Kamptaki Ağaç Altı Masası',
    'tense',
    [
      'Dutch iskeledeki altın ve maden vagonu lafını duyunca yerinde duramaz oldu. Masanın üstüne serdiği eski Blackwater krokisinin üzerine bir şişe viski koyup parmağını rıhtıma vurdu.',
      'Hosea ise başını iki yana sallıyordu: “Orası asker kaynıyor Dutch! İki tüfek patlarsa şehirden çıkamayız.” Micah bir köşede bıçağını tahtaya saplarken benim ne diyeceğimi bekliyorlardı.',
    ],
    [
      { speaker: 'Dutch (27)', line: '“Arthur, oğlum, bu vagon bizim kaderimiz olabilir! Korkarak yaşayan adam hiçbir zaman hür olamaz.”' },
      { speaker: 'Hosea (38)', line: '“Arthur, aklını başına topla. O iskeleye Micah’la inerseniz kan dökülmeden dönmezsiniz.”' },
    ],
    'Arthur olarak masadaki bu tartışmayı nasıl çözersin?',
    [
      {
        id: 'sc6-custom',
        pathLabel: 'Kendi İçgüdün',
        label: '“Hosea haklı olabilir Dutch. Micahla araştırmamıza izin ver.”',
        sublabel: 'Dengeli keşif kararı · Hazırlık +7, Gizlilik +8',
        outcomeProse: 'Hosea’nın uyarısını dinleyip Micah’la birlikte iskeledeki yük vagonunu sessizce gözlemlemek için Dutch’tan izin aldım.',
        journalLine: 'Hosea\'nın uyarısını dinleyip Micah\'la birlikte iskeledeki yük vagonunu sessizce gözlemlemek için Dutch\'tan izin aldım.',
        moraleDelta: 6,
        stealthDelta: 8,
        readinessDelta: 7,
      },
      {
        id: 'sc6-dutch',
        pathLabel: "Dutch'ın Yolu",
        label: '“Dutch’ın planına uyalım; bu akşam gidip doğrudan vagonu yoklayalım.”',
        sublabel: 'Hızlı hamle · Moral +10, Gizlilik -5',
        outcomeProse: 'Dutch gülümsedi ve haritayı katladı. “Gereken cesaret buydu!”',
        journalLine: 'Dutch’ın vagonu zorlama fikrine onay verdim.',
        moraleDelta: 10,
        stealthDelta: -5,
        readinessDelta: 8,
      },
      {
        id: 'sc6-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Geceyi beklemeye lüzum yok, hemen Micah’la gidip işi bitirelim.”',
        sublabel: 'Saldırgan baskın · Hazırlık +11, Gizlilik -10',
        outcomeProse: 'Micah keyifle sırıttı; kampa ağır bir gerilim çöktü.',
        journalLine: 'Micah’la doğrudan saldırı fikrini masaya sürdüm.',
        moraleDelta: 3,
        stealthDelta: -10,
        readinessDelta: 11,
      },
    ]
  ),

  createScene(
    'scene-7-dock-shadows',
    'Bölüm 7',
    '18 Ekim 1882 · 5. Gün',
    'Bölüm 7: İskele Gölgesinde İki Yabancı',
    'micah',
    'Gece Yarısı',
    'Blackwater Tuz Deposu Arkası',
    'action',
    [
      'Tuz kokusu ve nemli tahta kokusu birbirine karışıyordu. Micah ile vagonun elli adım gerisinde, kömür yığınlarının ardına çökmüştük. İki muhafız fenerleriyle devriye geziyordu.',
      'Micah ceketinin altından iki altıpatlarını birden gevşetti. Gözlerinde soğuk, hesapçı bir yırtıcılık vardı.',
    ],
    [
      { speaker: 'Micah (22)', line: '“Morgan... Bu beklemek karılara göre. İki mermi, iki ceset, sonra vagonun kilidi bizim. Ne diyorsun?”' },
      { speaker: 'Arthur (19)', line: '“Sessiz ol Micah. Şerif binası iki sokak ötede.”' },
    ],
    'Micah’ın bu sabırsızlığı karşısında ne yaparsın?',
    [
      {
        id: 'sc7-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Beklemek zaman kaybettirir; hızlı ve sert davranalım.”',
        sublabel: 'Sert hamle · Hazırlık +11, Gizlilik -6',
        outcomeProse: 'Micah’ın yolunu seçip beklemek yerine hızlı ve sert bir hamleden yana tavır aldım.',
        journalLine: 'Micah’ın yolunu seçip beklemek yerine hızlı ve sert bir hamleden yana tavır aldım.',
        moraleDelta: 4,
        stealthDelta: -6,
        readinessDelta: 11,
        trustTarget: 'micah',
        trustDelta: 2,
      },
      {
        id: 'sc7-hosea',
        pathLabel: "Hosea'nın Yolu",
        label: '“Silahı kılıfına sok Micah, sadece bekleyip nöbet değişim saatini yazıyoruz.”',
        sublabel: 'Sabırlı gözlem · Gizlilik +9, Hazırlık +5',
        outcomeProse: 'Micah homurdandı ama silahını çektiği yere geri bıraktı.',
        journalLine: 'Hosea’nın öğüdünü dinleyip Micah’ı dizginledim.',
        moraleDelta: 1,
        stealthDelta: 9,
        readinessDelta: 5,
      },
    ]
  ),

  createScene(
    'scene-8-two-guns-ridge',
    'Bölüm 8',
    '19 Ekim 1882 · 6. Gün',
    'Bölüm 8: Sırttaki Ateş ve İki Tabanca',
    'micah',
    'Gece',
    'Kampın Dış Karakol Tepesi',
    'action',
    [
      'Kampta ateşin uzağında, tepenin rüzgar alan yamacında Micah mermilerini tek tek bezle siliyordu. Yanına oturduğumda bana bir şişe kaçak viski uzattı.',
      '“Dutch fazla felsefe yapıyor, Hosea ise mezarını bekleyen bir ihtiyar gibi,” dedi. “Ama sen... Sen kurşunun ağırlığını biliyorsun Morgan.”',
    ],
    [
      { speaker: 'Micah (22)', line: '“Bu kasabayı titretmek istiyorsak, korkak gibi sürünmeyeceğiz. Gece baskını yapalım; sesimiz dağlardan yankılansın!”' },
    ],
    'Arthur olarak Micah’ın gece baskını fikrine nasıl yaklaşırsın?',
    [
      {
        id: 'sc8-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Haklısın Micah; gece baskını yapıp gücümüzü gösterelim.”',
        sublabel: 'Baskın hazırlığı · Hazırlık +12, Gizlilik -8',
        outcomeProse: 'Micah\'ın yanında durup gece baskını önerdim; çete içindeki gerilim ve risk bir anda tavan yaptı.',
        journalLine: 'Micah\'ın yanında durup gece baskını önerdim; çete içindeki gerilim ve risk bir anda tavan yaptı.',
        moraleDelta: 7,
        stealthDelta: -8,
        readinessDelta: 12,
        trustTarget: 'micah',
        trustDelta: 3,
      },
    ]
  ),

  createScene(
    'scene-9-midnight-breach',
    'Bölüm 9',
    '20 Ekim 1882 · 7. Gün',
    'Bölüm 9: Sırtta Gece Yarısı ve Çatlak',
    'dutch',
    'Gece Yarısı',
    'Kamp Ateşi Çevresi',
    'action',
    [
      'Kamp ateşi kızıl bir köz yığınına dönmüştü. Dutch atının eyerini düzeltirken Micah ile yanına vardık. Hosea çadırının önünden endişeyle bize bakıyordu.',
      'Dutch gözlerini bana dikti: “Arthur... Bu gece Blackwater sınırını yarıp geçelim mi? Senin sözün benim için kanundur.”',
    ],
    [
      { speaker: 'Dutch (27)', line: '“Bize bir kıvılcım lazım evlat. Hazır mısın?”' },
    ],
    'Arthur olarak Dutch’a son sözün ne olur?',
    [
      {
        id: 'sc9-custom',
        pathLabel: 'Kendi İçgüdün',
        label: '“Bunu başarabiliriz dutch! YARDIRALIM SENİN EMRİN İLE!”',
        sublabel: 'Yüksek inanç ve coşku · Moral +12, Hazırlık +9',
        outcomeProse: 'Dutch\'ın gazıyla iskeleye gece baskını yapmaya karar verdik; Hosea temkinli olsa da zar atıldı.',
        journalLine: 'Dutch\'ın gazıyla iskeleye gece baskını yapmaya karar verdik; Hosea temkinli olsa da zar atıldı.',
        moraleDelta: 12,
        stealthDelta: -4,
        readinessDelta: 9,
      },
    ]
  ),

  createScene(
    'scene-10-dock-storm',
    'Bölüm 10',
    '21 Ekim 1882 · 8. Gün',
    'Bölüm 10: İskele Üstündeki Fırtına',
    'micah',
    'Fırtına Öncesi Gece',
    'Blackwater Giriş Çitleri',
    'action',
    [
      'Gök gürültüsü uzaktan duyuluyor, nehir kıyısındaki sazlıklar şiddetli rüzgarla yatıyordu. Kasaba girişindeki ahşap barikatın arkasında nöbet tutan iki şerif yardımcısı fenerlerini yakmıştı.',
      'Micah arkamda çömelmiş, tırnaklarını kemerine geçirmişti. Önümüzde sadece otuz metre açık arazi vardı.',
    ],
    [
      { speaker: 'Arthur (19)', line: '“Micah gel benle! biz önden gidip devriyeyi haklarız.”' },
      { speaker: 'Micah (22)', line: '“Sonunda kulağıma mantıklı bir şey söylendi Morgan! Hadi göster o devriyelere buraların yabancısı kimmiş!”' },
    ],
    'Devriyelerin üzerine nasıl ilerlersiniz?',
    [
      {
        id: 'sc10-custom',
        pathLabel: 'Kendi İçgüdün',
        label: '“Micah gel benle! biz önden gidip devriyeyi haklarız.”',
        sublabel: 'Öncü saldırı · Hazırlık +10, Gizlilik +3',
        outcomeProse: 'Micah\'la birlikte öne atılıp iskele yolundaki devriyeleri sessizce haklamak için yola koyulduk.',
        journalLine: 'Micah\'la birlikte öne atılıp iskele yolundaki devriyeleri sessizce haklamak için yola koyulduk.',
        moraleDelta: 8,
        stealthDelta: 3,
        readinessDelta: 10,
      },
    ]
  ),

  createScene(
    'scene-11-knife-edge-fog',
    'Bölüm 11',
    '21 Ekim 1882 · Gece Yarısı',
    'Bölüm 11: Sisin İçindeki Bıçak Sırtı',
    'micah',
    'Gece Yarısı',
    'Blackwater Rıhtım Barikatı',
    'action',
    [
      'Sis kasabanın içine doğru bir kefen gibi çökmüştü. Barikatın arkasındaki nöbetçilerden biri kibrit çakarken Micah kulağıma fısıldadı: “Sessizce mi bıçaklayalım yoksa kurşun mu dökelim Morgan?”',
      'O an içimdeki bütün o ihtiyat, Hosea’nın bitmek bilmeyen temkinli nutukları uçup gitti. Micah’ın yüzündeki vahşi gülümseme bana da bulaştı.',
    ],
    [
      { speaker: 'Arthur (19)', line: '“Yada.. Siktir et! Delik deşik edelim (Güler)”' },
      { speaker: 'Micah (22)', line: '“İşte bu, Morgan! Sonunda o donuk kafanın arkasındaki aslan uyandı! Sık kurşunu, baksınlar bakalım kime çatmışlar!”' },
    ],
    'Namluların ucunu devriyelere doğrulttuğunda kararın ne olur?',
    [
      {
        id: 'sc11-custom',
        pathLabel: 'Kendi İçgüdün',
        label: '“Yada.. Siktir et! Delik deşik edelim (Güler)”',
        sublabel: 'Vahşi çatışma patlaması · Hazırlık +14, Gizlilik -12',
        outcomeProse: 'Sessizliği siktir edip tetikleri çektik, Blackwater limanı bir anda kurşun sesleriyle yankılandı.',
        journalLine: 'Sessizliği siktir edip tetikleri çektik, Blackwater limanı bir anda kurşun sesleriyle yankılandı.',
        moraleDelta: 10,
        stealthDelta: -12,
        readinessDelta: 14,
      },
    ]
  ),

  createScene(
    'scene-12-powder-dawn',
    'Bölüm 12',
    '22 Ekim 1882 · 9. Gün',
    'Bölüm 12: Barut Kokulu Şafak',
    'micah',
    'Şafak',
    'Kasaba Dışı Çıkmaz Sokak',
    'action',
    [
      'Gecenin kurşun yağmurunun ardından sabahın ilk ışıkları dumanı dağıtıyordu. Kasabanın içinden düdük sesleri ve at nal gürültüleri yükseliyordu.',
      'Micah namlusunu üfleyip sırıttı: “Bitti mi sandılar? Şerifin karakoluna bir selam daha vermeden şuradan şuraya gitmem!”',
    ],
    [
      { speaker: 'Micah (22)', line: '“Morgan, arkalarını çevirelim. İkinci bir baskınla akıllarını başlarından alalım!”' },
    ],
    'Micah ile ikinci baskına girer misin?',
    [
      {
        id: 'sc12-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Hadi Micah, kasabaya ikinci bir baskınla dağıtalım ortalığı!”',
        sublabel: 'İkinci akın · Hazırlık +12, Gizlilik -8',
        outcomeProse: 'Micah\'la birlikte kasabaya ikinci bir baskın için yola çıktık.',
        journalLine: 'Micah\'la birlikte kasabaya ikinci bir baskın için yola çıktık.',
        moraleDelta: 8,
        stealthDelta: -8,
        readinessDelta: 12,
        trustTarget: 'micah',
        trustDelta: 2,
      },
    ]
  ),

  createScene(
    'scene-13-fire-reckoning',
    'Bölüm 13',
    '23 Ekim 1882 · 10. Gün',
    'Bölüm 13: Ateşin Başındaki Hesaplaşma',
    'dutch',
    'Akşam',
    'Kamp Ateşi',
    'tense',
    [
      'Baskının ardından kampa döndüğümüzde Hosea bembeyaz bir yüzle bizi karşıladı. Ancak Dutch kollarını iki yana açıp kahkahayı bastı.',
      '“Bütün Blackwater bizim ayak sesimizi duydu!” diye haykırdı Dutch. “Şimdi büyük soygun için vitesi yükseltme vaktidir!”',
    ],
    [
      { speaker: 'Dutch (27)', line: '“Rüzgar arkamızda çocuklar! Micah ve Arthur yolu açtı, şimdi büyük ganimeti alacağız!”' },
    ],
    'Dutch’ın bu coşkusuna nasıl karşılık verirsin?',
    [
      {
        id: 'sc13-dutch',
        pathLabel: "Dutch'ın Yolu",
        label: '“Dutch haklı; hazırlıkları hızlandırıp büyük vurguna yürüyelim.”',
        sublabel: 'Liderin arkasında duruş · Moral +13, Hazırlık +7',
        outcomeProse: 'Dutch rüzgarı arkasına aldı, büyük soygun için hazırlıkları hızlandırdık.',
        journalLine: 'Dutch rüzgarı arkasına aldı, büyük soygun için hazırlıkları hızlandırdık.',
        moraleDelta: 13,
        stealthDelta: -2,
        readinessDelta: 7,
        trustTarget: 'dutch',
        trustDelta: 2,
      },
    ]
  ),

  createScene(
    'scene-14-pre-storm-calm',
    'Bölüm 14',
    '24 Ekim 1882 · 11. Gün',
    'Bölüm 14: Fırtına Öncesi Sessizlik',
    'micah',
    'Gece Yarısı',
    'Sınır Boyu Kayalıkları',
    'tense',
    [
      'Hosea kampta tek kelime etmeden köşesinde otururken Micah ile sınır boyundaki devriye hareketlerini izlemeye çıktık. Tepeden kasabanın giriş çıkışları net görünüyordu.',
      'Micah elindeki tütün paketinden bir dal sarıp bana uzattı. “Görüyor musun Morgan? Hosea gibi adamlar bu vahşi dünyada ancak ölümü bekler. Sen ve ben... Biz ava giden kurtlarız.”',
    ],
    [
      { speaker: 'Micah (22)', line: '“Sınır hattını yoklayalım. Düşmanın nerede zayıf olduğunu kendi gözümüzle görelim.”' },
    ],
    'Sınır keşfinde Micah’a uyar mısın?',
    [
      {
        id: 'sc14-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Gidip düşmanın nabzını yoklayalım Micah.”',
        sublabel: 'Gece sınır keşfi · Hazırlık +11, Gizlilik +3',
        outcomeProse: 'Micah ile gece yarısı sınırda keşif yapıp düşmanı yokladık.',
        journalLine: 'Micah ile gece yarısı sınırda keşif yapıp düşmanı yokladık.',
        moraleDelta: 6,
        stealthDelta: 3,
        readinessDelta: 11,
      },
    ]
  ),

  createScene(
    'scene-15-deep-currents',
    'Bölüm 15',
    '25 Ekim 1882 · 12. Gün',
    'Bölüm 15: Sakin Suların Altındaki Akıntı',
    'micah',
    'Gece',
    'Blackwater Arka Sokakları',
    'tense',
    [
      'Kasaba gece sessizliğine bürünmüştü ama bu yapay bir sessizlikti. Micah ile şapkalarımızı gözlerimize indirip arka sokaklara sızdık.',
      'Demirci atölyesinin arkasında iki kanun adamının fısıldaşmalarını dinledik. Posta arabasının ve hazine kasasının koruma düzeni değişmişti.',
    ],
    [
      { speaker: 'Micah (22)', line: '“Bu sokaklar bizim Morgan. Biraz daha yaklaşalım, kimin kimi koruduğunu çözelim.”' },
    ],
    'Sokakların derinliklerine sızmaya devam eder misiniz?',
    [
      {
        id: 'sc15-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Karanlığın içinden devam edip sokakları haritalandıralım.”',
        sublabel: 'Sokak taraması · Hazırlık +10, Gizlilik +4',
        outcomeProse: 'Micah ile gece karanlığında kasaba sokaklarını yokladık.',
        journalLine: 'Micah ile gece karanlığında kasaba sokaklarını yokladık.',
        moraleDelta: 5,
        stealthDelta: 4,
        readinessDelta: 10,
      },
    ]
  ),

  createScene(
    'scene-16-border-vigil',
    'Bölüm 16',
    '26 Ekim 1882 · 13. Gün',
    'Bölüm 16: Sınırda Bekleyiş',
    'micah',
    'Alacakaranlık',
    'Ova Sınır Çiti',
    'balanced',
    [
      'Gün batımı ovayı kızıla boyarken sınır hattında şerifin devriyeleri at sürüyordu. Micah tüfeğinin dürbününden onlara nişan alıp dilini şaklattı.',
      '“Birkaç kurşun atsak nasılda dağılırlar değil mi?” diye güldü.',
    ],
    [
      { speaker: 'Micah (22)', line: '“Huzurlarını kaçıralım Morgan. Korku içlerine bir girdi mi bir daha toparlanamazlar.”' },
    ],
    'Devriyelerin huzurunu kaçırmak için hamle yapar mısın?',
    [
      {
        id: 'sc16-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Biraz toz kaldıralım, ne kadar dayanıklı olduklarını görelim.”',
        sublabel: 'Gözdağı hamlesi · Hazırlık +9, Gizlilik -5',
        outcomeProse: 'Micah ile kasabada biraz huzur kaçırıp ortalığı yokladık.',
        journalLine: 'Micah ile kasabada biraz huzur kaçırıp ortalığı yokladık.',
        moraleDelta: 7,
        stealthDelta: -5,
        readinessDelta: 9,
      },
    ]
  ),

  createScene(
    'scene-17-powder-whispers',
    'Bölüm 17',
    '27 Ekim 1882 · 14. Gün',
    'Bölüm 17: Barutun Üstündeki Fısıltılar',
    'micah',
    'Gece Yarısı',
    'Blackwater Bankası Arka Kapısı',
    'tense',
    [
      'Tuğla duvarın dibinde gölgelere karışmıştık. Bankanın demir parmaklıklı arka kapısında ağır bir kilit asılıydı. Micah cebinden ince bir maymuncuk ve bir fitil çıkardı.',
      '“Burası lokum gibi patlar Morgan. Dutch köprüyü patlatırken biz buradan kasayı kucaklarız.”',
    ],
    [
      { speaker: 'Micah (22)', line: '“Kapıyı yoklayalım, nöbetçi saatini kaydedelim. İşi şansa bırakmayalım.”' },
    ],
    'Arka kapıyı bizzat yoklar mısın?',
    [
      {
        id: 'sc17-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Kapıyı yakından kontrol edip kaçış açısını belirleyelim.”',
        sublabel: 'Banka arka keşfi · Hazırlık +12, Gizlilik +2',
        outcomeProse: 'Micah\'la bankanın arka kapısını bizzat gidip yokladık.',
        journalLine: 'Micah\'la bankanın arka kapısını bizzat gidip yokladık.',
        moraleDelta: 6,
        stealthDelta: 2,
        readinessDelta: 12,
      },
    ]
  ),

  createScene(
    'scene-18-powder-keg',
    'Bölüm 18',
    '28 Ekim 1882 · 15. Gün',
    'Bölüm 18: Barut Fıçısının Ateşi',
    'micah',
    'Şafak',
    'Kuzey Geçidi Tepesi',
    'action',
    [
      'Şafak sökerken şerif yardımcılarından oluşan kalabalık bir müfreze kanyon girişini tutmaya çalıştı. Ancak Micah ve ben çoktan yüksek kayalıklara konuşlanmıştık.',
      'Micah çifte tabancasını aynı anda ateşlemeye başladı. Kurşun sesleri vadide yankılanırken atlar şaha kalktı.',
    ],
    [
      { speaker: 'Micah (22)', line: '“Ateş et Morgan! Mermiyi esirgeyen canını verir!”' },
    ],
    'Ön hatta durup ateşi sürdürür müsün?',
    [
      {
        id: 'sc18-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Ön hattı tutalım, düşmanın üstüne kurşun yağdıralım!”',
        sublabel: 'Yoğun yaylım ateşi · Hazırlık +13, Gizlilik -10',
        outcomeProse: 'Micah ile birlikte ön hattı tutarak düşmanın üzerine mermi yağdırdık.',
        journalLine: 'Micah ile birlikte ön hattı tutarak düşmanın üzerine mermi yağdırdık.',
        moraleDelta: 9,
        stealthDelta: -10,
        readinessDelta: 13,
      },
    ]
  ),

  createScene(
    'scene-19-bloody-culdesac',
    'Bölüm 19',
    '29 Ekim 1882 · 16. Gün',
    'Bölüm 19: Kanlı Çıkmaz Sokak',
    'micah',
    'Öğle',
    'Kalker Ocağı Yolu',
    'action',
    [
      'Taş ocağı girişinde kanun adamları devrilmiş vagonlarla sağlam bir barikat kurmuştu. Bizi çıkmazda kıstırdıklarını sanıyorlardı.',
      'Micah çantasından fitili takılı iki dinamit lokumu çıkardı: “Sıkıştık sanıyorlar Morgan... Onlara ufak bir bayram hediyesi verelim!”',
    ],
    [
      { speaker: 'Micah (22)', line: '“Yak fitili Morgan! Barikatı havaya uçurup kanla yolu açıyoruz!”' },
    ],
    'Barikatı dinamitle patlatır mısın?',
    [
      {
        id: 'sc19-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Fitili yak, barikatı paramparça edelim!”',
        sublabel: 'Dinamit patlaması · Hazırlık +14, Gizlilik -12',
        outcomeProse: 'Micah ile barikatı dinamitleyip önümüzdeki yolu kanla açtık.',
        journalLine: 'Micah ile barikatı dinamitleyip önümüzdeki yolu kanla açtık.',
        moraleDelta: 8,
        stealthDelta: -12,
        readinessDelta: 14,
      },
    ]
  ),

  createScene(
    'scene-20-quiet-bloody-storm',
    'Bölüm 20',
    '30 Ekim 1882 · 17. Gün',
    'Bölüm 20: Sessiz Bekleyiş ve Kanlı Fırtına',
    'micah',
    'Alacakaranlık',
    'Çamur Deresi Yatağı',
    'action',
    [
      'Derenin çamurlu kıyısında pusudaydık. Kanun koruyucularının takviye birlikleri vadiye girdiği an Micah elindeki fitilleri sırayla ateşe attı.',
      'Patlamalar vadiyi titretti; gökyüzü çamur ve barut dumanıyla karardı.',
    ],
    [
      { speaker: 'Micah (22)', line: '“İşte adalet böyle dağıtılır! Ezip geçiyoruz Morgan!”' },
    ],
    'Düşmanı dinamit ve ateşle ezmeye devam eder misin?',
    [
      {
        id: 'sc20-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Düşmanı ezerek geçelim Micah, arkaya kimse kalmasın!”',
        sublabel: 'Kıyıcı hücum · Hazırlık +13, Gizlilik -10',
        outcomeProse: 'Micah ile ortalığı dinamitlerle ateşe verip düşmanı ezerek geçtik.',
        journalLine: 'Micah ile ortalığı dinamitlerle ateşe verip düşmanı ezerek geçtik.',
        moraleDelta: 9,
        stealthDelta: -10,
        readinessDelta: 13,
      },
    ]
  ),

  createScene(
    'scene-21-ash-silence',
    'Bölüm 21',
    '31 Ekim 1882 · 18. Gün',
    'Bölüm 21: Ateşin Külünde Sessizlik',
    'micah',
    'Gece Yarısı',
    'Kömürleşmiş Orman Yolu',
    'action',
    [
      'Öğleden sonraki patlamaların külleri rüzgarda uçuşuyordu. Arkamızdan gelen izci birliği izimizi bulduğunu sanarak ağaçların arasına daldı.',
      'Micah ağacın dalından sessizce yere indi. Bıçağını kemiğe sürter gibi bir ses çıkardı.',
    ],
    [
      { speaker: 'Micah (22)', line: '“İz süren köpeği kendi tuzağına düşüreceksin Morgan. Çevrelerini saralım.”' },
    ],
    'İzci birliğine pusu kurar mısın?',
    [
      {
        id: 'sc21-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Pusuya düşürüp hepsini sessizce temizleyelim.”',
        sublabel: 'Ölümcül pusu · Hazırlık +11, Gizlilik +2',
        outcomeProse: 'Micah ile pusu kurup izci birliğini hakladık.',
        journalLine: 'Micah ile pusu kurup izci birliğini hakladık.',
        moraleDelta: 7,
        stealthDelta: 2,
        readinessDelta: 11,
      },
    ]
  ),

  createScene(
    'scene-22-bloody-dawn-hills',
    'Bölüm 22',
    '1 Kasım 1882 · 19. Gün',
    'Bölüm 22: Kanlı Şafak ve Barut Kokulu Tepeler',
    'micah',
    'Şafak',
    'Kırmızı Tepe Geçidi',
    'action',
    [
      'Tepelerin sırtında şafak kan kırmızı doğdu. Kasaba şerifi ve bölge süvarileri tepeleri kapatmaya çalıştı ama Micah ile çoktan geçidi dinamitle döşemiştik.',
      'Patlamalar peş peşe geldi; tepeler sarsıldı.',
    ],
    [
      { speaker: 'Micah (22)', line: '“Patlat Morgan! Kanlı şafağı selamlasınlar!”' },
    ],
    'Geçidi dinamitlerle patlatıp yolu açar mısın?',
    [
      {
        id: 'sc22-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Dinamitleri patlat, yolu önümüze kanla açalım!”',
        sublabel: 'Tepe patlaması · Hazırlık +14, Gizlilik -14',
        outcomeProse: 'Micah ile birlikte ön hattı dinamitlerle patlatıp kanlı bir yol açtık.',
        journalLine: 'Micah ile birlikte ön hattı dinamitlerle patlatıp kanlı bir yol açtık.',
        moraleDelta: 10,
        stealthDelta: -14,
        readinessDelta: 14,
      },
    ]
  ),

  createScene(
    'scene-23-smoke-powder',
    'Bölüm 23',
    '2 Kasım 1882 · 20. Gün',
    'Bölüm 23: Duman ve Barut Arasında',
    'micah',
    'Öğle',
    'Vadi Boğazı',
    'action',
    [
      'Duman o kadar yoğundu ki göz gözü görmüyordu. Mermi sesleri kulakları sağır ediyordu. Micah ile omuz omuza siperden sipere atılıyorduk.',
      'Micah’ın yüzü is içindeydi ama gözleri parlıyordu: “İşte yaşamak bu Morgan! Bundan daha gerçek bir şey var mı dünyada?”',
    ],
    [
      { speaker: 'Micah (22)', line: '“Mermi yağmuruna devam Morgan! Durursak ölürüz!”' },
    ],
    'Ön hatta durmadan ateşe devam eder misin?',
    [
      {
        id: 'sc23-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Mermi ve dinamit yağmuruna devam edip yolu silelim!”',
        sublabel: 'Kesintisiz yaylım · Hazırlık +13, Gizlilik -10',
        outcomeProse: 'Micah ile birlikte ön hattı dinamit ve mermi yağmuruna tutarak yolu temizledik.',
        journalLine: 'Micah ile birlikte ön hattı dinamit ve mermi yağmuruna tutarak yolu temizledik.',
        moraleDelta: 9,
        stealthDelta: -10,
        readinessDelta: 13,
      },
    ]
  ),

  createScene(
    'scene-24-rest-watch',
    'Bölüm 24',
    '3 Kasım 1882 · 21. Gün',
    'Bölüm 24: Şimdilik Dinlen ve İzle',
    'micah',
    'İkindi',
    'Kampın Arkasındaki Hedef Tahtası',
    'balanced',
    [
      'Ağır çatışmaların ardından bir günlük soluklanma fırsatı bulduk. Micah ağaç gövdesine çizdiği hedeflere hızla altıpatlar boşaltıyordu.',
      'Ben de Cattleman’imi çekip yanına dikildim. Birbirimize meydan okuyarak şişeleri ve dalları vurduk. Hosea uzaktan defterini kapayıp başını çevirdi; artık onun söyledikleri bana zayıflık gibi geliyordu.',
    ],
    [
      { speaker: 'Micah (22)', line: '“Ellerin hızlanmış Morgan. Sen benim gördüğüm en iyi silahsın.”' },
    ],
    'Micah ile reflekslerini ve silahını tazelemeye devam eder misin?',
    [
      {
        id: 'sc24-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Silahlarımızı temizleyip nişan çalışalım; büyük gün yakın.”',
        sublabel: 'Nişan talimi · Hazırlık +11, Moral +8',
        outcomeProse: 'Micah ile kampta nişan çalışıp silahlarımızı ve reflekslerimizi tazeledik.',
        journalLine: 'Micah ile kampta nişan çalışıp silahlarımızı ve reflekslerimizi tazeledik.',
        moraleDelta: 8,
        stealthDelta: 1,
        readinessDelta: 11,
      },
    ]
  ),

  createScene(
    'scene-25-bridge-cataclysm',
    'Bölüm 25',
    '5 Kasım 1882 · 23. Gün',
    'Bölüm 25: Posta Arabası ve Köprüde Kıyamet',
    'micah',
    'İkindi',
    'Büyük Kanyon Köprüsü',
    'action',
    [
      'İşte o gün geldi. Blackwater’dan çıkan ağır zırhlı posta arabası köprüye girdiğinde Micah köprünün ahşap kirişlerine bağladığımız dinamitleri ateşledi.',
      'Gök gürültüsü gibi bir patlamayla köprünün ayağı uçtu! Atlar devrildi, muhafızlar nehre saçıldı. Micah ile köprünün iki yanından kurşun yağdırarak arabayı ele geçirdik.',
    ],
    [
      { speaker: 'Micah (22)', line: '“Kıyamet koptu Morgan! Sandıkları indir, arkadan gelenleri cehenneme yolla!”' },
    ],
    'Köprüdeki çatışmayı Micah’la birlikte tamamlar mısın?',
    [
      {
        id: 'sc25-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Köprüyü darma duman edip ganimeti alalım!”',
        sublabel: 'Büyük köprü baskını · Hazırlık +15, Gizlilik -15',
        outcomeProse: 'Micah ile köprüyü darma dağin ettik, kurşun yağmuru altında harika bir çatışmaydı.',
        journalLine: 'Micah ile köprüyü darma dağin ettik, kurşun yağmuru altında harika bir çatışmaydı.',
        moraleDelta: 12,
        stealthDelta: -15,
        readinessDelta: 15,
      },
    ]
  ),

  createScene(
    'scene-26-shoulder-to-shoulder',
    'Bölüm 26',
    '7 Ekim 1882 · 26. Gün',
    'Bölüm 26: Kurşunlar Arasında Omuz Omuza',
    'dutch',
    'Gün Batımı',
    'Kanyon Boğazı Çıkışı',
    'action',
    [
      'Köprünün dumanı tüterken Dutch The Count’ın üstünde kanyona daldı. İki yanında çuvallarla altını atlarımıza yüklüyorduk.',
      'Dutch şapkasını kaldırıp güneşe baktı: “Gördünüz mü? Cesaret eden kazanır! Blackwater artık dizlerimizin dibinde!”',
    ],
    [
      { speaker: 'Dutch (27)', line: '“Bugün tarih yazdık evlatlarım! Büyük risk aldık ama büyük ödülü kucakladık!”' },
    ],
    'Dutch’ın bu büyük zafer konuşmasını destekler misin?',
    [
      {
        id: 'sc26-dutch',
        pathLabel: "Dutch'ın Yolu",
        label: '“Dutch yine kazandı; büyük risk büyük ödül getirir!”',
        sublabel: 'Zafer coşkusu · Moral +15, Hazırlık +10',
        outcomeProse: 'Dutch yine kazandı, büyük risk büyük ödül getirir.',
        journalLine: 'Dutch yine kazandı, büyük risk büyük ödül getirir.',
        moraleDelta: 15,
        stealthDelta: -6,
        readinessDelta: 10,
        trustTarget: 'dutch',
        trustDelta: 3,
      },
    ]
  ),

  createScene(
    'scene-27-weight-of-gold',
    'Bölüm 27',
    '22 Ekim 1882 · 9. Gün',
    'Bölüm 27: Altının Ağırlığı',
    'hosea',
    'Akşamüstü',
    'Sırt Üstü Kamp · Ateş Başında ve Çadırların Arasında',
    'tense',
    [
      'Köprü işinden sağ çıkıp kampa döndüğümüzden beri ikinci gün biterken sırtın üstüne ağır, yapışkan bir sessizlik çökmüştü. Kamp hayatı dışarıdan sıradan görünüyordu: ateşin üstündeki demlikte acı kahve fokurduyor, kazıkların dibine bağlı atlar kuyruklarıyla sinek kovalıyor, ben de kütüğün üstüne oturmuş çizmemdeki kurumuş çamuru ve eyer kayışındaki kan lekesini sert fırçayla kazıyordum. Ama havada baruttan beter bir gerginlik vardı.',
      'Micah vagon tekerleğine yaslanmış, elindeki elmayı çakısıyla dilimleyip atına uzatıyor, arada sırada ateşin yanındaki çamura tükürüyordu. Dutch çadırının önünde diz çökmüş, iki ağır bez çuvaldaki altınları tek tek tartıp defterine yazmaya çalışıyordu. Hosea ise erzak sandığının köşesinde kopmuş bir dizgini dikmeye uğraşıyor, her dikişte dumanlı gözlerini kısıp Micah’a ve bana bakıyordu.',
      'Kahve cezvesi taştığında, Micah’ın alaycı bir kahkahayla Hosea’nın açık defterine viski damlatması bardağı taşıran son damla oldu. Bir anda bütün kamp ayağa kalktı; Hosea’nın sesi ağaçların arasında gök gürültüsü gibi patladı, birkaç saniye sonra da ateşin başındaki çamurda yumruklar konuşmaya başladı.',
    ],
    [
      { speaker: 'Hosea (38)', line: '“YETER ARTIK! İKİNİZ DE KESİN SESİNİZİ! Defterimi kirletmekle kalmadınız, şu kampı ahıra çevirdiniz!”' },
      { speaker: 'Micah (22)', line: '“Aman ne büyük felaket, iki damla viski kâğıdına bulaştı! Çeneni kapatmazsan o defteri ateşin içine fırlatırım ihtiyar!”' },
      { speaker: 'Arthur (19)', line: '“Uzatma Hosea, iki gündür etrafta cenaze evi bekçisi gibi dolaşıp herkesin sinirini bozuyorsun. Otur yerine!”' },
      { speaker: 'Dutch (27)', line: '“Bırakın yakasını birbirinizin! Şu kampta birbirimizi yumruklayacaksak şeriflere ne hacet var?!”' },
    ],
    'Kamptaki yumruklu kavganın ortasında nefes nefese kaldığınızda son sözü nasıl koyarsın?',
    [
      {
        id: 'sc27-micah',
        pathLabel: "Micah'ın Yolu",
        label: '“Bir daha bu kampta kimseye el kaldırmaya ya da vaaz vermeye kalkma Hosea; yerini bil!”',
        sublabel: 'Sert kamp hakimiyeti · Hazırlık +10, Moral +6',
        outcomeProse:
          'Patlamış dudağımın kenarındaki kanı kolumla sildim ve Hosea’nın çamurdaki yakasını bırakıp onu sandığa doğru sertçe ittim. Micah hemen yanımda soluk soluğa dikilmiş, çenesini ovuştururken pis pis gülüyordu.\n\n“Duydun mu ihtiyarı Dutch?” dedi Micah, sesi öfkeden çatallaşmıştı. “Benle Morgan dışarıda iş bitiriyoruz, bu herif kampta kahve başında bize yumruk sallıyor! Ya ağzını kapatmayı öğrenir ya da bu akşam eyerini bağlayıp defolup gider!”\n\nHosea dizlerinin üstünde doğruldu, kaşından süzülen kanı silmeye bile tenezzül etmeden bana baktı. O bakışta artık ne eski öğretmenim vardı ne de bir dost; sadece buz gibi bir nefret kalmıştı. Dutch ise altın çuvallarının önünde kıpırdamadan durdu, gözlerini benden kaçırıp yere baktı.',
        journalLine: 'Kampta altın çuvalları ve erzak yüzünden Hosea ile gırtlak gırtlağa geldik; yumrukların konuştuğu o geceden sonra eski saygının kırıntısı bile kalmadı.',
        moraleDelta: 6,
        stealthDelta: -2,
        readinessDelta: 10,
        trustTarget: 'micah',
        trustDelta: 2,
      },
      {
        id: 'sc27-dutch',
        pathLabel: "Dutch'ın Yolu",
        label: '“Dağılın! İkinizi de bu kampın içinde birbirinizi gebertirken görmek istemiyorum!”',
        sublabel: 'Kamp disiplini · Moral +8, Hazırlık +6',
        outcomeProse:
          'Hosea’nın omzundan tuttuğum gibi geriye çekip Dutch’ın önüne dikildim; yumruğum hâlâ zonkluyordu. “Bitti,” dedim. “Herkes kendi işine dönsün. İki çuval altın geldi diye kampın ortasında birbirimizin gırtlağını sıkacaksak yarın şafakta hiç uyanmayalım daha iyi.” Dutch derin bir nefes verip Micah’ın omzuna bastırdı; Hosea ise çamurlu ceketini silkeleyip tek kelime etmeden çadırının arkasına yürüdü.',
        journalLine: 'Kamptaki yumruklu kavgayı Dutch’ın araya girmesiyle bastırdım; yüzler kanlı ama kamp dağılmadan kaldı.',
        moraleDelta: 8,
        stealthDelta: 1,
        readinessDelta: 6,
        trustTarget: 'dutch',
        trustDelta: 2,
      },
      {
        id: 'sc27-hosea',
        pathLabel: "Hosea'nın Yolu",
        label: '“Yeter, elimi indiriyorum. Haklısın Hosea, şu kampın biraz nefes almaya ihtiyacı var.”',
        sublabel: 'Zoraki sükûnet · Gizlilik +8, Moral -4',
        outcomeProse:
          'Yumruğumu sıkıp sonra yavaşça açtım; Micah’ın öfkeli bakışlarına aldırmadan bir adım geri çekildim. Micah yere tükürüp küfür savurarak atının yanına yürüdü. Hosea göğsü inip kalkarak bir bana bir de devrilmiş kahve cezvesine baktı; “Keşke o yumruktan önce dinleseydin Arthur,” diye hırıltıyla mırıldandı.',
        journalLine: 'Kavgayı büyütmeden geri çekildim ama kamp ateşinin başındaki soğukluk kolay kolay dağılmayacak.',
        moraleDelta: -4,
        stealthDelta: 8,
        readinessDelta: 2,
        trustTarget: 'hosea',
        trustDelta: 2,
      },
      {
        id: 'sc27-instinct',
        pathLabel: 'Kendi İçgüdün',
        label: '“Birbirinizi yiyeceğinize atları yemleyin, nöbet çizelgesini kurun; gece uzun olacak.”',
        sublabel: 'Soğukkanlı iş bölümü · Gizlilik +5, Hazırlık +8',
        outcomeProse:
          'Kimseye dönüp bakmadan yerdeki devrilmiş cezveyi kaldırdım, ellerimi kuru bezle silip eyer çantalarını çadırın içine taşıdım. “Bağırışınız aşağı vadiden duyuldu,” dedim. “Erzağı sayın, nöbeti yazın; yoksa bizi kanun adamları değil bu gürültü ele verecek.”',
        journalLine: 'Kavgayı bırakıp kamp işlerine ve nöbet düzenine döndüm; herkes kendi köşesinde homurdanmaya devam etti.',
        moraleDelta: 2,
        stealthDelta: 5,
        readinessDelta: 8,
      },
    ],
    [
      {
        type: 'narration',
        text: 'Köprü soygunundan sonra kampa döneli iki gün olmuştu ve sırtın üstündeki hava kurşun gibi ağırdı. Dışarıdan bakınca sıradan bir akşamüstüydü: sacın üstünde fasulye tenceresi ağır ağır kaynıyor, kazıkların dibinde atlar kişneyip saman çiğniyordu. Ben devrilmiş bir meşe kütüğüne oturmuş, çizmemdeki kurumuş çamuru ve eyer kayışındaki koyu lekeleri sert bir fırçayla kazıyordum. Parmak uçlarım soğuktan sızlıyordu, uykusuzluk göz kapaklarıma taş gibi çökmüştü.',
      },
      {
        type: 'narration',
        text: 'Birkaç adım ötemde Dutch çadırının önüne serdiği yağlı bezin üstünde köprüden gelen altın çuvallarını açmış, keseleri sayarak kenara not alıyordu. Micah ise vagon tekerleğine sırtını vermiş, elindeki kalın tahta dalı çakısıyla yontup kıymıklarını ateşin kenarına üflüyordu. Hosea’ysa en uçtaki erzak sandığının köşesine çekilmiş, kopuk bir at dizginini kalın iğneyle dikmeye uğraşıyor, bir yandan da kucağındaki defterin sayfalarını çevirip duruyordu. Kamp ateşindeki ıslak odunlar cızırdadıkça aramızdaki sessizlik daha da batıcı bir hal alıyordu.',
      },
      {
        type: 'dialogue',
        speaker: 'Micah (22)',
        line: '“Hey ihtiyar, şu dikiş işini bitirdiysen bana da yeni bir pantolon yaması yapsana. Nasıl olsa iki gündür şu sandığın üstünde terzi dükkanı açmış gibisin. Biz altınları taşırken senin tek yaptığın surat asıp iğne iplik oynatmak oldu.”',
      },
      {
        type: 'dialogue',
        speaker: 'Hosea (38)',
        line: '“Bu ipler koparsa kaçarken atın sırtından teker teker dökülürsünüz Bell. Tabii senin aklın sadece çuvalı çekiştirmeye yettiği için kampın içinde kim atları tımar ediyor, kim tuzu idareli kullanıyor umurunda bile değil.”',
      },
      {
        type: 'narration',
        text: 'Micah sırıtarak yerinden doğruldu, elindeki yarım kalmış viski şişesini sallayarak ağır ağır Hosea’nın oturduğu sandığın yanına yürüdü. Ateşin üstündeki teneke cezveden taşan acı kahve közlerin üstüne fışkırıp gri bir duman çıkardı ama kimse yerinden kıpırdamayıp cezveyi çekmedi. Micah şişenin ağzını Hosea’nın dizindeki açık defterin tam üstünde eğdi; birkaç damla kehribar rengi viski mürekkepli sayfanın ortasına damlayıp yazıları dağıttı.',
      },
      {
        type: 'dialogue',
        speaker: 'Hosea (38)',
        line: '“Ne yaptığını sanıyorsun sen?! Çek o pis şişeyi defterimin üstünden! Günlerdir gece gündüz nöbet listesini, erzak hesabını, kasabadaki borçları tek tek buraya yazıyorum, sen gelip üstüne kusmuk gibi içkini mi döküyorsun?!”',
      },
      {
        type: 'dialogue',
        speaker: 'Micah (22)',
        line: '“Vay be, demek bu kamptaki büyük hazine bu karalama kâğıtlarıymış! Kusura bakma Hosea, şu altın çuvallarını görünce senin bakkal defterinin pek kıymeti kalmadı sandım. Ne yazıyor orada? ‘Bugün de korkup saklandık, yarın yine saklanacağız’ mı?”',
      },
      {
        type: 'dialogue',
        speaker: 'Arthur (19)',
        line: '“Kes sesini artık Hosea. İki gündür kampın içinde kimin yanından geçsen oflayıp pufluyorsun. Kahve telvesine bile laf ediyorsun, atların yemine bile homurdanıyorsun. Yeter be! Hepimiz aynı çamurun içindeyiz, bıktık senin bu bitmeyen cenaze havandan!”',
      },
      {
        type: 'narration',
        text: 'Hosea’nın yüzü bir anda kıpkırmızı kesildi, şakaklarındaki damarlar şişti. Otuz sekiz yıllık yorgunluk ve iki gündür içinde biriken bütün öfke birden patladı. Elindeki dizgini ve bakır iğneyi sandığın üstüne fırlattı; ayağa fırlarken sandığın köşesindeki teneke kupayı da yere devirdi. Sesi bütün kampı ve arkadaki çam ağaçlarını inletti.',
      },
      {
        type: 'dialogue',
        speaker: 'Hosea (38)',
        line: '“BEN Mİ CENAZE HAVASINDAYIM ARTHUR?! AÇ GÖZÜNÜ DE ŞU KAMPA BİR BAK! İki gündür kimse gözünü kırpmadı, vadiye inip erzak almaya korkuyoruz, ellerinizdeki kanı yıkamaya bile üşeniyorsunuz! Sen bana akıl verecek yaşı çoktan geçtin ama adam olmayı daha öğrenememişsin! İkiniz de Dutch’ın kafasını altınla yıkayıp bu kampı mezbahaya çevirdiniz!”',
      },
      {
        type: 'dialogue',
        speaker: 'Dutch (27)',
        line: '“Hosea! Sesini alçalt, sesin ta dere boyundan duyuluyor! Burada altın sayıyoruz, milletin kulak kabartmasını mı istiyorsun? İkiniz de susup işinize dönün dedim!”',
      },
      {
        type: 'dialogue',
        speaker: 'Hosea (38)',
        line: '“SUSMUYORUM DUTCH! İki gündür yüzüme bakmaya bile tenezzül etmiyorsun, şu iki serseri kampta ağzına geleni söylerken gülüp geçiyorsun! Ne oldu bize? Eski günlerde bu kadar mı kördün? Bu herif kampta kimseyi bırakmayacak diyorum, hâlâ altın tartıyorsun!”',
      },
      {
        type: 'narration',
        text: 'Micah elindeki viski şişesini bir kenara fırlatıp iki adımda Hosea’nın dibine girdi. Aralarında bir karış bile mesafe kalmamıştı. Hosea’nın yakasına uzanıp onu sandığın üstüne doğru ittiğinde defter çamurun içine düştü, açık sayfaları rüzgârda açılıp külle kaplandı.',
      },
      {
        type: 'dialogue',
        speaker: 'Micah (22)',
        line: '“Bana bir daha ‘serseri’ de bakayım ihtiyar! Altı gündür elini soğuk sudan sıcak suya sokmadın, benimle Morgan’ın sırtından çıkan altını beğenmiyorsun öyle mi? Hadi çek o kılıfındaki paslı tabancanı ya da kapa o titreyen çeneni!”',
      },
      {
        type: 'narration',
        text: 'O anda Hosea tabancasına falan davranmadı — bütün öfkesini sağ yumruğuna toplayıp hiç beklenmedik bir hızla Micah’ın çenesinin yanına savurdu. Tok bir kemik sesi kamp ateşinin çıtırtısını bastırdı. Micah’ın başı yana savruldu, şapkası çamurun içine uçtu ve vagonun ahşap tekerleğine sertçe çarptı.',
      },
      {
        type: 'dialogue',
        speaker: 'Micah (22)',
        line: '“Seni… yaşlı piç kurusu!”',
      },
      {
        type: 'narration',
        text: 'Micah ağzından gelen kanı tükürüp bir hayvan gibi öne atıldı. Hosea’yı belinden kavradığı gibi ıslak toprağa yıktı; ikisi de fasulye kazanının hemen yanında çamurda yuvarlanmaya başladı. Hosea altta kalmasına rağmen Micah’ın yakasını bırakmıyor, diğer eliyle yüzünü tırmalayıp boğazını sıkmaya çalışıyordu. Atlar ürküp kazıkların etrafında kişnemeye başladı, yemek tenceresi devrilip ateşin bir köşesini söndürdü.',
      },
      {
        type: 'dialogue',
        speaker: 'Arthur (19)',
        line: '“Bırak onu Hosea! Aklını mı kaçırdın sen, kendi adamımıza mı saldırıyorsun?!”',
      },
      {
        type: 'narration',
        text: 'Fırçayı fırlatıp iki adımda üstlerine koştum. Hosea alttan Micah’ın gözüne doğru bir yumruk daha sallarken ceketinin yakasından tek elle tutup onu şiddetle yukarı çektim. Hosea dönüp bu sefer benim göğsüme sert bir dirsek indirdi; nefesim bir an kesildi. Gözüm dönmüş gibi oldu — sol elimle yakasını sıkıp sağ yumruğumu kaburgalarının üstüne geçirdim ve onu sırtüstü erzak sandığına çarptım.',
      },
      {
        type: 'dialogue',
        speaker: 'Hosea (38)',
        line: '“Vur Arthur… vur! Elini hiç korkak alıştırma! Yıllarca seni bunun için mi büyüttüm? Micah’ın kavgasını devralıp bana el kaldırmak için mi?! Gel, yüzüme de vur da için rahat etsin!”',
      },
      {
        type: 'dialogue',
        speaker: 'Arthur (19)',
        line: '“İlk yumruğu sen salladın ihtiyar! Hem kamptaki herkesin tepesine çıkacaksın hem kavga çıkaracaksın, sonra da bana mağdur edebiyatı yapacaksın öyle mi? Bir daha elini kaldırdığını görürsem yaşın başın demem, o çamurun içine gömerim seni!”',
      },
      {
        type: 'narration',
        text: 'Micah yerden doğrulmuş, sol kaşının üstü açılmış halde elini yumruk yapıp üstümüze yürüyordu ki Dutch ağır çizmeleriyle tam aramıza girdi. İki eliyle hem beni hem Micah’ı göğsümüzden itip geriye savurdu, gözleri ateşin son kızıllığında alev alev yanıyordu.',
      },
      {
        type: 'dialogue',
        speaker: 'Dutch (27)',
        line: '“DURUN DEDİM SİZE! İKİNİZ DE GERİ BASIN! Ne bu rezillik?! Kanun adamları beş mil ötede izimizi ararken siz burada çamurun içinde birbirinizin dişini mi dökeceksiniz?!”',
      },
      {
        type: 'dialogue',
        speaker: 'Micah (22)',
        line: '“Görmedin mi Dutch?! Şu herif durup dururken yüzüme yumruğu geçirdi! Sabahtan beri kampta zehir saçıyor, şimdi de el kaldırmaya başladı! Bunu daha ne kadar başımızda tutacaksın?”',
      },
      {
        type: 'dialogue',
        speaker: 'Hosea (38)',
        line: '“Bana bak Dutch! Şu hâlimize bak! Ben senin yanındayken bu kamp böyle değildi… Ne zaman şu köpeği kampa aldın, herkes birbirinin boğazına sarılır oldu. Senin on dokuz yaşındaki oğlun bile gözünü kırpmadan bana yumruk sallıyor artık! Dur demezsen bu kamp kendi kanında boğulacak!”',
      },
      {
        type: 'dialogue',
        speaker: 'Dutch (27)',
        line: '“Bana eski günleri anlatma Hosea! Senin de dilinin kemiği kalmadı artık! Ama bu kampta kimse kimseye yumruk atmayacak — özellikle de senin yaşında bir adam! Hepiniz çenenizi kapatıp nefesinizi toplayın, yoksa sabaha kadar şu nöbeti ben kendi elimle yazacağım!”',
      },
      {
        type: 'narration',
        text: 'Ortalık bir anda buz kesti. Sadece atların homurtusu, devrilen tencereden taşan suyun közlerde çıkardığı cızırtı ve dördümüzün ağır nefes alışları duyuluyordu. Hosea sandığa yaslanmış kaburgalarını tutuyor, ağzından çamura kan tükürüyordu. Micah yerde kalan şapkasını alıp tozunu silkeledi, bana bakıp başını hafifçe salladı. Çamurlu parmak eklemlerim sızlıyordu; o akşam kampta artık tek bir aile değil, aynı ateşin etrafına zorla tıkılmış dört yabancı gibiydik.',
      },
    ]
  ),
];

export const CHAPTER_41_CAMP_BRAWL_FALLBACK: StoryScene = createScene(
  'scene-41-knife-duel',
  'Bölüm 41',
  '25 Ekim 1882 · 12. Gün',
  'Bölüm 41: Çamurda Bıçaklı Düello',
  'hosea',
  'Yağmurlu Gece',
  'Sırt Üstü Kamp · Sönmeye Yüz Tutan Ateş Çemberi',
  'action',
  [
    'Yağmur kampın toprağını koyu bir bataklığa çevirmişti. Erzak sandığının başında başlayan bağırışma bu sefer yumruklarla durmadı: Hosea da Micah da neredeyse aynı anda kemerlerinden av bıçaklarını çekti. Çeliklerin yağmur ışığındaki soğuk parıltısı ateşin közlerine vurduğunda kampın havası ölüm kokmaya başladı.',
    'Ne Dutch öne atıldı ne de ben. Dutch siyah paltosunun yakasını kaldırmış, vagonun köşesinde kollarını göğsünde kavuşturmuş buz gibi bir sessizlikle izliyordu; ben de kütüğün yanında kıpırdamadan durmuş, yağmur yüzümden süzülürken bu iki adamın birbirini parçalayışını seyrediyordum. İkisi de birbirine o kadar bilenmişti ki nefesleri kesilene kadar kimse aralarına girmeyecekti.',
    'Micah ve Hosea çamurun içinde daire çizip birbirini kesmeye başladı; kolları, kaburgaları, ceketleri yarıldı, yağmura karışan sıcak kan çamuru kızıla boyadı. Bir an geldi, solukları kesilmiş halde birbirlerinin üstüne kapandılar — o saniyede ikisinden birinin öleceği belliydi.',
  ],
  [
    {
      speaker: 'Micah (22)',
      line: '“Bıçağını çektiğine pişman olacaksın ihtiyar! Arthur’la Dutch da izliyor işte — bugün ikimizden biri bu çamurun içinde geberip kalacak!”',
    },
    {
      speaker: 'Hosea (38)',
      line: '“Öyleyse ilk kanı sen dök Bell! Korkak bir köpek gibi arkadan değil, gözümün içine bakarak kes beni de görelim!”',
    },
    {
      speaker: 'Dutch (27)',
      line: '“Dokunma Arthur… Bırak birbirlerindeki zehri akıtsınlar. Bu iş ya şimdi burada bitecek ya da hiç bitmeyecek.”',
    },
    {
      speaker: 'Arthur (19)',
      line: '“Müdahale etmiyorum Dutch… İkisi de bu anı haftalardır bekliyordu. Bakalım hangisi ayakta kalacak.”',
    },
  ],
  'Micah ve Hosea kan içinde çamurda birbirini keserken ikisinden biri ölmek üzere — Dutch hâlâ sessizce izlerken ne yaparsın?',
  [
    {
      id: 'sc41-micah',
      pathLabel: "Micah'ın Yolu",
      label: '“Kımıldama… Bırak Micah işini bitirsin, bu kamp artık bir ceset kaldırmadan düzelmez.”',
      sublabel: 'Soğukkanlı seyir · Hazırlık +12, Moral +2',
      outcomeProse:
        'Elimi kılıfımdan çekip kıpırdamadan izlemeye devam ettim. Hosea’nın kaburgasından süzülen kan yağmura karışırken Micah dizini ihtiyarın göğsüne bastırıp bıçağını boğazının hemen üstüne indirdi.\n\n“Son sözün var mı bunak?” diye hırladı Micah, yanağındaki kesikten kan damlıyordu. Tam bıçağı saplayacağı saniyede Dutch nihayet bir adım atıp “Yeter, bu kadar kan yeter!” diye gürledi. Hosea ölümün eşiğinden dönmüştü ama ne Micah’a ne de kıpırdamadan ölümü izleyen bana bir daha insan gözüyle bakmayacağı kesindi.',
      journalLine: '41. bölümde Micah ile Hosea bıçaklı düelloda birbirini kesti; Dutch’la izledik, Hosea ölmek üzereyken son saniyede durduruldu.',
      moraleDelta: 2,
      stealthDelta: -4,
      readinessDelta: 12,
      trustTarget: 'micah',
      trustDelta: 2,
    },
    {
      id: 'sc41-dutch',
      pathLabel: "Dutch'ın Yolu",
      label: '“Artık yeter! İkinizden biri ölmeden hemen şimdi bırakın şu bıçakları!”',
      sublabel: 'Son saniye müdahalesi · Moral +8, Hazırlık +6',
      outcomeProse:
        'Dutch’la göz göze geldik; ikimiz de bunun son sınır olduğunu biliyorduk. Micah’ın bıçağı Hosea’nın gırtlağına bir parmak kala ileri atılıp havaya bir el ateş ettim. Kurşun sesi geceyi yardı, ikisi de kesiklerle dolu halde nefes nefese geri çekildi.',
      journalLine: '41. bölümdeki bıçaklı düelloyu tam biri ölecekken havaya ateş ederek durdurdum.',
      moraleDelta: 8,
      stealthDelta: -3,
      readinessDelta: 6,
      trustTarget: 'dutch',
      trustDelta: 2,
    },
    {
      id: 'sc41-hosea',
      pathLabel: "Hosea'nın Yolu",
      label: '“Bu bir düello değil cinayet! Micah’ın bileğini yakalayıp Hosea’yı bıçağın altından çek!”',
      sublabel: 'Can kurtaran hamle · Gizlilik +7, Moral -5',
      outcomeProse:
        'Çamurun içinden fırlayıp Micah’ın bıçak tutan bileğini havada yakaladım ve onu kenara savurdum. Micah gözleri dönmüş halde bana küfretti. Hosea omzundaki derin kesiyi tutarak doğruldu ama bakışlarında teşekkür değil, hâlâ yanıp sönen bir kırgınlık vardı.',
      journalLine: 'Bıçaklı düelloda Hosea tam ölecekken Micah’ın bileğini tutup ihtiyarı bıçağın altından çektim.',
      moraleDelta: -5,
      stealthDelta: 7,
      readinessDelta: 4,
      trustTarget: 'hosea',
      trustDelta: 2,
    },
    {
      id: 'sc41-instinct',
      pathLabel: 'Kendi İçgüdün',
      label: '“İkiniz de bıçakları çamura atın yoksa ilk kıpırdayanın bacağına ben sıkacağım!”',
      sublabel: 'Sert tarafsızlık · Gizlilik +4, Hazırlık +9',
      outcomeProse:
        'Tabancamı çekip horozunu kurdum, namluyu ikisinin tam ortasındaki çamura doğrulttum. Metal sesi duyulduğunda Micah da Hosea da kanlı bıçakları elinde tutarak donup kaldı; ikisi de ayakta durmakta zorlanıyordu.',
      journalLine: 'Kanlı bıçaklı düellonun sonunda silahımı çekip ikisini de ölümün eşiğinde durdurdum.',
      moraleDelta: 1,
      stealthDelta: 4,
      readinessDelta: 9,
    },
  ],
  [
    {
      type: 'narration',
      text: 'Gece yarısına doğru kamp ateşinin közleri yağmurun altında cılız bir kırmızı ışık veriyordu. Erzak sandığının başında başlayan o eski öfke bu gece artık sözle ya da yumrukla sönmeyecekti. Hosea soluk soluğa geriye bir adım attı ve belindeki ağır kamp bıçağını çekti; aynı saniyede Micah da çizmesinin yanından ince, keskin ağızlı av bıçağını sıyırdı. İkisinin gözünde de geri dönüş yoktu.',
    },
    {
      type: 'narration',
      text: 'Garip olan kimin araya girmediğiydi: ne Dutch kıpırdadı ne de ben. Dutch vagonun hemen yanındaki karanlıkta, siyah paltosunun düğmelerini iliklemiş, kollarını göğsünde bağlayıp buz gibi bir soğukkanlılıkla çemberin kenarında durdu. Ben de hemen onun iki adım ötesinde, sırtımı ıslak çam ağacına verip kollarımı indirdim; elim kılıfımın üstünde bile değildi. Bu kamptaki kangren ya bu gece kesilip atılacaktı ya da hepimizi yutacaktı.',
    },
    {
      type: 'dialogue',
      speaker: 'Hosea (38)',
      line: '“Artık çeneni de yumruğunu da dinlemeyeceğim Bell! Bu kampa girdiğin günden beri zehir kustun, herkesi birbirine düşürdün! Madem ölmek ya da öldürmek için yanıp tutuşuyorsun, gel bakalım — ya sen beni şu çamura gömersin ya da ben bu gece bu zehri temizlerim!”',
    },
    {
      type: 'dialogue',
      speaker: 'Micah (22)',
      line: '“Hah! Sonunda dilin yerine elin konuşmaya başladı moruk! Baksana şu ikisine — ne Dutch kılını kıpırdatıyor ne Morgan! İkisi de senden en az benim kadar bıkmış! Bu gece buradan sadece birimiz sağ çıkacak Hosea, dua etmeye başlasan iyi olur!”',
    },
    {
      type: 'dialogue',
      speaker: 'Dutch (27)',
      line: '“Sakın kıpırdama Arthur. İkisi de haftalardır birbirinin kanını içmek için bahane arıyordu… Bırak bıçakları konuşsun. Kim haklı, kim bu kampta kalmayı hak ediyor kendi gözümüzle görelim.”',
    },
    {
      type: 'dialogue',
      speaker: 'Arthur (19)',
      line: '“Kıpırdamıyorum Dutch. Benim işim değil… İkisi de bıçağını kendi çekti. Birbirlerini doğrayacaklarsa da bu gece burada bitsin.”',
    },
    {
      type: 'narration',
      text: 'Ateşin etrafındaki dar çemberde ikisi ağır ağır dönmeye başladı. Çizmeleri ıslak çamura batıp çıkıyor, yağmur damlaları keskin çeliklerin üstünden kayıyordu. İlk hamleyi Micah yaptı — öne atılıp bıçağı yatay savurdu. Hosea gövdesini geri çekse de ceketinin sol kolu baştan aşağı yarıldı, kolunun derisinden hemen sıcak bir kan çizgisi süzüldü.',
    },
    {
      type: 'dialogue',
      speaker: 'Hosea (38)',
      line: '“Sadece elbisemi kestin köpek! Yaşlandım diye elimi unuttum mu sandın?!”',
    },
    {
      type: 'narration',
      text: 'Hosea hiç beklemeden alttan girip kendi bıçağını yukarı savurdu. Micah geri sıçramaya çalıştı ama uç sağ elmacık kemiğinin altından yanağını boydan boya kesti; yüzünden fışkıran kan sakalına ve sarı yağmurluğuna aktı. Micah öfkeden haykırıp tekrar üstüne atıldı; ikisi ateşin tam kenarında göğüs göğüse kilitlendi, bıçak tutan bilekleri birbirini boğazlamaya çalışırken közlerin sıcağı yüzlerine vuruyordu.',
    },
    {
      type: 'dialogue',
      speaker: 'Micah (22)',
      line: '“Yüzümü kestin… seni pis ihtiyar! O bıçağı kaburgalarının arasından çıkaracağım şimdi! Kıpırdama!”',
    },
    {
      type: 'dialogue',
      speaker: 'Hosea (38)',
      line: '“Hadi bas bakalım Bell! Benim ömrüm senin gibi çakallarla geçti, sen daha bıçak tutmayı bilmezken ben kan temizliyordum! Gebermeden bırakmayacağım yakandan!”',
    },
    {
      type: 'narration',
      text: 'Bilekleri ayrıldığında Micah ustaca alçalıp bıçağı Hosea’nın sağ böğrüne doğru soktu — Hosea son anda yana döndüğü için bıçak derin girmese de kaburgasının üstünü uzunlamasına yardı. Hosea acıyla inleyip dizinin üstüne çökerken kendi bıçağını körlemesine ileri sapladı ve Micah’ın sol omzunun etini yırttı. İkisi de soluk soluğa geriye sendeledi; yağmurun ıslattığı toprak artık koyu kırmızı bir çamura dönmüştü.',
    },
    {
      type: 'dialogue',
      speaker: 'Dutch (27)',
      line: '“Bak şunlara… Birbirlerini kasap gibi doğruyorlar. Ne zaman bu hale geldik Arthur? Ne oldu bize böyle?”',
    },
    {
      type: 'dialogue',
      speaker: 'Arthur (19)',
      line: '“Kendileri seçti Dutch. Birinin nefesi kesilene kadar durmayacaklar. Hangisi düşerse düşsün, diğeri ayakta kalamayacak halde zaten.”',
    },
    {
      type: 'narration',
      text: 'Micah sol omzundan akan kanı umursamadan, sağ yanağı paramparça halde bir kurt gibi sırıttı ve diz çökmüş olan Hosea’nın üstüne tekrar atıldı. Hosea bıçağını iki eliyle yukarı kaldırıp Micah’ın darbesini karşıladı ama genç ve diri olan Micah bütün ağırlığıyla üstüne çöktü. Çamurun içine sırtüstü düşen Hosea’nın sol kolu büküldü; Micah dizini ihtiyarın göğsüne bastırıp bıçağının ucunu tam kalbinin ve boğazının hizasına doğrulttu. Hosea ise öteki elindeki kanlı bıçağı Micah’ın karın boşluğuna dayamıştı — bir nefeslik hareketle ikisinden biri, belki ikisi birden oracıkta ölecekti.',
    },
    {
      type: 'dialogue',
      speaker: 'Micah (22)',
      line: '“Buraya kadarmış ihtiyar! Bak Dutch izliyor, Morgan izliyor… Kimse seni kurtarmaya gelmiyor! Son nefesini bu çamurda vereceksin!”',
    },
    {
      type: 'dialogue',
      speaker: 'Hosea (38)',
      line: '“Bastır Bell… hadi bastır! Sen benim gırtlağımı keserken benim bıçağım da senin karnını deşecek! Dutch… Arthur… ikiniz de izleyin! Bu kampın sonunu ellerinizle seyredin!”',
    },
    {
      type: 'narration',
      text: 'Micah’ın pazısı gerildi, Hosea’nın kaburgasından süzülen kan ateşin sönen kenarına damlayıp tısladı. Ölüm iki parmak uzaklıktaydı; Dutch’ın gözleri benden gelecek en ufak işarete ya da sessizliğe dikilmişti.',
    },
  ]
);

export const CHAPTER_42_HOSEA_DEATH: StoryScene = createScene(
  'scene-42-hosea-death',
  'Bölüm 42',
  '25 Ekim 1882 · 12. Gün (Gece Yarısı)',
  'Bölüm 42: Kanla Mühürlenen Kamp',
  'micah',
  'Yağmurlu Gece Yarısı',
  'Sırt Üstü Kamp · Kırmızı Çamur ve Sönen Ateş',
  'action',
  [
    '“Bırak Dutch. Karışma. Ölsün ikisinden biri.” Sesim yağmurun uğultusunu yarıp geçti. Yağmur suyu, çamurun içine dökülen koyu ve sıcak kanla birleşerek kampın ortasında küçük kırmızı gölcükler oluşturdu. Hosea son gücünü toplayıp bıçağını Micah’ın böğrüne doğru savurduğunda, çelik ceket kumaşını yırtıp geçti ancak derin bir et kesemeden Micah bileğini yakaladı. İki adam da nefes nefese kalmış, gözlerinde ölümün o soğuk ve bulanık ışığıyla birbirlerine kenetlenmişti.',
    'Dutch vagonun tekerleğine yaslanmış, elindeki ıslak puroyu toprağa atarken yüzünde en ufak bir şefkat emaresi bile yoktu; sadece bu çürüyen yapının nasıl kendi kendini yiyeceğini izliyordu. Ben ise kütüğün üstünde öylece durmuş, elim istemsizce kınındaki bıçağın sapına giderken aralarına girmenin ne kadar mantıksız olduğunu düşünüyordum. Bu çete artık fikirlerle değil, ancak kanla mühürlenen saplantılarla ayakta durabilirdi.',
    'Sonunda Micah üstteki konumunu kullanarak bıçağını Hosea’nın boğazına doğru bastırdı; ihtiyar adamın nefesi kesiliyordu. Boğuk sesler çıkarıp acı içinde yavaş yavaş gözleri kapanıyordu — ve Hosea Matthews o gece, kamptaki yağmurun ve çamurun içinde acı içinde öldü.',
  ],
  [
    {
      speaker: 'Arthur (19)',
      line: '“Bırak Dutch. Karışma. Ölsün ikisinden biri.”',
    },
    {
      speaker: 'Hosea (38)',
      line: '“D-Dutch… hıhh… Art-hur…”',
    },
    {
      speaker: 'Micah (22)',
      line: '“Bitti… Gördünüz mü? Kendi istedi bunu! Bu kampta artık kimsenin ayağına dolanamayacak!”',
    },
    {
      speaker: 'Dutch (27)',
      line: '“Öldü… Kurucu ortağım şu çamurun içinde soğuyor. Bir daha bu kampta birbirinize bıçak çekmeyeceksiniz… Sabah olmadan izleri gömün.”',
    },
  ],
  'Hosea çamurun içinde acı içinde öldü ve geriye sadece üç kişi kaldık; yağmur cesedin üstüne yağarken şafağa kadar ne yaparsın?',
  [
    {
      id: 'sc42-micah',
      pathLabel: "Micah'ın Yolu",
      label: '“Cesedi tepenin arkasına gömün, o kanlı defterini de ateşe atın. Artık kampta üç kişiyiz.”',
      sublabel: 'Karanlık mühür · Hazırlık +12, Moral -2',
      outcomeProse:
        'Kütükten kalkıp Hosea’nın çamura düşmüş ıslak defterini tekmeleyerek sönmeye yüz tutan ateşin ortasına attım; mürekkepli sayfalar cızırdayarak kararmaya başladı. Micah yanağındaki kesikten süzülen kanı koluna silip başıyla beni onayladı.\n\n“Sonunda gerçekleri gördün Morgan,” dedi Micah, sesi yağmurun altında boğuk ama zafer doluydu. “Üç kişiyiz artık. Önümüzü kesen, kulağımıza korku üfleyen kimse kalmadı.” Dutch cesedin başında bir an taş kesilmiş gibi durdu, ardından tek kelime etmeden siyah paltosunu düzeltip çadırına döndü.',
      journalLine: 'Hosea çamurda acı içinde öldü. Defterini ateşe atıp cesedini tepenin arkasına gömdük; artık çete üç kişi.',
      moraleDelta: -2,
      stealthDelta: 3,
      readinessDelta: 12,
      trustTarget: 'micah',
      trustDelta: 2,
    },
    {
      id: 'sc42-dutch',
      pathLabel: "Dutch'ın Yolu",
      label: '“Hosea kendi sonunu çağırdı Dutch. Şimdi hayatta kalan üç kişiyle Blackwater’a odaklanacağız.”',
      sublabel: 'Soğuk kabulleniş · Moral +5, Hazırlık +9',
      outcomeProse:
        'Dutch’ın yanına yürüyüp ağırlaşan omzuna elimi koydum. “Bitti,” dedim. “Eski günler bu gece bu çamurda kaldı. Yarın şafakta kalan üç kişi atlara binip yolumuza devam edeceğiz.” Dutch donuk gözlerle cesede son kez baktı, Hosea’nın cep saatini cebine koydu ve yavaşça başını salladı.',
      journalLine: 'Hosea’nın ölümünden sonra Dutch’ın yanında durup kalan üç kişiyle yola devam etmeye karar verdik.',
      moraleDelta: 5,
      stealthDelta: 2,
      readinessDelta: 9,
      trustTarget: 'dutch',
      trustDelta: 2,
    },
    {
      id: 'sc42-hosea',
      pathLabel: "Hosea'nın Yolu",
      label: '“Ölümünü seyrettik ama cesedini kurda kuşa bırakmayalım; eski günlerin hatırına mezarını derin kazın.”',
      sublabel: 'Son soğuk saygı · Gizlilik +6, Moral -6',
      outcomeProse:
        'Micah’ın alaylı homurtusuna aldırmadan vagondaki küreği aldım ve çamların hemen gerisindeki yumuşak toprağı kazmaya başladım. Yağmur yüzüme vururken aklıma on dört yaşımda bana verdiği ilk defter geldi — sonra hiçbir şey hissetmediğimi fark edip toprağı daha hızlı kürekledim.',
      journalLine: 'Ölümünü seyretmiş olsak da Hosea’yı eski günlerin hatırına çamların arkasına derin bir mezara gömdüm.',
      moraleDelta: -6,
      stealthDelta: 6,
      readinessDelta: 4,
    },
    {
      id: 'sc42-instinct',
      pathLabel: 'Kendi İçgüdün',
      label: '“Kimse kimseye nutuk atmasın; çamurdaki kanı örtün ve atları eyerleyin, gün doğmadan gidiyoruz.”',
      sublabel: 'Buz gibi soğukkanlılık · Gizlilik +5, Hazırlık +10',
      outcomeProse:
        'Ne Micah’ın yüzüne baktım ne de Dutch’ın. Yerdeki kanlı bıçakları yağmur birikintisinde yıkayıp kınına soktum; Hosea’nın üstünü eski bir çadır beziyle örttükten sonra atların kolanlarını sıkmaya başladım.',
      journalLine: 'Hosea’nın ölümünün ardından hiç duygu göstermeden kampı toplayıp şafak öncesi harekete hazırlandım.',
      moraleDelta: 1,
      stealthDelta: 5,
      readinessDelta: 10,
    },
  ],
  [
    {
      type: 'dialogue',
      speaker: 'Arthur (19)',
      line: '“Bırak Dutch. Karışma. Ölsün ikisinden biri.”',
    },
    {
      type: 'narration',
      text: 'Yağmur suyu, çamurun içine dökülen koyu ve sıcak kanla birleşerek kampın ortasında küçük kırmızı gölcükler oluşturdu. Hosea son gücünü toplayıp bıçağını Micah’ın böğrüne doğru savurduğunda, çelik ceket kumaşını yırtıp geçti ancak derin bir et kesemeden Micah bileğini yakaladı. İki adam da nefes nefese kalmış, gözlerinde ölümün o soğuk ve bulanık ışığıyla birbirlerine kenetlenmişti.',
    },
    {
      type: 'narration',
      text: 'Dutch vagonun tekerleğine yaslanmış, elindeki ıslak puroyu toprağa atarken yüzünde en ufak bir şefkat emaresi bile yoktu; sadece bu çürüyen yapının nasıl kendi kendini yiyeceğini izliyordu. Ben ise kütüğün üstünde öylece durmuş, elim istemsizce kınındaki bıçağın sapına giderken aralarına girmenin ne kadar mantıksız olduğunu düşünüyordum. Bu çete artık fikirlerle değil, ancak kanla mühürlenen saplantılarla ayakta durabilirdi.',
    },
    {
      type: 'narration',
      text: 'Sonunda Micah üstteki konumunu kullanarak bıçağını Hosea’nın boğazına doğru bastırdı; ihtiyar adamın nefesi kesiliyordu. Boğuk sesler çıkarıp acı içinde yavaş yavaş gözleri kapanıyordu.',
    },
    {
      type: 'dialogue',
      speaker: 'Hosea (38)',
      line: '“Hıhh… D-Dutch… ben… seni…”',
    },
    {
      type: 'narration',
      text: 'Sözü boğazındaki kanla yarıda kesildi. Hosea’nın sol elindeki bıçak parmaklarının arasından kayıp kırmızı çamurun içine düştü, gövdesi son bir kez kasılıp sonra tamamen gevşedi. Açık kalan gözleri karanlık çam tepelerine ve üstüne yağan soğuk yağmura donukça bakıyordu — otuz sekiz yaşındaki Hosea Matthews, kendi kurduğu kampın tam ortasında acı içinde can vermişti.',
    },
    {
      type: 'narration',
      text: 'Birkaç saniye boyunca sadece yağmurun ıslak çadır bezine vurduğu ses duyuldu. Micah derin ve hırıltılı bir nefes verip kanlı bıçağı yavaşça geri çekti; sonra ihtiyarın göğsünden kalkıp yanındaki çamura tükürdü. Böğründeki yırtılmış ceketten sızan kanı avucuyla bastırırken bıçağı pantolonunun dizine silip bize doğru döndü.',
    },
    {
      type: 'dialogue',
      speaker: 'Micah (22)',
      line: '“Bitti. Kendi istedi… Bıçağı ilk çeken de oydu, benimle boy ölçüşmeye kalkan da! Artık şu kampta sürekli kulağımızın dibinde mızmızlanan biri kalmadı. Ne o Dutch, ağzını bıçak açmıyor mu?”',
    },
    {
      type: 'narration',
      text: 'Dutch vagonun tekerleğinden yavaşça ayrılıp ağır adımlarla çamurdaki cesedin başına yürüdü. Purosu ayağının dibinde sönmüştü. Bir an eğilip yedi yıl önce Chicago yolunda birlikte bu çeteyi kurduğu adamın kanlı yüzüne baktı; yüzünde ne gözyaşı vardı ne de eski sıcaklıktan bir iz. Sadece buz gibi katılaşmış bir inat kalmıştı. Elini uzatıp Hosea’nın açık gözlerini yavaşça kapattı, sonra çamurun içine düşmüş ıslak cep saatini alıp cebine koydu.',
    },
    {
      type: 'dialogue',
      speaker: 'Dutch (27)',
      line: '“Onu böyle bırakmasaydık… diyeceğim geliyor ama hayır. Bizi durdurmaya çalışırken kendini bitirdi. Yıllardır aynı ateşe baktık Hosea… ama senin devrin bu gece bu yağmurda kapandı.”',
    },
    {
      type: 'narration',
      text: 'Ben de kütüğün üstünden ağır ağır kalkıp cesedin öbür yanına geçtim. On dört yaşında sokaktan alınıp bana okuma yazmayı öğreten adama baktım; boğazı yarılmış, ceketi çamura yapışmıştı. İçimde bir sızı aradım ama bulamadım — sadece koca bir hiçlik ve keskin bir soğukluk vardı.',
    },
    {
      type: 'dialogue',
      speaker: 'Arthur (19)',
      line: '“İzleri yağmur temizlemeden şu çamuru örtelim Dutch. Micah, git vagondan küreği getir; şurada çamların dibine gömeceğiz. Gün doğmadan bu sırtı terk etmek zorundayız, artık sadece üç kişiyiz.”',
    },
    {
      type: 'dialogue',
      speaker: 'Micah (22)',
      line: '“İşte benim tanıdığım Morgan. Tek kelime fazla laf yok. Küreği getiriyorum ortak — bundan sonra bu kampta üç silah, tek hedef var.”',
    },
    {
      type: 'dialogue',
      speaker: 'Dutch (27)',
      line: '“Küreği al ve çabuk ol Micah. Ve ikiniz de beni iyi dinleyin: bu gece burada ne yaşandıysa bu toprakta kalacak. Bundan sonra kimse birbirine bıçak çekmeyecek. Artık üç kişiyiz… ve Blackwater’a eskisinden de acımasız ineceğiz.”',
    },
    {
      type: 'narration',
      text: 'Gece yarısından şafağa kadar süren sessiz yağmurun altında Hosea’yı çamların arkasındaki ıslak toprağa gömdük. Geri dönüp kamp ateşinin cılız korlarına baktığımızda boş kalan dördüncü kütük karanlıkta iyice sırıtıyordu — Van der Linde çetesi o gece gerçekten dağılmaya başlamış, geride sadece üç soğuk gölge kalmıştı.',
    },
  ]
);

export const CHAPTER_44_TIME_JUMP: StoryScene = createScene(
  'scene-44-three-years-later',
  'Bölüm 44',
  '19 Ağustos 1885 · Yeni Dönem 1. Gün',
  'Bölüm 44: Üç Yıl Sonra — Paha Biçilemez Üçlü ve Yeni Kanlar',
  'micah',
  'Akşamüstü',
  'Blackwater Güneybatı Sırtları · 1885 Kampı',
  'tense',
  [
    'Aradan neredeyse üç yıl geçti. Takvim 1885 Ağustosunu gösterdiğinde ben artık yirmi iki yaşımdaydım, Dutch otuzuna basmıştı, Micah ise yirmi beşinde eskisinden de hızlı ve acımasızdı. Son üç yıldır batıdaki kanyonlardan demiryolu kasalarına kadar her yolda hep beraberdik; üçümüzün arasındaki o paha biçilemez bağ, barut ve kahkaha içinde çeliğe dönüşmüştü.',
    'Bu üç yıllık ortak yürüyüşte ekibi büyütürken kimseyi kolay içeri almadık. 1883 Kasımında Red Fork tren garında kendi patronunu satıp zırhlı vagon kapısını açan kasa kırıcı Caleb Vance (26), 1884 Haziranında Deadwood yolunda sığır tüccarını vurup şerif telgraf tarifesiyle çıkagelen keskin dilli kumarbaz Clara Boone (24) ve geçen Şubat Bitterroot Geçidi’nde Micah’ın peşinden gelip daha büyük parayı görünce rozetini sobaya atan eski ödül avcısı Silas “Demir” Graves (32) işin içine payları karşılığında alındı.',
    'Altı kişilik yeni kamp eskisinden daha kalabalıktı ama herkes yerini biliyordu: yeni gelen üçlü çıkara ve nakde bağlı soğuk ortaklardı; ateşin tam ortasında sırtını birbirine yaslayan gerçek çekirdek ise üç yıldır ayrılmayan Dutch, Micah ve bendim.',
  ],
  [
    {
      speaker: 'Dutch (30)',
      line: '“Üç yıldır tek bir an bile birbirimizi bırakmadan eyaletleri aştık. Micah’ın hızı, Arthur’un soğukkanlılığı ve benim rotam sayesinde bugün burada eskisinden katbekat güçlüyüz. Şimdi yanımıza üç yeni iş ortağı aldık — kurallarımız basit: işini temiz yapan payını alır.”',
    },
    {
      speaker: 'Micah (25)',
      line: '“Üç kıştır aynı ateşte kahve içip aynı kurşunu sıkıyoruz Morgan, seninle Dutch olmadan bu batıda nefes alınmaz. Şimdi şu yeni gelenlere bakın — biri kasa kırar, biri telgraf çözer, biri iz sürer. Paylarını verelim, gerisini biz üçümüz zaten temizleriz.”',
    },
    {
      speaker: 'Arthur (22)',
      line: '“Bu üç yılda ne yollardan geçtiğimizi ikiniz de biliyorsunuz; Dutch’ın da senin de yerin benim için paha biçilemez Micah. Yeni ortaklara gelince — hepiniz kendi payınız ve bileğiniz için buradasınız, işinizi düzgün yaptığınız sürece kimsenin hakkı yanmaz.”',
    },
    {
      speaker: 'Caleb Vance (26)',
      line: '“Red Fork’ta vagon kapısını açtığım günden beri sizin üçünüzün nasıl tek vücut hareket ettiğini gördüm. Benden kardeşlik beklemediğiniz gibi ben de kasa açarken laf kalabalığı sevmem. Yüzde yirmi payım zamanında yattığı sürece her çelik kapı iki dakikada iner.”',
    },
    {
      speaker: 'Clara Boone (24)',
      line: '“Deadwood’dan beri üç kez şerif telgraflarını önünüze serdim. Sizin üç yıllık dostluğunuza girmek gibi bir derdim yok zaten; ben eşit paya oynarım. Masadaki kâğıda bakın: Blackwater nehir bankası yarın ikindi iki zırhlı sandık indiriyor.”',
    },
    {
      speaker: 'Silas Graves (32)',
      line: '“Bitterroot kulübesinde iki yüz dolarlık ödül kâğıdını sobaya attığımda kiminle yola çıktığımı tartmıştım. Üçünüz sırt sırta dururken kimse kolay lokma değil. Güney sırtlarındaki devriyeleri tek tek çıkardım; yalnız pay gecikirse benim sadakatim de kurşun kadar ağırdır.”',
    },
  ],
  'Üç yıllık ayrılmaz çekirdeğin yanında altı kişilik bu yeni kadroyla Blackwater planına nasıl yön verirsin?',
  [
    {
      id: 'sc44-clara-intel',
      pathLabel: "Clara'nın Yolu",
      label: '“Clara’nın telgraf saatlerini Caleb’ın kasa hesabıyla birleştirip sessizce haritaya dökelim; ikisi önden hazırlığı yapsın.”',
      sublabel: 'Keskin istihbarat ve hesap · Gizlilik +9, Hazırlık +10',
      outcomeProse:
        'Dutch ve Micah’la kısa bir bakışmadan sonra Clara’nın önüne koyduğu telgraf şifrelerini onayladım. Clara masanın üstüne şerif nöbet çizelgesini yayarken Caleb cebinden çıkardığı demiryolu kronometresiyle tahsilat dakikalarını işaretledi.\n\nMicah omzumu sıvazlayıp sırıttı: “Şu kilitçiyle kumarbaz işini iyi biliyor Morgan, bırak yolu onlar temizlesin, kapıyı üçümüz kırarız.” Üç yıllık uyumumuz yeni ortakların soğuk hesabıyla kusursuz bir dişliye dönüştü.',
      journalLine:
        '1885 Ağustosunda Clara’nın istihbaratı ile Caleb’ın kasa hesabını planın önüne koyup altı kişilik ekibe net görev dağıttım.',
      moraleDelta: 5,
      stealthDelta: 9,
      readinessDelta: 10,
      trustTarget: 'clara',
      trustDelta: 2,
    },
    {
      id: 'sc44-dutch-charter',
      pathLabel: "Dutch'ın Yolu",
      label: '“Son üç yılda olduğu gibi direksiyon Dutch’ın elinde; ben ve Micah kanatları tutarız, yeni gelenler sırasını beklesin.”',
      sublabel: 'Çekirdek üçlü iradesi · Moral +10, Hazırlık +8',
      outcomeProse:
        'Dutch memnuniyetle gülümseyip sandığın kapağına vurdu. “Üç senedir bir gün bile şaşmadık Arthur, Micah — bu masanın kalbi biz üçümüzüz,” dedi gür bir sesle.\n\nCaleb başıyla onayladı, Clara soğuk bir tebessümle Winchester’ını dizine yatırdı, Silas ise tek kelime etmeden ateşin kenarındaki odunu karıştırdı. Çekirdek üçlünün ağırlığı kampta tartışmasız hissediliyordu.',
      journalLine:
        'Üç yıllık sarsılmaz bağımızla Dutch’ın liderliğini ve çekirdek üçlünün ağırlığını yeni ortaklara kabul ettirdik.',
      moraleDelta: 10,
      stealthDelta: 2,
      readinessDelta: 8,
      trustTarget: 'dutch',
      trustDelta: 2,
    },
    {
      id: 'sc44-micah-silas',
      pathLabel: "Micah'ın Yolu",
      label: '“Boş konuşmayı kesin; Micah, Dutch ve ben merkeze ineriz, Silas sırtları süpürür, Caleb da arkamızdan kasayı patlatır.”',
      sublabel: 'Tam hız baskın · Hazırlık +13, Gizlilik -6',
      outcomeProse:
        'Micah kahkahayı basıp tabancasını çevirdi: “İşte benim üç yıldır tanıdığım Morgan!” Dutch başıyla gülerek onayladı, Silas ise kanyon ağzına doğru gölgelerin arasına çekilmeye hazırlandı.\n\nClara kaşlarını kaldırıp tüfeğini omzuna astı, Caleb cephane çantasını sırtladı; üç yılın sertliği bütün kampı bir anda hareketlendirdi.',
      journalLine:
        'Micah ve Dutch’la üç yıldır yaptığımız gibi en sert ve doğrudan baskın düzenini kurup yeni ortakları görevlendirdim.',
      moraleDelta: 4,
      stealthDelta: -6,
      readinessDelta: 13,
      trustTarget: 'micah',
      trustDelta: 2,
    },
    {
      id: 'sc44-instinct-audit',
      pathLabel: 'Kendi İçgüdün',
      label: '“Herkesin pay defterini yazalım; eski üçlünün hakkı sabit, yeni gelenler de sahada çıkardığı iş kadar alır.”',
      sublabel: 'Net çıkar ve disiplin · Gizlilik +5, Hazırlık +9',
      outcomeProse:
        'Dutch ile Micah ateşin kenarından gülümseyerek başlarını salladı; üç yılda birbirimizin karakterini ezberlediğimiz için aramızda en ufak bir tereddüt yoktu.\n\nCaleb’ın, Clara’nın ve Silas’ın pay oranlarını tek tek deftere geçirdim; yeni gelenler duygusal vaat değil net rakam gördükleri için o gece herkes işine odaklandı.',
      journalLine:
        '1885 kampında yeni ortakların paylarını soğuk ve net kurallara bağlayıp çekirdek üçlü düzenini korudum.',
      moraleDelta: 6,
      stealthDelta: 5,
      readinessDelta: 9,
      trustTarget: 'caleb',
      trustDelta: 2,
    },
  ],
  [
    {
      type: 'narration',
      text: 'Aradan neredeyse üç yıl geçmişti. Takvim 1885 Ağustosunu gösterdiğinde Blackwater’ın güneybatısındaki rüzgârlı sırtlarda kurulu yeni kamp, eskisinden hem daha kalabalık hem de çok daha sertti. Ben artık yirmi iki yaşımdaydım; omuzlarım daha geniş, bakışlarım daha keskindi. Otuz yaşındaki Dutch siyah paltosunun içinde hâlâ aynı karizmatik ateşle duruyor, yirmi beş yaşındaki Micah ise kemerinde artık iki yerine ağır namlulu üçüncü bir yedek altıpatlar taşıyordu.',
    },
    {
      type: 'narration',
      text: 'Son üç yıldır bir gün bile ayrılmadan hep beraber at sürmüş, güney sınırlarından kuzey demiryollarına kadar sayısız kasayı omuz omuza indirmiştik. Dutch, Micah ve benim aramdaki o paha biçilemez bağ artık kelimelere sığmıyordu; kurşunun altında bile tek bakışla anlaşıyorduk. Ateşin karşı tarafında ise son iki yılda yollardan topladığımız üç sert ve çıkar odaklı yeni ortak vardı: 1883 Kasımında Red Fork tren garında kendi patronunu satıp vagon kapısını açan kasa kırıcı Caleb Vance (26), 1884 Haziranında Deadwood yolundaki bir salonun arka odasında hileci bir sığır tüccarını vurup çaldığı şerif telgraf şifreleriyle gelen Clara Boone (24) ve geçen Şubat Bitterroot Geçidi’nde Micah’ın peşinden gelip daha büyük parayı görünce rozetini sobaya atan otuz iki yaşındaki eski ödül avcısı Silas “Demir” Graves.',
    },
    {
      type: 'dialogue',
      speaker: 'Dutch (30)',
      line: '“Üç yıldır bu üçlü tek bir an bile sendelemeden bütün sınırları aştı. Arthur, Micah ve ben sırt sırta durduğumuz sürece bu batıda bizi devirecek kimse çıkmadı. Şimdi yanımızda üç keskin ortak daha var — kurallarımız açık: herkes payı kadar çalışır, kazancımız da eskisinden büyük olur.”',
    },
    {
      type: 'dialogue',
      speaker: 'Micah (25)',
      line: '“Üç senedir aynı tozda at koşturup aynı ateşi paylaşıyoruz Morgan, Dutch da dahil ikiniz olmadan bu işlerin tadı çıkmazdı. Bak şimdi şu masaya: kilit kıranımız da var, kasaba içinden kâğıt çıkaranımız da, iz sürenimiz de. Biz üçümüz önden yolu açarız, gerisi sadece payını toplar.”',
    },
    {
      type: 'dialogue',
      speaker: 'Arthur (22)',
      line: '“Üç yılda neleri beraber atlattığımızı ikiniz de biliyorsunuz; sizinle omuz omuza yürümek bu dünyada paha biçilemez bir şey. Yeni ortaklarımıza gelince: Caleb, Clara, Silas — sizden sahte kardeşlik istemiyoruz, temiz iş ve zamanında teslimat istiyoruz. Herkes hakkını alır.”',
    },
    {
      type: 'dialogue',
      speaker: 'Caleb Vance (26)',
      line: '“Ben 1883’te Red Fork istasyonunda kendi muhafız şefimin kafasına levyeyi indirirken de duygusal nutuk aramıyordum. Üçünüzün birbirinize nasıl sırt verdiğini iki yıldır bizzat gördüm — bu yüzden hâlâ buradayım. Mühimmatım tam, yüzde yirmi payım eksiksiz olduğu sürece her demir kapıyı iki dakikada açarım.”',
    },
    {
      type: 'dialogue',
      speaker: 'Clara Boone (24)',
      line: '“Deadwood’dan beri size üç kez şerif telgraf tarifesi getirdim. Sizin üç yıllık sarsılmaz bağınıza ortak olmaya çalışmıyorum; ben sadece eşit payıma bakarım. Şimdi taşların üstündeki şu çizelgeye bakın: yarın ikindi Blackwater nehir bankasına iki zırhlı sandık iniyor, bütün saatler elimde.”',
    },
    {
      type: 'narration',
      text: 'Clara katlanmış sarı telgraf kâğıdını ateşin yanındaki düz taşın üstüne bıraktı; parmağındaki siyah barut lekesi gaz lambasının ışığında seçiliyordu. Silas Graves kütükten ağır ağır doğrulup yanık izli yanağını kaşıdı, sonra Micah’la kısa, sert bir bakış attı.',
    },
    {
      type: 'dialogue',
      speaker: 'Silas Graves (32)',
      line: '“Bitterroot kulübesinde seni St. Louis’liye teslim etsem iki yüz dolar alırdım Bell. Ama üçünüzün nasıl iş çevirdiğini görünce rozeti sobaya atıp taraf değiştirdim. Güney sırtlarındaki bütün devriyeleri son altı ayda haritaladım; yeter ki payım gecikmesin.”',
    },
    {
      type: 'dialogue',
      speaker: 'Micah (25)',
      line: '“O kulübede biraz daha yavaş kalsaydın sana o rozeti yedirirdim Graves, yine de iyi karar verdin! Hadi Morgan, Dutch — üç yıl sonra yine Blackwater’ın tepesindeyiz. Yarın ikindi şu bankaya nasıl ineceğimizi gösterelim bunlara.”',
    },
    {
      type: 'narration',
      text: 'Dutch kahkahayla purosunu yaktı, ben de eyer çantamdaki haritayı ateşin ışığına açtım. Karşı tarafta üç soğuk ortak sadece kârını hesaplarken, ateşin bu yakasında üç yıllık sarsılmaz kardeşliğimiz her zamankinden daha güçlü yanıyordu.',
    },
  ]
);
