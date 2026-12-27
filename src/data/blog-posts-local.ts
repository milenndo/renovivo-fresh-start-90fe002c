import type { Language } from '@/contexts/LanguageContext';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  reading_time: number;
  meta_title: string;
  meta_description: string;
  created_at: string;
  updated_at?: string;
}

// Bulgarian version
const planningRenovationPostBG: BlogPost = {
  id: 'planning-renovation-2026',
  title: 'Как да планирате ремонт на апартамент: осем стъпки',
  slug: 'kak-da-planirate-remont-step-by-step-2026',
  excerpt: 'Какво да решите преди къртенето, в какъв ред и с кого. Кратък план от първия оглед до предаването на ключа.',
  content: `Добрият план отговаря на четири въпроса, преди да започне къртенето: какво ще правите във всяка стая, къде ще стоят мебелите, колко работа има и в какъв ред ще се свърши. Следвайте стъпките по реда им.
## 1. Запишете какво не ви е удобно
Минете през всяка стая и опишете какво ви пречи днес. „Няма къде да оставим количката“ е по-полезно от „искаме модерно антре“. Отбележете колко души живеят в дома, кой работи от вкъщи и какво ще се промени в следващите пет години.
## 2. Поканете специалист на оглед
Огледът показва състоянието на тръбите, кабелите, подовете и стените. В старо жилище се търсят следи от теч и слаба замазка. В ново се сравнява какво е изпълнил строителят и какво пише в договора.
Ако искате да махнете или пробиете стена, първо питайте конструктор.
## 3. Направете разпределение с мебели
Начертайте стаите с мебелите в реален размер. Проверете дали може да се мине покрай изтеглен стол и отворен шкаф. Чак след това решавайте къде да са контактите, лампите и тръбите.
## 4. Изберете това, което влиза в стената и пода
Някои неща се избират рано, защото от тях зависят тръбите и нивата:
- вградено казанче, сифон и смесители;
- уреди за кухнята;
- климатик и отопление;
- вид и дебелина на пода;
- скрити врати и корнизи за завеси;
- скрито осветление.
Цветът на боята може да почака.
## 5. Поискайте сметка с количества
Количествено-стойностната сметка, или КСС, е списък на всички работи с количество и цена за единица. Тя ви позволява да сравните две оферти ред по ред. Вижте [как да сравните оферти за ремонт](/blog/sravnenie-na-oferti).
Отделете и резерв за проблеми, които се виждат едва след къртенето. Колко да е, решете след огледа.
## 6. Съгласувайте реда на работа
Обичайният ред е:
1. Защита, къртене и извозване.
2. Нови стени, тръби и кабели.
3. Снимки и проверка на инсталациите.
4. Мазилки, замазки и хидроизолация.
5. Плочки, шпакловка и първа боя.
6. Подове, врати и последна боя.
7. Кухня, шкафове, лампи и санитария.
Някои работи се застъпват. Замазката обаче трябва да изсъхне, преди да се положи паркет, и това време не може да се съкрати с повече хора.
## 7. Уговорете как се вземат решения
Определете по един човек от двете страни. Запишете как ще получавате новини, кога се плаща и как се одобрява допълнителна работа. Добра практика е всяка промяна да има описание, цена и отражение върху срока, преди да започне.
## 8. Планирайте предаването
Уговорете предварително какво ще проверите накрая: наклона в банята, вратите, контактите, стените на дневна и вечерна светлина. Поискайте снимки на скритите тръби и кабели, протоколите и гаранцията.
## Кратък списък преди старта
- Одобрен план с мебели.
- Избрани уреди, санитария и подове.
- Сметка с количества и подписан договор.
- Ред на работа и дати за доставките.
- Уведомени съседи и уговорен достъп.
За мебелите, защитата и достъпа вижте [как да подготвите жилището за ремонт](/blog/podgotovka-zhilishte-remont-cheklist).`,
  category: 'Планиране',
  tags: ['планиране на ремонт', 'ремонт на апартамент', 'ред на работа'],
  author: 'Renovivo',
  reading_time: 5,
  meta_title: 'Как да планирате ремонт на апартамент: 8 стъпки | Renovivo',
  meta_description: 'Осем стъпки преди ремонта: оглед, разпределение с мебели, избор на оборудване, сметка с количества, ред на работа и предаване.',
  created_at: '2026-01-15T08:00:00+02:00',
  updated_at: '2026-12-27T08:00:00+02:00',
};

