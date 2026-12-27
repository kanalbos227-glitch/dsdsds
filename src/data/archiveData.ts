import { MemberId } from '../types/story';

export interface GangHorseLoadout {
  memberId: MemberId;
  ownerName: string;
  horseName: string;
  breed: string;
  coat: string;
  temperament: string;
  primaryWeapon: string;
  signatureGear: string;
  note: string;
  eraStartChapter?: number;
}

export interface IntelLocation {
  id: string;
  name: string;
  direction: string;
  distanceLabel: string;
  danger: 'Düşük' | 'Orta' | 'Yüksek';
  bestWindow: string;
  summary: string;
  hoseaNote: string;
}

export interface CampRuleItem {
  number: string;
  title: string;
  detail: string;
}

export interface HeraldArticle {
  id: string;
  kicker: string;
  headline: string;
  summary: string;
  body: string;
}

export interface SupplyAction {
  key: 'food' | 'ammo' | 'medicine' | 'horseCare';
  label: string;
  cost: number;
  amount: number;
  detail: string;
}

export const SUPPLY_ACTIONS: SupplyAction[] = [
  {
    key: 'food',
    label: 'Kuru Erzak ve Kahve',
    cost: 18,
    amount: 20,
    detail: 'İki haftalık un, kurutulmuş et, fasulye ve kamp kahvesi.',
  },
  {
    key: 'ammo',
    label: 'Mühimmat ve Barut',
    cost: 24,
    amount: 20,
    detail: 'Altıpatlar fişekleri, tüfek kovanları ve temizleme yağı.',
  },
  {
    key: 'medicine',
    label: 'Sargı Bezi ve Tonik',
    cost: 15,
    amount: 22,
    detail: 'Ateşli yaralanma ve soğuk geceler için temel ecza çantası.',
  },
  {
    key: 'horseCare',
    label: 'Nal, Yulaf ve Bakım',
    cost: 12,
    amount: 18,
    detail: 'Dört at için taze yem, yedek nal ve eyer yağı.',
  },
];

export const GANG_HORSES: GangHorseLoadout[] = [
  {
    memberId: 'arthur',
    ownerName: 'Arthur Morgan (19)',
    horseName: 'Boadicea',
    breed: 'Doru Kısrak (Melez)',
    coat: 'Koyu kestane, alnında ince akıtma',
    temperament: 'Sakin, dayanıklı ve uzun yola alışkın',
    primaryWeapon: 'Cattleman Altıpatlar ve kısa kement',
    signatureGear: 'Deri çizim defteri, yağlı çadır paltosu, dürbün',
    note: 'Arthur atını herkesten önce kendisi tımar ediyor; uzun kaçışlarda güvenilir bir adım.',
  },
  {
    memberId: 'dutch',
    ownerName: 'Dutch van der Linde (27)',
    horseName: 'The Count',
    breed: 'Albino Arap (Erken Genç)',
    coat: 'Parlak kır-beyaz, pembe burun',
    temperament: 'Gururlu, hızlı ama gürültüden çabuk irkilir',
    primaryWeapon: 'İşlemeli erken dönem Schofield altıpatlar',
    signatureGear: 'Cep saati, felsefe kitapları, kırmızı ipek fular',
    note: 'Uzak mesafeden kolay fark ediliyor; gece baskınları için fazla parlak bir at.',
  },
  {
    memberId: 'hosea',
    ownerName: 'Hosea Matthews (38)',
    horseName: 'Silver Dollar',
    breed: 'Türkmen',
    coat: 'Gümüşi doru',
    temperament: 'Ağırbaşlı, sessiz ve deneyimli',
    primaryWeapon: 'Kısa namlulu çifte av tüfeği',
    signatureGear: 'Blackwater harita taslakları, deri hesap defteri, büyüteç',
    note: 'Tek bir ıslıkla durup bekler; kalabalık kasaba sokaklarında ürkmez.',
  },
  {
    memberId: 'micah',
    ownerName: 'Micah Bell (22)',
    horseName: 'Baylock',
    breed: 'Missouri Fox Trotter',
    coat: 'Kara-kır alaca',
    temperament: 'Hırçın, sabırsız ve çabuk parlayan',
    primaryWeapon: 'İki adet hızlı çekim altıpatlar',
    signatureGear: 'Çapraz deri fişeklik, bileme taşı, yedek bıçak',
    note: 'Diğer atlardan uzak bağlanıyor; yaklaşıldığında huysuzlanıp kişniyor.',
  },
  {
    memberId: 'caleb',
    ownerName: 'Caleb Vance (26)',
    horseName: 'Cinder',
    breed: 'Appaloosa',
    coat: 'Küllü kahve benekli, siyah yele',
    temperament: 'Ağır yük taşıyabilen, ürkmeyen soğuk mizaçlı at',
    primaryWeapon: 'Kısa namlulu karabina ve çelik kasa levyesi',
    signatureGear: 'Çift sıra maymuncuk takımı, cep kronometresi, demiryolu anahtarı',
    note: 'Ağır demir kasa sandıklarını sırtında kilometrelerce taşıyacak kadar güçlü.',
    eraStartChapter: 44,
  },
  {
    memberId: 'clara',
    ownerName: 'Clara Boone (24)',
    horseName: 'Duchess',
    breed: 'Siyah Morgan',
    coat: 'Parlak kuzguni siyah',
    temperament: 'Çevik, dar sokaklara ve ani dönüşlere alışık',
    primaryWeapon: 'Winchester 1873 levye mekanizmalı tüfek ve gizli cep altıpatları',
    signatureGear: 'İşaretli iskambil destesi, şerif telgraf kod çizelgesi, dürbün',
    note: 'Clara atının koşumlarına gizli bıçak ve mühimmat cebi diktirmiştir.',
    eraStartChapter: 44,
  },
  {
    memberId: 'silas',
    ownerName: 'Silas Graves (32)',
    horseName: 'Goliath',
    breed: 'Demir Kır Mustang',
    coat: 'Yara izli koyu kurşuni kır',
    temperament: 'Saldırgan, yabancı kokuya hırlayan dağ atı',
    primaryWeapon: 'Ağır kalibreli Henry tüfeği ve geniş ağızlı av bıçağı',
    signatureGear: 'Çifte fişek kemeri, kan izi takip feneri, eritilmiş eski ödül rozeti',
    note: 'Yüksek geçitlerde nal sesini neredeyse hiç duyurmayan dayanıklı bir dağ atı.',
    eraStartChapter: 44,
  },
];

