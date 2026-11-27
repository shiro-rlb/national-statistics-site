// Japan in Numbers -- the dataset.
// Every figure is a published official statistic; each block names its
// source and reference year. Population estimates and census counts:
// Statistics Bureau of Japan (MIC). Vital statistics and life tables:
// Ministry of Health, Labour and Welfare. National accounts: Cabinet
// Office / World Bank. Trade: Ministry of Finance customs statistics.
// Areas: Geospatial Information Authority of Japan. Climate normals
// 1991-2020: Japan Meteorological Agency.

export const HEADLINES = [
  { label: 'Total population', value: '123.80 M', sub: 'Oct 1, 2024 estimate · −0.44% on the year', note: '14th straight yearly fall' },
  { label: 'Aged 65 and over', value: '29.3%', sub: '36.24 M people, Oct 2024', note: 'Highest share of any large country' },
  { label: 'Nominal GDP', value: '¥591.9 T', sub: 'Calendar 2023 · ≈ $4.21 trillion', note: 'World Bank: $33,800 per person' },
  { label: 'Life expectancy', value: '87.1 · 81.1', sub: 'Women / men, years, 2023', note: 'Among the longest in the world' },
  { label: 'Unemployment rate', value: '2.5%', sub: '2024 annual average', note: 'Labour force ≈ 69.5 M' },
  { label: 'Land area', value: '377,975', sub: 'km² · 47 prefectures', note: 'About 67% covered by forest' },
];

// Census counts (1920-2020, every 10 years shown) and Oct-1 estimates after.
export const POPULATION_TREND = [
  { year: 2000, total: 126926, kind: 'Census' },
  { year: 2005, total: 127768, kind: 'Census' },
  { year: 2008, total: 128084, kind: 'Estimate · peak' },
  { year: 2010, total: 128057, kind: 'Census' },
  { year: 2015, total: 127095, kind: 'Census' },
  { year: 2020, total: 126146, kind: 'Census' },
  { year: 2021, total: 125502, kind: 'Estimate' },
  { year: 2022, total: 124947, kind: 'Estimate' },
  { year: 2023, total: 124352, kind: 'Estimate' },
  { year: 2024, total: 123802, kind: 'Estimate' },
]; // thousands of people

// Age structure, % of total population (0-14 / 15-64 / 65+).
export const AGE_STRUCTURE = [
  { year: 1970, young: 24.0, working: 68.9, aged: 7.1 },
  { year: 1990, young: 18.2, working: 69.7, aged: 12.1 },
  { year: 2010, young: 13.2, working: 63.8, aged: 23.0 },
  { year: 2020, young: 11.9, working: 59.5, aged: 28.6 },
  { year: 2024, young: 11.2, working: 59.6, aged: 29.3 },
];

// Births and deaths per year (vital statistics).
export const VITAL = [
  { year: 2015, births: 1005721, deaths: 1290444 },
  { year: 2018, births: 918400, deaths: 1362470 },
  { year: 2020, births: 840835, deaths: 1372755 },
  { year: 2021, births: 811622, deaths: 1439856 },
  { year: 2022, births: 770759, deaths: 1569050 },
  { year: 2023, births: 727277, deaths: 1575936 },
  { year: 2024, births: 686061, deaths: 1605298 },
];

export const FERTILITY = [
  { year: 2005, rate: 1.26 },
  { year: 2015, rate: 1.45 },
  { year: 2020, rate: 1.33 },
  { year: 2022, rate: 1.26 },
  { year: 2023, rate: 1.2 },
  { year: 2024, rate: 1.15 },
];

// Life expectancy at birth, years (abridged life tables).
export const LONGEVITY = [
  { year: 1960, men: 66.1, women: 70.2 },
  { year: 1970, men: 69.3, women: 74.7 },
  { year: 1990, men: 75.9, women: 81.9 },
  { year: 2010, men: 79.6, women: 86.3 },
  { year: 2023, men: 81.09, women: 87.14 },
];