// English version
const planningRenovationPostEN: BlogPost = {
  id: 'planning-renovation-2026',
  title: 'How to Plan an Apartment Renovation in Eight Steps',
  slug: 'kak-da-planirate-remont-step-by-step-2026',
  excerpt: 'What to decide before demolition, in what order and with whom.',
  content: `A good plan answers four questions before demolition: what happens in each room, where the furniture goes, how much work there is and in what order it is done.
## 1. Write down what does not work today
Walk through every room and note the problem. "There is nowhere to leave the pushchair" is more useful than "we want a modern hallway".
## 2. Arrange a site survey
A survey shows the condition of pipes, wiring, floors and walls. Ask a structural engineer before removing or cutting a wall.
## 3. Draw the layout with furniture
Use real sizes. Check that you can pass a pulled-out chair and an open wardrobe. Then place sockets, lights and pipes.
## 4. Choose what goes inside walls and floors
Select the cistern, drain, mixers, kitchen appliances, heating and floor thickness early. Paint colours can wait.
## 5. Ask for a bill of quantities
It lists every job with a quantity and a unit price, so you can compare offers line by line. Keep a reserve for problems found after demolition.
## 6. Agree the order of work
Demolition, new walls and services, photos and tests, plaster and screed, waterproofing, tiles, first coat of paint, floors, doors, final paint, furniture and fittings.
## 7. Agree how decisions are made
Name one person on each side. Every change should have a description, a price and an effect on the schedule before work starts.
## 8. Plan the handover
Check slopes, doors, sockets and walls in daylight and in the evening. Ask for photos of hidden pipes and cables, test reports and the warranty.`,
  category: 'planning',
  tags: ['renovation planning', 'apartment renovation'],
  author: 'Renovivo',
  reading_time: 3,
  meta_title: 'How to Plan an Apartment Renovation | Renovivo',
  meta_description: 'Eight steps before a renovation: survey, layout, equipment, quantities, order of work and handover.',
  created_at: '2026-01-15T08:00:00+02:00',
  updated_at: '2026-12-27T08:00:00+02:00',
};

