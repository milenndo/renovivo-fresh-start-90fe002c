import { renovationProject01, type LocalizedCopy, type RoomKey } from "./portfolioProject01";

export { localText } from "./portfolioProject01";
const t = (bg: string, en: string): LocalizedCopy => ({ bg, en });
type RoomStory = [string, string, string, string, string, string];
type ProjectBrief = {
  id: string;
  name: LocalizedCopy;
  typology: LocalizedCopy;
  area: LocalizedCopy;
  intro: LocalizedCopy;
  story: LocalizedCopy;
  materials: LocalizedCopy[];
  rooms: Record<Exclude<RoomKey, "overview">, RoomStory>;
  extraRoom?: { id: "children" | "office"; label: LocalizedCopy; story: RoomStory };
};

// These are proposed design briefs and generated visualizations, never completed
// commissions. Areas describe the brief, not measured client properties.
const briefs: ProjectBrief[] = [
  {
    id: "apartment-01",
    name: t("Двустаен, 73 м²", "A light-filled city apartment"),
    typology: t("Двустаен апартамент", "One-bedroom apartment"),
    area: t("73 м²", "73 m² · design brief"),
    intro: t("Дневна с кухня и маса, спалня и баня. Материали: светъл дъб, топло бяло и маслиненозелен диван.", "A compact home with a shared living space, practical kitchen and room for everyday essentials. Light oak, warm white and an olive accent connect the rooms."),
    story: t("Дневната, кухнята и масата са в една стая. Кухнята е ъглова, масата е до нея, а пътят към балкона е свободен. Същият дъб има и в спалнята, и в антрето.", "The brief starts with a simple question: how can living, cooking and dining share one room without turning it into a passage between furniture? A compact L-shaped kitchen keeps the dining table nearby and leaves a clear route to the balcony. The same light oak continues into the bedroom and entrance."),
    materials: [t("Светъл дъб", "Light oak"), t("Матово топло бяло", "Matte warm white"), t("Маслинен текстил", "Olive upholstery"), t("Светъл гранитогрес и никел", "Light porcelain and nickel")],
    rooms: {
      living: ["Маслинен диван и ниска маса до балкона.", "An olive sofa and low table define a calm living area beside the balcony.", "Пътят към прозореца не трябва да минава между масата и дивана.", "The route to the window must not squeeze between sofa and coffee table.", "Мебелите са до стените, а средата е свободна.", "Keep furniture at the perimeter and preserve a visible, continuous floor."],
      kitchen: ["Ъглова кухня със светъл плот и място за четирима около кръглата маса.", "An L-shaped kitchen with a pale worktop and a round table for four.", "Малкият работен фронт трябва да събере уреди, мивка и достатъчно плот.", "A small working frontage must fit appliances, sink and useful counter space.", "Високите уреди са в края на кухнята, а работното осветление е под горните шкафове.", "Group tall appliances at the end and place task lighting below the wall cabinets."],
      bedroom: ["Светъл гардероб и свободно място от двете страни на леглото.", "Light oak storage, natural linens and accessible space on both sides of the bed.", "Обемът на гардероба не бива да отнема светлината от прозореца.", "The wardrobe must not take daylight away from the room.", "Гардеробът е на една стена, а другите остават свободни.", "Concentrate storage on one wall and keep the other surfaces understated."],
      bathroom: ["Малка баня със стъкло пред душа, окачена тоалетна и дъбов шкаф.", "A compact bathroom with glazed shower, wall-hung toilet and oak vanity.", "В мократа зона трябва да има удобен вход и достъп за почистване.", "The wet area needs practical access and room for cleaning.", "Всичко е по стените и пред мивката остава място да се стои.", "Place fittings along the walls, plan floor falls and keep the space in front of the vanity clear."],
      hall: ["Антре с шкаф за обувки и закачалки.", "A real entrance with shoe storage, coat hooks and a view into the home.", "Входната врата и шкафовете се отварят в ограничена площ.", "The entrance door and storage must open within a small footprint.", "Шкафът е плитък и от същия дъб като в дневната.", "Use shallow storage and the same oak as the living room without enclosing the corridor."],
    },
  },
  {
    id: "apartment-02",
    name: t("Тристаен, 94 м²", "Room for family life"),
    typology: t("Семеен тристаен апартамент", "Two-bedroom family apartment"),
    area: t("94 м²", "94 m² · design brief"),
    intro: t("Дневна с кухня, две спални и повече затворени шкафове. Материали: дъб с топъл цвят и светлозелено.", "A family apartment with a generous shared space, clear circulation and more concealed storage. Muted green and honey oak bring character without decorative excess."),
    story: t("В общата стая има отделно място за хранене, за игра и за диван. Масата е до кухнята, а диванът не е на пътя. Подовете и шкафовете са избрани да се чистят лесно.", "The task is more than creating a large living room. Dinner, play and everyday storage need to coexist without competing. Kitchen and dining form a shared center while the seating stays outside the main route. Entrance and bedroom storage are part of the layout from the start. Durable, easy-care surfaces take priority over showy luxury."),
    materials: [t("Меден дъб", "Honey oak"), t("Приглушено градинско зелено", "Muted sage green"), t("Пясъчен текстил", "Sand upholstery"), t("Светъл терацо ефект", "Pale terrazzo effect")],
    extraRoom: {
      id: "children", label: t("Детска стая", "Child's room"),
      story: ["Светла втора спалня с място за сън, учене и прибиране на играчките.", "A light second bedroom with space to sleep, study and put toys away.", "Стаята трябва да се променя с възрастта, без всеки път да изисква нов ремонт.", "The room needs to adapt as a child grows without requiring another renovation.", "Стените и шкафовете са неутрални, а бюрото може да се смени, когато детето порасне.", "Use a neutral base, a movable desk and closed storage in the apartment's sage-and-oak palette."],
    },
    rooms: {
      living: ["Диван в пясъчен цвят, близо до масата, но встрани от прохода.", "Sand-toned seating connected to dining but outside the main circulation path.", "Едно помещение трябва да побира различни семейни занимания едновременно.", "One room must support different family activities at the same time.", "Зоните се разделят с мебелите и лампите, без нови стени.", "Define zones through furniture and lighting rather than additional walls."],
      kitchen: ["Зелени долни шкафове, горен ред с дървесен декор и фурна под плота.", "Green base cabinets, wood-grain upper cabinets and a built-in oven under the counter.", "Готвенето и движението към масата не трябва да се пресичат пред уредите.", "Cooking and circulation to the table should not cross in front of appliances.", "Проверяваме мястото пред отворените чекмеджета, преди да се поръча кухнята.", "Plan the working triangle and drawer clearances before ordering cabinetry."],
      bedroom: ["Спалня с вградени гардероби и плътни завеси.", "A restful bedroom with concealed storage and soft warm textiles.", "Големият обем за вещи лесно превръща спалнята в склад.", "Generous storage can easily make a bedroom feel like a storeroom.", "Гардеробите са на една стена, а около леглото е свободно.", "Combine wardrobes into one clear frontage and keep the bed area visually light."],
      bathroom: ["Светли плочки и зелен шкаф под мивката.", "Light tiles and a muted green accent connect the bathroom to the shared palette.", "Семейната баня изисква места за вещи без претрупан плот.", "A family bathroom needs storage without a cluttered counter.", "Шкафът е затворен, а нишата в душа е встрани от струята.", "Use enclosed vanity storage and a niche outside the direct shower spray."],
      hall: ["Шкафове, пейка и закачалки до входа.", "Cabinetry, a bench and accessible hooks collect everyday items at the entrance.", "Обувки, чанти и връхни дрехи не трябва да се разпиляват към дневната.", "Shoes, bags and coats should not spread into the living space.", "Има място за сядане, за обувки и за дълги дрехи, без да се стеснява проходът.", "Separate seating, shoe and coat storage while preserving a clear passage."],
    },
  },
  {
    id: "apartment-03",
    name: t("Двустаен, 48 м²", "Small footprint, clear plan"),
    typology: t("Компактен двустаен апартамент", "Compact one-bedroom apartment"),
    area: t("48 м²", "48 m² · design brief"),
    intro: t("Малко жилище с цяла кухня, отделна спалня и материали, които се чистят лесно.", "A compact home with a proper kitchen, separate bedroom and easy-care materials. Every cabinet and circulation route has a specific purpose."),
    story: t("Няма остров и голям диван, за да остане място за движение. Кухнята е на една стена, а малката маса може да се мести. Подът е еднакъв в цялото жилище.", "In a small apartment the scarcest resource is clear space. The layout avoids islands, oversized sofas and decorative partitions. A straight kitchen contains the appliances on one wall, a small table stays movable and light surfaces connect the rooms. The investment brief means practicality and maintenance, not a return guarantee: serviceable details, accessible connections and right-sized furniture."),
    materials: [t("Светъл дъбов декор", "Light oak finish"), t("Матово слонова кост", "Matte ivory"), t("Приглушено синьо", "Dusty blue"), t("Светлосив гранитогрес", "Pale grey porcelain")],
    rooms: {
      living: ["Малък син диван и лека маса, със свободен проход около тях.", "A small blue sofa and light table preserve space around the seating area.", "Обемните мебели биха отнели основния проход в общата стая.", "Oversized furniture would consume the main passage through the shared room.", "Мебелите са малки и на крака, за да се вижда повече от пода.", "Choose compact dimensions and visible floor rather than filling every corner."],
      kitchen: ["Права кухня с мивка, фурна, хладилник и плот за работа.", "A straight kitchen with essential functions, without an island or wasted corners.", "Мивка, фурна, хладилник и подготовка трябва да работят на кратък фронт.", "Sink, oven, fridge and preparation must work along a short frontage.", "Между мивката и котлона има достатъчно плот за рязане.", "Sequence appliances and preserve usable worktop between wet and hot zones."],
      bedroom: ["Малка отделна спалня със светли мебели и вграден гардероб.", "A separate compact bedroom with light furniture and integrated storage.", "Ограничената площ не позволява всички мебели да бъдат свободностоящи.", "The limited footprint cannot accommodate entirely freestanding storage.", "Гардеробът е на една стена и вратите му се отварят, без да опират в леглото.", "Combine storage into one line and check door clearance against the bed."],
      bathroom: ["Малка баня с душ и светли плочки.", "A small shower bathroom with light finishes and accessible fittings.", "Душът трябва да остане удобен без да мокри целия под.", "The shower needs to remain usable without wetting the entire floor.", "Стъклото и наклонът на пода задържат водата в душа.", "A compact glazed screen and correct floor falls define the wet area."],
      hall: ["Плитък шкаф, огледало и закачалки в тесния вход.", "Shallow storage, a mirror and hooks replace bulky cabinetry in the narrow entrance.", "Входната зона е и основен път към останалите помещения.", "The entrance is also the main route to the remaining rooms.", "Шкафът е плитък, а стената с огледалото е осветена.", "Limit cabinet depth and illuminate vertical surfaces."],
    },
  },
  {
    id: "apartment-04",
    name: t("Старо строителство, 81 м²", "A new chapter for an older home"),
    typology: t("Апартамент в тухлена сграда", "Older brick apartment"),
    area: t("81 м²", "81 m² · design brief"),
    intro: t("Идея за основен ремонт: нови тръби и кабели, дъбов паркет рибена кост и цвят на печена глина.", "Retained character with renewed functionality: oak herringbone, warm clay tones and upgraded services within a complete renovation brief."),
    story: t("Дълбоките ниши на прозорците остават, а паркетът е нареден както в старите сгради. Между дневната и кухнята има широк отвор. В такова жилище първо се проверяват подовете, тръбите и кабелите.", "An older brick home need not lose its character to become practical. Deep window reveals and parquet set the direction. A wide opening connects living and kitchen while keeping their roles distinct. Technical investigation comes before finishes: existing substrates and services, leveling and access to concealed connections. Retaining any element is a decision after inspection, never a promise made in advance."),
    materials: [t("Дъбова рибена кост", "Oak herringbone"), t("Топли глинени тонове", "Warm clay tones"), t("Орехови акценти", "Walnut accents"), t("Керамика слонова кост", "Ivory ceramics")],
    rooms: {
      living: ["Кожен диван и дъбов паркет рибена кост.", "A leather sofa and oak parquet emphasize the older home's character.", "Новите мебели трябва да работят с прозорците и съществуващите отвори.", "New furniture needs to work with existing windows and openings.", "Мебелите не закриват прозорците и нишите им.", "Keep architectural lines visible and preserve deep window reveals."],
      kitchen: ["Долни шкафове в цвят теракота и светъл плот. Мивката е на дългата стена.", "Clay-toned fronts and a pale worktop bring contemporary function to the kitchen.", "Старите трасета не винаги съвпадат с желаното място за уредите.", "Existing services do not always match the desired appliance positions.", "Проверяваме къде са тръбите и въздуховодът, преди да се реши кухнята.", "Survey service routes and extraction before fixing the cabinetry design."],
      bedroom: ["Спалня с орехови мебели и плътни завеси.", "Warm linens and walnut details continue the character of the shared rooms.", "Старите стени и подове могат да имат отклонения, важни за мебелите.", "Existing walls and floors may be uneven where cabinetry needs precision.", "Стената се изравнява, преди да се измери гардеробът.", "Plan leveling and installation joints before manufacturing the wardrobe."],
      bathroom: ["Светли плочки с една стена в цвят на глина и малък душ.", "Light ceramics with a clay accent arranged around a compact shower.", "Обновяването на мокрото помещение започва под облицовката.", "Renewing a wet room starts underneath the finish.", "Проверяват се общите тръби, прави се нова хидроизолация и се оставят отвори за достъп.", "Include service-riser checks, new waterproofing and inspection access in the brief."],
      hall: ["Паркет рибена кост и светли врати.", "Herringbone flooring and pale doors connect the entrance to the apartment's character.", "Различните стари нива създават трудни преходи при вратите.", "Different existing floor levels create awkward transitions at doors.", "Височината на подовете се изравнява, преди да се поръчат вратите.", "Coordinate finished floor and door-frame levels before finishing work begins."],
    },
  },
  {
    id: "apartment-05",
    name: t("Тристаен с работна стая, 87 м²", "A home with room to work"),
    typology: t("Тристаен апартамент с работна стая", "Apartment with a separate study"),
    area: t("87 м²", "87 m² · design brief"),
    intro: t("Работна стая, която приема и гости, дневна с кухня и спалня. Материали: светъл дъб и тъмносиво.", "A home where the working day has its own place without taking over the evening. Pale oak, graphite accents and carefully positioned lighting."),
    story: t("Двама души могат да работят едновременно: единият на бюрото в дневната, другият в отделната стая. Там има и диван за гости.", "A workspace is more than a spare corner for a desk. Here it has daylight, suitable outlets and storage for equipment. Living and kitchen remain places to unwind and gather, while the bedroom stays separate from daily tasks. Graphite details connect the palette without making the home feel cold. The construction emphasis is coordinating lighting, power and fitted furniture from the start."),
    materials: [t("Светъл дъб", "Pale oak"), t("Графитени акценти", "Graphite accents"), t("Неутрален текстил", "Neutral textiles"), t("Светъл каменен ефект", "Light stone effect")],
    extraRoom: {
      id: "office", label: t("Работна стая и стая за гости", "Study and guest room"),
      story: ["Отделна стая за работа с врата, която се затваря, и диван за гости.", "A separate room for focused work that can also accommodate a guest.", "Бюрото, техниката и резервното място за спане трябва да работят в малка площ.", "Desk, equipment and guest sleeping space need to coexist in a small room.", "Бюрото е до прозореца, а пред дивана има място да се разпъне.", "Place the desk by daylight, plan outlets and preserve clearance around a compact sofa bed."],
    },
    rooms: {
      living: ["Дневна с второ бюро до прозореца, когато двама работят от вкъщи.", "A living space with a desk near daylight and a comfortable seating zone.", "Мониторът, кабелите и служебните вещи не трябва да превземат стаята.", "A monitor, cables and work items should not take over the room.", "Бюрото е част от шкафа и техниката се прибира вътре след работа.", "Define the workspace with fitted furniture and allow equipment to be put away."],
      kitchen: ["Тъмносиви и дъбови шкафове, светъл плот и малка маса.", "Graphite and oak fronts, a pale worktop and compact dining space.", "Общата зона трябва да остава спокойна и когато кухнята се използва.", "The shared space should remain calm while the kitchen is in use.", "Уредите и шкафовете са в една линия, а под горните шкафове има лампи за работа.", "Organize storage and appliances into a coherent frontage with practical task lighting."],
      bedroom: ["Спалня без бюро, с плътни завеси и гардероб до леглото.", "A bedroom without a workspace, with blackout curtains and integrated storage.", "Границата между работа и почивка лесно изчезва в домашния офис.", "The boundary between work and rest can disappear when working from home.", "Лампите за четене и общата светлина са на отделни ключове.", "Keep work equipment out of the bedroom and plan separate lighting modes."],
      bathroom: ["Плочки с вид на светъл камък, дъбов шкаф и тъмни смесители.", "Light stone-effect surfaces, oak vanity and restrained dark details.", "Контрастните елементи трябва да са практични, не само ефектни на снимка.", "Contrasting fittings should be practical rather than merely photogenic.", "До смесителите има достъп за ремонт, а огледалото е осветено отпред.", "Plan serviceable fittings, neat joints and adequate mirror lighting."],
      hall: ["Затворен гардероб и рафт за ежедневните вещи.", "A closed wardrobe and a place for daily essentials free up the rest of the home.", "Работни чанти и доставки създават безпорядък още при входа.", "Work bags and deliveries create clutter immediately at the entrance.", "Чантите имат свой рафт, шкафовете са плитки и проходът е свободен.", "Provide a dedicated landing zone, shallow cabinetry and clear access to the living room."],
    },
  },
];

