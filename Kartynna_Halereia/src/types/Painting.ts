export interface Painting {
    id: number;
    title: string;
    artist: string;
    year: string;
    size: string;
    location: string;
    image: string;
    description: string;
}

export const paintings: Painting[] = [
    {
        id: 1,
        title: 'Мона Ліза',
        artist: 'Леонардо да Вінчі',
        year: '1503–1506',
        size: '77 × 53 см',
        location: 'Лувр, Париж, Франція',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Mona_Lisa.jpg',
        description: 'Один із найвідоміших портретів у світі, відомий загадковою усмішкою зображеної жінки.'
    },
    {
        id: 2,
        title: 'Зоряна ніч',
        artist: 'Вінсент ван Гог',
        year: '1889',
        size: '73,7 × 92,1 см',
        location: 'Музей сучасного мистецтва (MoMA), Нью-Йорк, США',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/The_Starry_Night.JPG',
        description: 'Пейзаж, написаний художником під час перебування в Сен-Ремі-де-Прованс.'
    },
    {
        id: 3,
        title: 'Дівчина з перловою сережкою',
        artist: 'Ян Вермер',
        year: 'близько 1665',
        size: '44,5 × 39 см',
        location: 'Мауріцгейс, Гаага, Нідерланди',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Meisje_met_de_parel.jpg',
        description: 'Відомий портрет, який часто називають «північною Моною Лізою».'
    },
    {
        id: 4,
        title: 'Крик',
        artist: 'Едвард Мунк',
        year: '1893',
        size: '91 × 73,5 см',
        location: 'Національний музей, Осло, Норвегія',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/The_Scream.jpg',
        description: 'Експресивний твір, що став символом тривоги та відчаю.'
    },
    {
        id: 5,
        title: 'Народження Венери',
        artist: 'Сандро Боттічеллі',
        year: 'близько 1485',
        size: '172,5 × 278,9 см',
        location: 'Галерея Уффіці, Флоренція, Італія',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Birth_of_Venus_Botticelli.jpg',
        description: 'Міфологічна сцена народження богині Венери з морської піни.'
    },
    {
        id: 6,
        title: 'Поцілунок',
        artist: 'Густав Клімт',
        year: '1907–1908',
        size: '180 × 180 см',
        location: 'Галерея Бельведер, Відень, Австрія',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg',
        description: 'Картина періоду «золотого стилю» Клімта, присвячена темі кохання.'
    },
    {
        id: 7,
        title: 'Постійність пам’яті',
        artist: 'Сальвадор Далі',
        year: '1931',
        size: '24 × 33 см',
        location: 'Музей сучасного мистецтва (MoMA), Нью-Йорк, США',
        image: 'https://upload.wikimedia.org/wikipedia/en/d/dd/The_Persistence_of_Memory.jpg',
        description: 'Сюрреалістичний пейзаж із м’якими годинниками.'
    },
    {
        id: 8,
        title: 'Американська готика',
        artist: 'Ґрант Вуд',
        year: '1930',
        size: '78 × 65,3 см',
        location: 'Інститут мистецтв Чикаго, Чикаго, США',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg',
        description: 'Знаковий американський живопис із зображенням фермера та жінки біля готичного будинку.'
    }
];