const microcementPostBG: BlogPost = {
  id: 'microcement-bath-2026',
  title: 'Микроцимент в банята: кога да го изберете',
  slug: 'mikrociment-moderno-reshenie-steni-podove',
  excerpt: 'Какво има под микроцимента, хлъзга ли се, може ли върху стари плочки и кога плочките са по-добрият избор.',
  content: `Микроциментът е подходящ за баня, ако искате стени и под без фуги и основата е здрава и суха. Той е тънък слой от 2 до 4 мм върху това, което вече е направено. Не изправя крива стена и не замества хидроизолацията.
## Кога да го изберете
- Правите банята изцяло и под покритието ще има нова хидроизолация.
- Искате един материал по пода, стените и нишата.
- Приемате леки преливания в цвета и следи от ръчна работа.
- Готови сте да почиствате с мек препарат.
## Кога плочките са по-добри
- Имате нужда от най-лесната поддръжка.
- Искате при удар да смените само едно парче.
- Банята е без вентилация и стои дълго мокра.
- Основата се движи или има влага, която идва отвътре.
## Какво има под него
В банята редът на слоевете е важен:
1. Здрава замазка с наклон към сифона.
2. Хидроизолация по пода и в душа, с ленти в ъглите.
3. Грунд и мрежа срещу пукнатини.
4. Основни слоеве за здравина.
5. Два тънки слоя за цвят и рисунък.
6. Защитен лак на няколко ръце.
Самият микроцимент поема вода. Лакът отгоре я спира, а хидроизолацията отдолу пази, ако лакът някога се нарани.
## Може ли върху старите плочки
Да, ако са здраво залепени. Почукайте по тях. Кух звук означава, че плочката трябва да се свали. Фугите се запълват и се покриват с мрежа, за да не се очертаят. Помислете обаче за тръбите. Ако са стари, по-разумно е да се смени всичко наведнъж.
## Хлъзга ли се
Гладкият лак се хлъзга, когато е мокър. За пода на душа се избира лак против плъзгане. По-грапавата повърхност обаче задържа повече замърсявания, затова изберете по мостра.
## Кога може да се ползва
Topciment посочва леко стъпване два дни след лака, нормално ходене след седмица и пълна якост след около месец. През първите седмици не оставяйте мокри кърпи и постелки върху пода. Точният срок зависи от продукта и температурата.
## Как се поддържа
- Вода и неутрален сапун.
- Без белина, амоняк и препарати срещу котлен камък.
- Боята за коса и козметиката се избърсват веднага.
- Когато лакът се износи, се нанася нов слой.
## Какво да попитате изпълнителя
- Ще видя ли мостра с истинския цвят и лак?
- Каква хидроизолация ще има отдолу?
- Как се решават ъглите, сифонът и вратата?
- Как се поправя драскотина и какво покрива гаранцията?
Вижте [всичко за микроцимента](/services/microcement): слоеве, етапи, цветове и какво получавате накрая. Дебелините и сроковете са по техническите указания на [Topciment](https://www.topciment.com/en/microcement).`,
  category: 'Бани',
  tags: ['микроцимент баня', 'ремонт на баня', 'баня без фуги'],
  author: 'Renovivo',
  reading_time: 4,
  meta_title: 'Микроцимент в банята: кога да го изберете | Renovivo',
  meta_description: 'Кога микроциментът е подходящ за баня, какви слоеве има под него, може ли върху стари плочки и как се поддържа.',
  created_at: '2026-01-15T08:00:00+02:00',
  updated_at: '2026-12-27T08:00:00+02:00',
};

const microcementPostEN: BlogPost = {
  id: 'microcement-bath-2026',
  title: 'Microcement in the Bathroom: When to Choose It',
  slug: 'mikrociment-moderno-reshenie-steni-podove',
  excerpt: 'What lies under microcement, how to look after it and when tiles are the better choice.',
  content: `Microcement suits a bathroom if you want walls and floor without joints and the base is sound and dry. It is a 2 to 4 mm layer. It does not straighten a wall and does not replace waterproofing.
## When to choose it
- The bathroom is being fully renovated, with new waterproofing underneath.
- You want one material on the floor, walls and niche.
- You accept slight variation in colour from hand application.
## When tiles are better
- You want the easiest maintenance.
- You want to replace a single damaged piece.
- The base moves or holds moisture.
## What is underneath
1. A sound screed with a slope to the drain.
2. Waterproofing with tapes in the corners.
3. Primer and mesh.
4. Base coats.
5. Two thin finish coats.
6. Several coats of protective sealer.
## Care
Use water and neutral soap. Avoid bleach, ammonia and descalers. The sealer can be renewed when it wears.
Thickness and drying times follow the technical guidance of [Topciment](https://www.topciment.com/en/microcement).`,
  category: 'bathrooms',
  tags: ['microcement bathroom', 'bathroom renovation'],
  author: 'Renovivo',
  reading_time: 3,
  meta_title: 'Microcement in the Bathroom | Renovivo',
  meta_description: 'When microcement suits a bathroom, what layers lie beneath it and how to look after it.',
  created_at: '2026-01-15T08:00:00+02:00',
  updated_at: '2026-12-27T08:00:00+02:00',
};

// Export functions to get posts by language
export const getPlanningRenovationPost = (language: Language): BlogPost => {
  return language === 'bg' ? planningRenovationPostBG : planningRenovationPostEN;
};

export const getMicrocementPost = (language: Language): BlogPost => {
  return language === 'bg' ? microcementPostBG : microcementPostEN;
};

// Legacy exports for backward compatibility
export const planningRenovationPost = planningRenovationPostBG;
export const microcementPost = microcementPostBG;
