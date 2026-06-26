// Стартовые данные — то же самое, что было "зашито" в прототипе.
// При первом запуске сервера они один раз запишутся в базу данных.

const DEFAULT_CATEGORIES = [
  { id: 'sneakers', label: 'Кроссовки', icon: 'sneaker' },
  { id: 'keds', label: 'Кеды', icon: 'keds' },
  { id: 'tshirts', label: 'Футболки', icon: 'tshirt' },
  { id: 'shorts', label: 'Шорты', icon: 'shorts' },
  { id: 'tracksuits', label: 'Спортивные костюмы', icon: 'tracksuit' },
  { id: 'jackets', label: 'Куртки', icon: 'jacket' },
  { id: 'hoodies', label: 'Кофты', icon: 'hoodie' },
  { id: 'accessories', label: 'Аксессуары', icon: 'bag' },
];

const DEFAULT_BRANDS = ['Nike', 'Puma', 'Adidas', 'Mizuno', 'New Balance'];

const DEFAULT_PRODUCTS = [
  { cat: 'sneakers', brand: 'Puma', model: '9-T', price: 260, gender: 'unisex', color: 'maroon', icon: 'sneaker', photo: null, sizes: [{ eu: 39, cm: 24.5 }, { eu: 40, cm: 25.5 }, { eu: 41, cm: 26.5 }], desc: 'Лёгкая повседневная модель в ретро-стиле бега. Сетка + замша, амортизация SoftFoam.' },
  { cat: 'sneakers', brand: 'Nike', model: 'P-6000', price: 307, gender: 'unisex', color: 'white', icon: 'sneaker', photo: null, sizes: [{ eu: 38.5, cm: 24.5 }, { eu: 39, cm: 25 }, { eu: 40, cm: 25.5 }], desc: 'Культовый силуэт 2000-х. Комбинация замши, кожи и сетки, подошва с фирменным протектором.' },
  { cat: 'sneakers', brand: 'Puma', model: 'Aviator Profoam Sky', price: 229, gender: 'female', color: 'white', icon: 'sneaker', photo: null, sizes: [{ eu: 44, cm: 28.5 }, { eu: 45, cm: 29.5 }, { eu: 46, cm: 30.5 }], desc: 'Беговая модель с пеной PROFOAM — мягкий накат и минимальный вес.' },
  { cat: 'sneakers', brand: 'Nike', model: 'Initiator', price: 327, gender: 'male', color: 'black', icon: 'sneaker', photo: null, sizes: [{ eu: 41, cm: 26 }, { eu: 42, cm: 27 }, { eu: 43, cm: 27.7 }], desc: 'Спортивная модель для тренировок. Прочная посадка, рельефная подошва.' },
  { cat: 'sneakers', brand: 'Mizuno', model: 'Halo Mix TL', price: 320, gender: 'unisex', color: 'black', icon: 'sneaker', photo: null, sizes: [{ eu: 42, cm: 27 }, { eu: 42.5, cm: 27.5 }, { eu: 43, cm: 28 }], desc: 'Технологичная беговая пара с миксом пен — отзывчивая и стабильная.' },
  { cat: 'sneakers', brand: 'New Balance', model: '530', price: 289, gender: 'unisex', color: 'grey', icon: 'sneaker', photo: null, sizes: [{ eu: 40, cm: 25.5 }, { eu: 41, cm: 26.3 }, { eu: 42, cm: 27 }], desc: 'Минималистичный беговой силуэт 2000-х, ставший базой в любом гардеробе.' },
  { cat: 'keds', brand: 'Adidas', model: 'Samba OG', price: 245, gender: 'unisex', color: 'black', icon: 'keds', photo: null, sizes: [{ eu: 39, cm: 24.5 }, { eu: 40, cm: 25.3 }, { eu: 41, cm: 26 }], desc: 'Легендарная модель из футбольного прошлого Adidas. Кожа + замшевые накладки.' },
  { cat: 'keds', brand: 'Puma', model: 'Suede Classic', price: 198, gender: 'female', color: 'pink', icon: 'keds', photo: null, sizes: [{ eu: 36, cm: 23 }, { eu: 37, cm: 23.5 }, { eu: 38, cm: 24 }], desc: 'Классика 1968 года. Замша, резиновая подошва, минимум деталей.' },
  { cat: 'jackets', brand: 'Nike', model: 'Storm-Fit ADV', price: 512, gender: 'male', color: 'black', icon: 'jacket', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }], desc: 'Защита от ветра и дождя, технология Storm-Fit, утеплённая подкладка.' },
  { cat: 'jackets', brand: 'Adidas', model: 'SST Track Top', price: 345, gender: 'unisex', color: 'maroon', icon: 'jacket', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }, { eu: 'XL' }], desc: 'Олимпийка из трёх полос — узнаваемый крой и плотная плащёвка.' },
  { cat: 'jackets', brand: 'New Balance', model: 'Shield Windbreaker', price: 298, gender: 'unisex', color: 'grey', icon: 'jacket', photo: null, sizes: [{ eu: 'M' }, { eu: 'L' }], desc: 'Ветрозащитная куртка свободного кроя, скрытый капюшон.' },
  { cat: 'hoodies', brand: 'Nike', model: 'Tech Fleece', price: 389, gender: 'male', color: 'black', icon: 'hoodie', photo: null, sizes: [{ eu: 'M' }, { eu: 'L' }, { eu: 'XL' }], desc: 'Лёгкое тепло без объёма — фирменный материал Tech Fleece.' },
  { cat: 'hoodies', brand: 'Puma', model: 'Classics Hoodie', price: 215, gender: 'female', color: 'white', icon: 'hoodie', photo: null, sizes: [{ eu: 'XS' }, { eu: 'S' }, { eu: 'M' }], desc: 'Базовое худи плотной вязки с фирменной вышивкой на груди.' },
  { cat: 'accessories', brand: 'Adidas', model: 'Sling Bag Small', price: 165, gender: 'unisex', color: 'black', icon: 'bag', photo: null, sizes: [{ eu: 'one size' }], desc: 'Компактная сумка через плечо на каждый день, водостойкий низ.' },
  { cat: 'accessories', brand: 'New Balance', model: 'Logo Cap', price: 89, gender: 'unisex', color: 'grey', icon: 'cap', photo: null, sizes: [{ eu: 'one size' }], desc: 'Кепка из плотного хлопка с вышитым логотипом, регулировка сзади.' },
  { cat: 'tshirts', brand: 'Nike', model: 'Tee Swoosh', price: 89, gender: 'unisex', color: 'white', icon: 'tshirt', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }, { eu: 'XL' }], desc: 'Базовая футболка из хлопка с фирменным лого на груди.' },
  { cat: 'tshirts', brand: 'Puma', model: 'Essential Logo Tee', price: 75, gender: 'male', color: 'black', icon: 'tshirt', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }], desc: 'Плотный хлопок, свободный крой, минималистичный принт.' },
  { cat: 'tshirts', brand: 'Adidas', model: 'Trefoil Tee', price: 82, gender: 'female', color: 'grey', icon: 'tshirt', photo: null, sizes: [{ eu: 'XS' }, { eu: 'S' }, { eu: 'M' }, { eu: 'L' }], desc: 'Узнаваемый трилистник на груди, лёгкая дышащая ткань.' },
  { cat: 'shorts', brand: 'Nike', model: 'Dri-FIT Shorts', price: 95, gender: 'male', color: 'black', icon: 'shorts', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }, { eu: 'XL' }], desc: 'Влагоотводящая ткань, сетчатая подкладка, карман на молнии.' },
  { cat: 'shorts', brand: 'Adidas', model: '3-Stripes Shorts', price: 88, gender: 'unisex', color: 'white', icon: 'shorts', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }], desc: 'Лёгкие шорты прямого кроя с фирменными тремя полосками.' },
  { cat: 'tracksuits', brand: 'Adidas', model: 'Tiro Tracksuit', price: 410, gender: 'male', color: 'black', icon: 'tracksuit', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }, { eu: 'XL' }], desc: 'Олимпийка + брюки из плотного полиэстера, манжеты на молнии.' },
  { cat: 'tracksuits', brand: 'Puma', model: 'Classics Tracksuit', price: 365, gender: 'female', color: 'maroon', icon: 'tracksuit', photo: null, sizes: [{ eu: 'S' }, { eu: 'M' }, { eu: 'L' }], desc: 'Спортивный костюм свободного кроя из мягкого футера.' },
];

module.exports = { DEFAULT_CATEGORIES, DEFAULT_BRANDS, DEFAULT_PRODUCTS };
