import prices from '@/content/blog-2026/remont-ceni.md?raw';
import bathroom from '@/content/blog-2026/banya.md?raw';
import olderBuildings from '@/content/blog-2026/staro-stroitelstvo.md?raw';
import preparation from '@/content/blog-2026/podgotovka.md?raw';
import plaster from '@/content/blog-2026/shpaklovka.md?raw';

const articles = [
  {
    slug: 'osnoven-remont-apartament-sofia-ceni-2026',
    title: 'От какво зависи цената на основен ремонт на апартамент в София',
    meta_title: 'Цена на основен ремонт в София: от какво зависи | Renovivo',
    excerpt: 'Състоянието, обхватът и материалите определят цената на основния ремонт. Вижте какво да поискате в офертата, за да сравнявате еднакви неща.',
    category: 'Бюджет', tags: ['ремонт на апартамент', 'оферта', 'София', 'бюджет'],
    image_url: '/images/blog/2026/remont-ceni.webp',
    image_alt: 'Подготвен за довършване апартамент с материали и работна маса', content: prices,
  },
  {
    slug: 'remont-banya-stapki-vik-hidroizolatsiya',
    title: 'Ремонт на баня стъпка по стъпка',
    meta_title: 'Ремонт на баня: ВиК и хидроизолация | Renovivo',
    excerpt: 'Редът на работа в банята: разпределение, тръби, наклони, хидроизолация и плочки. Какво да проверите на всеки етап, докато още се вижда.',
    category: 'Бани', tags: ['ремонт на баня', 'хидроизолация', 'ВиК', 'София'],
    image_url: '/images/blog/2026/banya.webp',
    image_alt: 'Баня с подготвена хидроизолация преди полагане на плочки', content: bathroom,
  },
  {
    slug: 'remont-staro-stroitelstvo-panel-epk-sofia',
    title: 'Ремонт на стар апартамент: какво да проверите в панел и ЕПК',
    meta_title: 'Ремонт на панел и ЕПК: какво да проверите | Renovivo',
    excerpt: 'Носещи стени, стари тръби и кабели, влага и слаби замазки. Вижте какво да огледате, преди да купите или ремонтирате.',
    category: 'Планиране', tags: ['старо строителство', 'панел', 'ЕПК', 'София'],
    image_url: '/images/blog/2026/staro-stroitelstvo.webp',
    image_alt: 'Стар апартамент преди ремонт с износен паркет и стари покрития', content: olderBuildings,
  },
  {
    slug: 'podgotovka-zhilishte-remont-cheklist',
    title: 'Как да подготвите жилището за ремонт',
    meta_title: 'Как да подготвите жилището за ремонт | Renovivo',
    excerpt: 'Списък за собственици: какво да решите, какво да изнесете, как да защитите пода и асансьора и какво да уговорите със съседите.',
    category: 'Планиране', tags: ['подготовка за ремонт', 'чеклист', 'ремонт', 'София'],
    image_url: '/images/blog/2026/podgotovka.webp',
    image_alt: 'Жилище с опаковани мебели и защитен под преди ремонт', content: preparation,
  },
  {
    slug: 'shpaklovka-izravnyavane-steni-kachestvo',
    title: 'Как да проверите шпакловката преди боядисване',
    meta_title: 'Как да проверите шпакловката | Renovivo',
    excerpt: 'Защо вълните се виждат вечер, какво означават Q1–Q4 и какво да огледате, преди майсторите да боядисат.',
    category: 'Стени и тавани', tags: ['шпакловка', 'изравняване на стени', 'Q4', 'довършителни работи'],
    image_url: '/images/blog/2026/shpaklovka.webp',
    image_alt: 'Фино шпаклована стена и прозоречен откос при странична дневна светлина', content: plaster,
  },
];

export const renovationPosts2026 = articles.map((post, index) => ({
  ...post,
  id: `renovivo-editorial-2026-${index + 1}`,
  author: 'Екипът на Renovivo',
  meta_description: post.excerpt,
  reading_time: Math.max(3, Math.ceil(post.content.split(/\s+/).length / 180)),
  created_at: `2026-11-12T08:0${4 - index}:00+02:00`,
  updated_at: '2026-12-27T08:00:00+02:00',
  is_published: true,
  image_caption: 'Илюстрация. Не показва изпълнен обект.',
}));

export const findRenovationPost = (slug?: string) => renovationPosts2026.find(post => post.slug === slug);
