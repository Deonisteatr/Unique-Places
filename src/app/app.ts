import { Component, computed, effect, input, signal } from '@angular/core';
import { Card } from './cards/card';
import { Category } from './cards/category';
import { PlaceCard } from './cards/place-card/place-card';
import { FavoritesPlaces } from './favorites-places';
import { PlaceDetails } from './cards/place-details/place-details';
import { CardCategoriesPipe } from './pipes/card-categories-pipe';
import { TooltipDirective } from './shared/ui/tooltip';

@Component({
  imports: [PlaceCard, PlaceDetails, CardCategoriesPipe, TooltipDirective],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  buttonsCategories = signal<Category[]>([
    {
      id: 1,
      name: null,
      alias: 'all',
      type: 'button',
      isActive: true,
    },
    {
      id: 2,
      name: 'hotel',
      alias: 'hotel',
      type: 'button',
      isActive: false,
    },
    {
      id: 3,
      name: 'restaurant',
      alias: 'restaurant',
      type: 'button',
      isActive: false,
    },
    {
      id: 4,
      name: 'entertainment',
      alias: 'entertainment',
      type: 'button',
      isActive: false,
    },
    {
      id: 5,
      name: 'nature',
      alias: 'nature',
      type: 'button',
      isActive: false,
    },
    {
      id: 6,
      name: 'culture',
      alias: 'culture',
      type: 'button',
      isActive: false,
    },
    {
      id: 7,
      name: 'architecture',
      alias: 'architecture',
      type: 'button',
      isActive: false,
    },
    {
      id: 8,
      name: 'spa',
      alias: 'spa',
      type: 'button',
      isActive: false,
    },
  ]);
  cards = signal<Card[]>([
    {
      id: 1,
      imageUrl: 'images/png/card-1.png',
      name: 'Aegean Hideaway',
      category: 'hotel',
      city: 'Имеровигли,',
      country: ' Греция',
      rating: 5.0,
      priceLevel: 3,
      tags: [
        { tagId: 1, tag: 'Скала' },
        { tagId: 2, tag: 'Панорамный вид' },
        { tagId: 3, tag: 'Тихое место' },
      ],
      badge: '18+',
      shortDescription:
        'Отель, высеченный прямо в скале над морем, где из каждого номера открывается панорамный ' +
        'вид на бескрайний горизонт. Пространство словно становится частью природного ландшафта, ' +
        'а мягкий свет и натуральные материалы ',
      description:
        'Отель, высеченный прямо в скале над морем, где из каждого номера ' +
        'открывается панорамный вид на бескрайний горизонт. Пространство словно становится частью' +
        'природного ландшафта, а мягкий свет и натуральные материалы создают ощущение тепла и' +
        'уединения. Здесь легко замедлиться: просыпаться под шум волн, наблюдать, как солнце меняет' +
        'оттенки моря, и провожать день, никуда не спеша. Плавные линии интерьера повторяют' +
        'очертания скалы, а светлые ткани и фактура камня подчеркивают красоту простых деталей.' +
        'Утро располагает к неспешному кофе с видом на море, день — к отдыху в прохладе номера,' +
        'а вечер — к долгим разговорам на закате. Место для тех, кто хочет побыть вдвоем или наедине' +
        'с собой, отвлечься от повседневных забот и почувствовать спокойный ритм островной жизни.',
      isPublished: true,
      favorites: false,
    },
    {
      id: 2,
      imageUrl: 'images/png/card-2.png',
      name: 'Aqua Vista',
      category: 'restaurant',
      city: 'Мале,',
      country: ' Мальдивы',
      rating: 4.9,
      priceLevel: 2,
      tags: [
        { tagId: 4, tag: 'Под водой' },
        { tagId: 5, tag: 'Вид на рыб' },
      ],
      badge: null,
      shortDescription:
        'Ресторан на глубине 5 метров под водой с панорамным видом на бескрайний океан и его обитателей. ' +
        'Огромные стеклянные стены создают ощущение полного погружения: вокруг проплывают тропические ' +
        'рыбы, а солнечные лучи',
      description:
        'Ресторан на глубине 5 метров под водой с панорамным видом на бескрайний океан и ' +
        'его обитателей. Огромные стеклянные стены создают ощущение полного погружения: вокруг ' +
        'проплывают тропические рыбы, а солнечные лучи проникают сквозь толщу воды, рисуя подвижные ' +
        'узоры на столах и полу.В меню — свежие морепродукты, авторские блюда с тропическими акцентами ' +
        'и лёгкие десерты. Мягкий свет и лаконичный интерьер позволяют сосредоточиться на главном: ' +
        'вкусе, разговоре и океане за стеклом. Здесь хочется задержаться, чтобы попробовать ещё одно ' +
        'блюдо и проводить взглядом ската, плавно скользящего над головой. К вечеру пространство ' +
        'наполняется глубокими синими оттенками. За панорамными окнами постепенно темнеет, и ужин ' +
        'становится особенно камерным — будь то романтическое свидание, встреча с близкими или вечер ' +
        'наедине с океаном.',
      isPublished: true,
      favorites: false,
    },
    {
      id: 3,
      imageUrl: 'images/png/card-3.png',
      name: 'Mist Springs',
      category: 'spa',
      city: 'Хаконе,',
      country: ' Япония',
      rating: 4.7,
      priceLevel: 2,
      tags: [
        { tagId: 6, tag: 'Лес' },
        { tagId: 7, tag: 'Горячие источники' },
        { tagId: 8, tag: 'Туман' },
        { tagId: 9, tag: 'Природные бассейны' },
      ],
      badge: '18+',
      shortDescription:
        'Уединённый термальный комплекс среди горного леса, где природные бассейны растворяются в ' +
        'утреннем тумане. Природные горячие источники',
      description:
        'Уединённый термальный комплекс среди горного леса, где природные бассейны растворяются в ' +
        'утреннем тумане.\n\n' +
        'Природные горячие источники каскадом спускаются по склону, окружённому ' +
        'густой зеленью и скалами. Здесь можно провести несколько часов в тёплой воде, наслаждаясь ' +
        'тишиной, прохладным горным воздухом и шумом небольших водопадов.\n\n' +
        'Пространство дополнено ' +
        'уютными зонами отдыха, органично вписанными в окружающий пейзаж.',
      isPublished: true,
      favorites: false,
    },
    {
      id: 4,
      imageUrl: 'images/png/card-4.png',
      name: 'Skyline Cinema',
      category: 'entertainment',
      city: 'Дубай,',
      country: ' ОАЭ',
      rating: 4.4,
      priceLevel: 1,
      tags: [
        { tagId: 10, tag: 'На крыше' },
        { tagId: 11, tag: 'Вид на город' },
      ],
      badge: null,
      shortDescription:
        'Кинотеатр на крыше небоскрёба, где фильмы смотрят под открытым небом на фоне сияющей панорамы ' +
        'ночного города. ',
      description:
        'Кинотеатр на крыше небоскрёба, где фильмы смотрят под открытым небом на фоне сияющей панорамы ' +
        'ночного города. Вместо привычных кресел здесь расположены широкие диваны с подушками и ' +
        'небольшими столиками. Между рядами горят фонари, а стеклянное ограждение позволяет любоваться ' +
        'городом с любого места. Звук передаётся в беспроводные наушники, чтобы ничто не отвлекало от ' +
        'фильма. В программе — любимая классика, романтические комедии и тематические киновечера. ' +
        'До начала сеанса можно заказать прохладительные напитки и попкорн, устроиться поудобнее и ' +
        'застать последние краски заката.',
      isPublished: true,
      favorites: false,
    },
    {
      id: 5,
      imageUrl: 'images/png/card-5.png',
      name: 'Echoes of Stone',
      category: 'culture',
      city: 'Матера,',
      country: ' Италия',
      rating: 4.9,
      priceLevel: 1,
      tags: [
        { tagId: 12, tag: 'Пещеры' },
        { tagId: 13, tag: 'Иммерсивное искусство' },
      ],
      badge: 'Только по записи',
      shortDescription:
        'Галерея внутри древних пещер, где произведения искусства оживают с помощью света, ' +
        'звука и проекций прямо на каменных стенах.',
      description:
        'Галерея внутри древних пещер, где произведения искусства оживают с помощью света, звука ' +
        'и проекций прямо на каменных стенах. Маршрут проходит через несколько соединённых залов, ' +
        'каждый из которых посвящён отдельной эпохе. Архивные изображения, старинные фрески и ' +
        'современные иллюстрации медленно появляются на неровных сводах, подчёркивая естественную ' +
        'фактуру камня. Звуковое сопровождение меняется при переходе из одной пещеры в другую: ' +
        'от шёпота и колокольного звона до музыки современных композиторов. Посещения проводят ' +
        'небольшими группами, чтобы сохранить камерную атмосферу и не нарушать акустику пространства.',
      isPublished: true,
      favorites: false,
    },
    {
      id: 6,
      imageUrl: 'images/png/card-6.png',
      name: 'Aurora Glass Lodge',
      category: 'hotel',
      city: 'Рованиеми,',
      country: ' Финляндия',
      rating: 4.8,
      priceLevel: 2,
      tags: [
        { tagId: 14, tag: 'Стеклянная крыша' },
        { tagId: 15, tag: 'Северное сияние' },
      ],
      badge: null,
      shortDescription:
        'Стеклянные домики посреди заснеженного леса, где северное сияние можно наблюдать ' +
        'прямо из кровати. Панорамные стены и прозрачная крыша открывают вид на звёздное ' +
        'небо и бескрайние снежные пейзажи, сохраняя внутри тепло и уют.',
      description:
        'Стеклянные домики посреди заснеженного леса, где северное сияние можно наблюдать ' +
        'прямо из кровати. Панорамные стены и прозрачная крыша открывают вид на звёздное ' +
        'небо и бескрайние снежные пейзажи, сохраняя внутри тепло и уют. Днём здесь можно ' +
        'гулять среди заснеженных деревьев, вдыхать морозный воздух и слушать, как хрустит ' +
        'снег под ногами. А после — согреваться горячим чаем, укрывшись пледом, и ' +
        'наблюдать, как за стеклом медленно сгущаются сумерки. Вечером в домике приглушают ' +
        'свет, и всё внимание достаётся небу. В ясную ночь над лесом проступают тысячи звёзд, ' +
        'а если повезёт — появляются переливы северного сияния. Место для неспешного отдыха ' +
        'вдвоём или тихих дней наедине с собой, когда можно отложить телефон и просто ' +
        'любоваться тем, что происходит вокруг.',
      isPublished: true,
      favorites: false,
    },
  ]);
  selectedCard = signal<Card | null>(null);

  private readonly dataFavoritesStorageKey = 'favorites-places';

  // Количество мест в избранном
  favoritesCount = computed(() => this.cards().filter((c) => c.favorites).length);

  constructor() {
    // 1. Загружаем сохранённые id
    const saveId: string | null = localStorage.getItem(this.dataFavoritesStorageKey);
    if (saveId) {
      try {
        const places: FavoritesPlaces = JSON.parse(saveId);
        const ids = new Set(places.favoritesIds || []);

        // 2. Проставляем favorites на карточках
        this.cards.update((cards: Card[]) =>
          cards.map((c: Card) => ({
            ...c,
            favorites: ids.has(c.id),
          })),
        );
      } catch {}
    }
    effect((): void => {
      const places: FavoritesPlaces = {
        favoritesIds: this.cards()
          .filter((c: Card) => c.favorites)
          .map((c: Card) => c.id),
      };
      localStorage.setItem(this.dataFavoritesStorageKey, JSON.stringify(places));
    });
  }

  openDetails(id: number): void {
    const found: Card | null = this.cards().find((c) => c.id === id) || null;
    this.selectedCard.set(found);
    document.body.style.overflow = 'hidden';
  }

  closeDetails(): void {
    this.selectedCard.set(null);
    document.body.style.overflow = '';
  }

  activeCategory(id: number): void {
    this.buttonsCategories.update((categories: Category[]) =>
      categories.map((category: Category) => ({
        ...category,
        isActive: category.id === id,
      })),
    );
  }

  activeCategoryName = computed((): string | null => {
    const active: Category | undefined = this.buttonsCategories().find((category) => category.isActive);

    return active ? active.name : null;
  });

  filteredCards = computed((): Card[] => {
    const categoryName: string | null = this.activeCategoryName();

    if (!categoryName) {
      return this.cards(); // показать все
    }

    return this.cards().filter((card: Card): boolean => card.category === categoryName);
  });

  toggleHeartBtn(id: number): void {
    this.cards.update((cards: Card[]): Card[] =>
      cards.map((c:Card): Card => (c.id === id ? { ...c, favorites: !c.favorites } : c)),
    );
    //синхронизируем с модалкой
    const current: Card | null = this.selectedCard();
    if (current?.id === id) {
      this.selectedCard.set({
        ...current,
        favorites: !current.favorites,
      });
    }
  }
}