export const portfolioProjects = briefs.map((brief, index) => ({
  ...renovationProject01,
  id: brief.id,
  number: String(index + 1).padStart(2, "0"),
  title: brief.name,
  status: t("Интериорни решения", "Interior design"),
  shortTitle: brief.name,
  typology: brief.typology,
  area: brief.area,
  location: t("Градско жилище", "Urban apartment"),
  intro: brief.intro,
  story: brief.story,
  materials: brief.materials,
  rooms: [...renovationProject01.rooms.map((room) => {
    const label = room.id === "kitchen" && brief.id === "apartment-04" ? t("Кухня","Kitchen") : room.label;
    const copy = room.id === "overview" ? undefined : brief.rooms[room.id];
    return {
      ...room,
      label,
      image: `/images/portfolio/${brief.id}/${room.id}.webp`,
      alt: t(`${label.bg} — ${brief.name.bg}`, `${label.en} — ${brief.name.en}`),
      ...(copy ? {
        intro: t(copy[0], copy[1]),
        challenge: t(copy[2], copy[3]),
        approach: t(copy[4], copy[5]),
        // Keep the technical story specific to this brief instead of inheriting
        // material claims from the original apartment.
        details: brief.materials.slice(0, 3),
      } : { intro: brief.intro }),
    };
  }), ...(brief.extraRoom ? [{
    ...renovationProject01.rooms.find(room => room.id === "bedroom")!,
    id: brief.extraRoom.id,
    number: "07",
    label: brief.extraRoom.label,
    heading: brief.extraRoom.label,
    intro: t(brief.extraRoom.story[0], brief.extraRoom.story[1]),
    challenge: t(brief.extraRoom.story[2], brief.extraRoom.story[3]),
    approach: t(brief.extraRoom.story[4], brief.extraRoom.story[5]),
    details: brief.materials.slice(0, 3),
    image: `/images/portfolio/${brief.id}/${brief.extraRoom.id}.webp`,
    alt: t(`${brief.extraRoom.label.bg} — ${brief.name.bg}`, `${brief.extraRoom.label.en} — ${brief.name.en}`),
  }] : [])],
}));

export const getPortfolioProject = (id: string | undefined) => portfolioProjects.find(project => project.id === id);