export function getVisibleHorses(era1885Reached: boolean, hoseaDeceased: boolean): GangHorseLoadout[] {
  return GANG_HORSES.filter((item) => {
    if (item.eraStartChapter && !era1885Reached) return false;
    if (era1885Reached && hoseaDeceased && item.memberId === 'hosea') return false;
    return true;
  }).map((item) => {
    if (!era1885Reached) return item;
    if (item.memberId === 'arthur') return { ...item, ownerName: 'Arthur Morgan (22)' };
    if (item.memberId === 'dutch') return { ...item, ownerName: 'Dutch van der Linde (30)' };
    if (item.memberId === 'micah') return { ...item, ownerName: 'Micah Bell (25)' };
    return item;
  });
}

export const INTEL_LOCATIONS: IntelLocation[] = [
  {
    id: 'loc-camp-ridge',
    name: 'Kuzey Çam Sırtı (Kamp)',
    direction: 'Kuzeybatı',
    distanceLabel: '0 mil',
    danger: 'Düşük',
    bestWindow: 'Tüm gün sakin',
    summary:
      'Blackwater’ı uzaktan gören yüksek kayalık bölge. Dumanı küçük tutulduğu sürece vadideki devriyeler fark etmiyor.',
    hoseaNote: 'Şimdilik en güvenli noktamız burası; atları çamların arkasında tutmaya devam edelim.',
  },
  {
    id: 'loc-ferry-dock',
    name: 'Blackwater Vapur İskelesi',
    direction: 'Güneydoğu',
    distanceLabel: '3,4 mil',
    danger: 'Yüksek',
    bestWindow: 'Sisli şafak (04:30 – 06:00)',
    summary:
      'Nehir ticaretinin kalbi. Haftada iki kez yüklü para sandıkları ve posta çuvalları bu iskeleden indiriliyor.',
    hoseaNote: 'En büyük kazanç burada ama şerifin adamları iskele girişini sürekli kesiyor.',
  },
  {
    id: 'loc-bank-vault',
    name: 'Blackwater Kasaba Bankası',
    direction: 'Doğu Merkez',
    distanceLabel: '3,1 mil',
    danger: 'Yüksek',
    bestWindow: 'Hafta içi kapanış öncesi',
    summary:
      'Tuğladan yapılmış sağlam yapı. Arka sokaktan dar bir yük kapısı açılıyor; gündüz kalabalığı çıkışları daraltıyor.',
    hoseaNote: 'Silahsız keşif yapılmadan yanına bile yaklaşılmaması gerekir.',
  },
  {
    id: 'loc-merchant-depot',
    name: 'Tüccar Deposu ve Nalband',
    direction: 'Güney',
    distanceLabel: '2,8 mil',
    danger: 'Orta',
    bestWindow: 'Pazar ikindisi',
    summary:
      'Kumaş, kahve ve yedek nal satılan sessiz arka cadde. Dışarıdan gelenler burada kolay kolay sorgulanmıyor.',
    hoseaNote: 'Arthur’un kılık değiştirmeden ihtiyaç alışverişi yapabileceği en rahat yer.',
  },
  {
    id: 'loc-stage-bridge',
    name: 'Eski Ahşap Posta Köprüsü',
    direction: 'Batı',
    distanceLabel: '4,2 mil',
    danger: 'Orta',
    bestWindow: 'Yağmurlu gece',
    summary:
      'Nehir kolunu geçen tek geniş köprü. Micah’ın bahsettiği posta arabaları buradan yavaşlayarak geçiyor.',
    hoseaNote: 'Çatışma çıkarsa kaçış hattını tıkayabilir; tek yönlü bir darboğaz.',
  },
];