// Nominal GDP, trillion US dollars (World Bank).
export const GDP_TREND = [
  { year: 2010, usd: 5.76 },
  { year: 2012, usd: 6.27 },
  { year: 2015, usd: 4.44 },
  { year: 2018, usd: 5.04 },
  { year: 2020, usd: 5.05 },
  { year: 2021, usd: 5.03 },
  { year: 2022, usd: 4.26 },
  { year: 2023, usd: 4.21 },
];

// Unemployment rate, annual average % (Labour Force Survey).
export const UNEMPLOYMENT = [
  { year: 2010, rate: 5.1 },
  { year: 2012, rate: 4.3 },
  { year: 2014, rate: 3.6 },
  { year: 2016, rate: 3.1 },
  { year: 2018, rate: 2.4 },
  { year: 2019, rate: 2.4 },
  { year: 2020, rate: 2.8 },
  { year: 2021, rate: 2.8 },
  { year: 2022, rate: 2.6 },
  { year: 2023, rate: 2.6 },
  { year: 2024, rate: 2.5 },
];

export const TRADE_2023 = { exports: 100.9, imports: 110.2, balance: -9.3 }; // trillion yen, MOF

export const FACTS = [
  ['Population peak', '128.08 million in 2008; falling every year since 2011'],
  ['Japanese nationals', '120.30 million (Oct 2024); foreign residents a record 3.51 million'],
  ['Households', '55.83 million households counted in the 2020 Census'],
  ['Largest city ward area', 'Tokyo Metropolis: 14.05 million people (2020 Census)'],
  ['Highest point', 'Mt Fuji, 3,776 m'],
  ['Largest lake', 'Lake Biwa, 670 km²'],
  ['Forest cover', 'About 67% of the land area'],
  ['Consumer prices', 'All-items CPI rose 2.7% in 2024 (annual average)'],
];

// Climate normals 1991-2020 (JMA): mean temperature °C, precipitation mm/year.
export const CLIMATE = [
  { city: 'Sapporo', temp: 9.2, rain: 1146 },
  { city: 'Tokyo', temp: 16.5, rain: 1598 },
  { city: 'Osaka', temp: 17.0, rain: 1338 },
  { city: 'Fukuoka', temp: 17.3, rain: 1685 },
  { city: 'Naha', temp: 23.5, rain: 2161 },
];