export const CAMP_RULES: CampRuleItem[] = [
  {
    number: '01',
    title: 'Kampta Ateş Küçük Yanar',
    detail: 'Duman gündüz gökyüzüne yükselmeyecek, gece fenerler çadırların önünde asılı durmayacak.',
  },
  {
    number: '02',
    title: 'Herkes Kazancını Paylaşır',
    detail: 'Yoldan gelen para veya erzak doğrudan ortak kasaya girer; kimse gizli pay ayırmaz.',
  },
  {
    number: '03',
    title: 'Gereksiz Silah Sesi Yok',
    detail: 'Blackwater öncesi küçük kavgalara girilmez. Adımız duyulursa dinlenme aşaması bozulur.',
  },
  {
    number: '04',
    title: 'Nöbet Saatinde Uyku Yok',
    detail: 'Gece nöbeti değişirken nöbetçi devretmeden battaniyesine dönmez.',
  },
  {
    number: '05',
    title: 'Ortak Karar, Ortak Kaçış',
    detail: 'Dutch ve Hosea’nın haberi olmadan kimse kasaba merkezinde kendi başına iş çevirmez.',
  },
];

export const HERALD_ARTICLES: HeraldArticle[] = [
  {
    id: 'art-ferry',
    kicker: 'Nehir Ticareti · 14 Ekim 1882',
    headline: 'Blackwater İskelesinde Yük Rekoru: Yeni Para Nakliyesi Başladı',
    summary:
      'Buharlı gemi hattı, haftalık bordro ve tüccar altınlarının taşınmasını sonbahar sonuna kadar iki katına çıkardı.',
    body: 'Kasaba meclisi, artan vapur trafiği sebebiyle iskele çevresindeki gece devriyelerini güçlendirme kararı aldı. Kıyı tüccarları sevkiyatların yalnızca sabah sisinde değil, yağmurlu akşamlarda da yapılacağını bildirdi.',
  },
  {
    id: 'art-rail',
    kicker: 'Batı Hattı',
    headline: 'Demiryolu Mühendisleri Büyük Ova Sınırında Ölçüme Başladı',
    summary:
      'Yeni hat planları bölgedeki posta arabası güzergahlarını yeniden şekillendiriyor.',
    body: 'Eski ahşap köprünün yük taşımakta yetersiz kalması üzerine mühendisler batı sırtlarında iki haftalık haritalama çalışması yürütecek. Yolculara ana yolu kullanmaları tavsiye edildi.',
  },
  {
    id: 'art-weather',
    kicker: 'Hava ve Bölge Notu',
    headline: 'Nehir Kıyısında Yoğun Sonbahar Sisi Bekleniyor',
    summary:
      'Önümüzdeki beş gece boyunca görüş mesafesi otuz adımın altına düşebilir.',
    body: 'Rüzgar kuzeyden eseceği için yüksek kayalıklarda gece soğuğu sertleşecek; kampçıların ve sürücülerin yola çıkmadan önce yedek erzak bulundurması öneriliyor.',
  },
];