// The 47 prefectures: name, region, population (2020 Census), area km² (GSI).
// Tile: [column, row] on the schematic map grid.
export const PREFECTURES = [
  { name: 'Hokkaido', region: 'Hokkaido', pop: 5224614, area: 83424, tile: [6, 0] },
  { name: 'Aomori', region: 'Tohoku', pop: 1237984, area: 9646, tile: [6, 1] },
  { name: 'Iwate', region: 'Tohoku', pop: 1210534, area: 15275, tile: [7, 2] },
  { name: 'Miyagi', region: 'Tohoku', pop: 2301996, area: 7282, tile: [7, 3] },
  { name: 'Akita', region: 'Tohoku', pop: 959502, area: 11638, tile: [6, 2] },
  { name: 'Yamagata', region: 'Tohoku', pop: 1068027, area: 9323, tile: [6, 3] },
  { name: 'Fukushima', region: 'Tohoku', pop: 1833152, area: 13784, tile: [6, 4] },
  { name: 'Ibaraki', region: 'Kanto', pop: 2867009, area: 6097, tile: [7, 5] },
  { name: 'Tochigi', region: 'Kanto', pop: 1933146, area: 6408, tile: [6, 5] },
  { name: 'Gunma', region: 'Kanto', pop: 1939110, area: 6362, tile: [5, 5] },
  { name: 'Saitama', region: 'Kanto', pop: 7344765, area: 3798, tile: [6, 6] },
  { name: 'Chiba', region: 'Kanto', pop: 6284480, area: 5158, tile: [7, 6] },
  { name: 'Tokyo', region: 'Kanto', pop: 14047594, area: 2194, tile: [6, 7] },
  { name: 'Kanagawa', region: 'Kanto', pop: 9237337, area: 2416, tile: [5, 7] },
  { name: 'Niigata', region: 'Chubu', pop: 2201272, area: 12584, tile: [5, 4] },
  { name: 'Toyama', region: 'Chubu', pop: 1034814, area: 4248, tile: [4, 4] },
  { name: 'Ishikawa', region: 'Chubu', pop: 1132497, area: 4186, tile: [3, 4] },
  { name: 'Fukui', region: 'Chubu', pop: 766863, area: 4190, tile: [3, 5] },
  { name: 'Yamanashi', region: 'Chubu', pop: 809974, area: 4465, tile: [5, 6] },
  { name: 'Nagano', region: 'Chubu', pop: 2048011, area: 13562, tile: [4, 5] },
  { name: 'Gifu', region: 'Chubu', pop: 1978742, area: 10621, tile: [4, 6] },
  { name: 'Shizuoka', region: 'Chubu', pop: 3633202, area: 7777, tile: [5, 8] },
  { name: 'Aichi', region: 'Chubu', pop: 7542415, area: 5173, tile: [4, 7] },
  { name: 'Mie', region: 'Kansai', pop: 1770254, area: 5774, tile: [4, 8] },
  { name: 'Shiga', region: 'Kansai', pop: 1413610, area: 4017, tile: [3, 6] },
  { name: 'Kyoto', region: 'Kansai', pop: 2578087, area: 4612, tile: [3, 7] },
  { name: 'Osaka', region: 'Kansai', pop: 8837685, area: 1905, tile: [3, 8] },
  { name: 'Hyogo', region: 'Kansai', pop: 5465002, area: 8401, tile: [2, 7] },
  { name: 'Nara', region: 'Kansai', pop: 1324473, area: 3691, tile: [4, 9] },
  { name: 'Wakayama', region: 'Kansai', pop: 922584, area: 4725, tile: [3, 9] },
  { name: 'Tottori', region: 'Chugoku', pop: 553407, area: 3507, tile: [2, 6] },
  { name: 'Shimane', region: 'Chugoku', pop: 671126, area: 6708, tile: [1, 6] },
  { name: 'Okayama', region: 'Chugoku', pop: 1888432, area: 7115, tile: [2, 8] },
  { name: 'Hiroshima', region: 'Chugoku', pop: 2799702, area: 8479, tile: [1, 7] },
  { name: 'Yamaguchi', region: 'Chugoku', pop: 1342059, area: 6113, tile: [0, 7] },
  { name: 'Tokushima', region: 'Shikoku', pop: 719559, area: 4147, tile: [3, 10] },
  { name: 'Kagawa', region: 'Shikoku', pop: 950244, area: 1877, tile: [2, 9] },
  { name: 'Ehime', region: 'Shikoku', pop: 1334841, area: 5676, tile: [1, 8] },
  { name: 'Kochi', region: 'Shikoku', pop: 691527, area: 7104, tile: [1, 9] },
  { name: 'Fukuoka', region: 'Kyushu', pop: 5135214, area: 4987, tile: [0, 8] },
  { name: 'Saga', region: 'Kyushu', pop: 811442, area: 2441, tile: [0, 9] },
  { name: 'Nagasaki', region: 'Kyushu', pop: 1312317, area: 4131, tile: [0, 10] },
  { name: 'Kumamoto', region: 'Kyushu', pop: 1738301, area: 7409, tile: [1, 10] },
  { name: 'Oita', region: 'Kyushu', pop: 1123852, area: 6341, tile: [2, 10] },
  { name: 'Miyazaki', region: 'Kyushu', pop: 1069576, area: 7735, tile: [2, 11] },
  { name: 'Kagoshima', region: 'Kyushu', pop: 1588256, area: 9186, tile: [1, 11] },
  { name: 'Okinawa', region: 'Kyushu', pop: 1467480, area: 2281, tile: [0, 12] },
];

export const REGIONS = ['All', 'Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'];

export const SOURCES = [
  'Statistics Bureau of Japan — Population Census 2020; Population Estimates, Oct 1, 2024; Labour Force Survey',
  'Ministry of Health, Labour and Welfare — Vital Statistics; Abridged Life Tables 2023',
  'Cabinet Office — National Accounts (SNA); World Bank national accounts data, 2023',
  'Ministry of Finance — Trade Statistics of Japan, 2023',
  'Geospatial Information Authority of Japan — prefectural areas',
  'Japan Meteorological Agency — climate normals, 1991–2020',
];
