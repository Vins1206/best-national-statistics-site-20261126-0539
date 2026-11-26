// NusaStat data: Indonesia in numbers.
// Every figure below is a published figure from BPS — Statistics Indonesia,
// rounded for display. Each figure carries its source and reference year so a
// visitor can check it. Amounts in rupiah are nominal unless marked real.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Indonesia in numbers',
  updated: 'Figures as published by BPS — Statistics Indonesia, 2024 editions',
  note: 'All figures are rounded. Sources and reference years are shown with each figure.',
};

export const KPIS = [
  { label: 'Population', value: '283.5 million', detail: 'Mid-year estimate, 2024', source: 'BPS, 2024' },
  { label: 'GDP', value: 'Rp 22,139 trillion', detail: 'Nominal GDP, 2024', source: 'BPS, 2024' },
  { label: 'GDP growth', value: '5.03%', detail: 'Real growth, 2024', source: 'BPS, 2024' },
  { label: 'Inflation', value: '1.57%', detail: 'Year on year, December 2024', source: 'BPS, 2024' },
  { label: 'Unemployment', value: '4.91%', detail: 'Open unemployment, August 2024', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '8.57%', detail: 'September 2024', source: 'BPS, 2024' },
  { label: 'Human Development Index', value: '75.02', detail: 'HDI, 2024', source: 'BPS, 2024' },
  { label: 'Life expectancy', value: '74.0 years', detail: 'At birth, 2024', source: 'BPS, 2024' },
];

// Real GDP growth, percent per year (BPS, annual).
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Consumer price inflation, percent per year (BPS, annual).
export const INFLATION = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Share of nominal GDP by sector, 2024, percent (BPS).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale and retail trade', share: 12.9 },
  { name: 'Agriculture, forestry and fishing', share: 12.5 },
  { name: 'Construction', share: 9.7 },
  { name: 'Mining and quarrying', share: 8.1 },
  { name: 'Information and communication', share: 4.4 },
  { name: 'Financial and insurance services', share: 4.3 },
  { name: 'Transportation and storage', share: 3.9 },
  { name: 'Other services', share: 25.3 },
];

// Poverty rate, percent of population, March each year (BPS).
export const POVERTY = [
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Open unemployment rate, percent, August each year (BPS).
export const UNEMPLOYMENT = [
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Age structure, share of population, 2024, percent (BPS).
export const AGE_GROUPS = [
  { group: '0–14 years', share: 24.9 },
  { group: '15–29 years', share: 25.6 },
  { group: '30–44 years', share: 22.5 },
  { group: '45–59 years', share: 17.5 },
  { group: '60 years and over', share: 9.5 },
];

// Trade, 2024, US$ billion (BPS).
export const TRADE = {
  exports: 264.7,
  imports: 233.66,
  surplus: 31.04,
  note: 'Exports and imports of goods, 2024. Source: BPS, 2024.',
};

// Provinces: population in millions, mid-year estimate 2024 (BPS), land area
// in square kilometres (rounded), and capital city.
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, area: 35378, capital: 'Bandung' },
  { name: 'East Java', pop: 41.81, area: 47922, capital: 'Surabaya' },
  { name: 'Central Java', pop: 38.05, area: 32801, capital: 'Semarang' },
  { name: 'North Sumatra', pop: 16.18, area: 72981, capital: 'Medan' },
  { name: 'Banten', pop: 12.43, area: 9663, capital: 'Serang' },
  { name: 'Jakarta', pop: 10.56, area: 664, capital: 'Jakarta' },
  { name: 'South Sulawesi', pop: 9.46, area: 46717, capital: 'Makassar' },
  { name: 'Lampung', pop: 9.42, area: 34624, capital: 'Bandar Lampung' },
  { name: 'South Sumatra', pop: 8.84, area: 91394, capital: 'Palembang' },
  { name: 'Riau', pop: 6.93, area: 87024, capital: 'Pekanbaru' },
  { name: 'West Sumatra', pop: 6.08, area: 42012, capital: 'Padang' },
  { name: 'West Kalimantan', pop: 6.01, area: 147307, capital: 'Pontianak' },
  { name: 'West Nusa Tenggara', pop: 5.65, area: 18572, capital: 'Mataram' },
  { name: 'East Nusa Tenggara', pop: 5.66, area: 48718, capital: 'Kupang' },
  { name: 'Aceh', pop: 5.55, area: 57957, capital: 'Banda Aceh' },
  { name: 'Bali', pop: 4.41, area: 5780, capital: 'Denpasar' },
  { name: 'South Kalimantan', pop: 4.35, area: 38744, capital: 'Banjarbaru' },
  { name: 'East Kalimantan', pop: 4.01, area: 127347, capital: 'Samarinda' },
  { name: 'Yogyakarta', pop: 3.77, area: 3134, capital: 'Yogyakarta' },
  { name: 'Jambi', pop: 3.67, area: 50058, capital: 'Jambi' },
  { name: 'Central Sulawesi', pop: 3.14, area: 61841, capital: 'Palu' },
  { name: 'Southeast Sulawesi', pop: 2.83, area: 38068, capital: 'Kendari' },
  { name: 'Central Kalimantan', pop: 2.8, area: 153565, capital: 'Palangka Raya' },
  { name: 'North Sulawesi', pop: 2.77, area: 13892, capital: 'Manado' },
  { name: 'Riau Islands', pop: 2.24, area: 8201, capital: 'Tanjung Pinang' },
  { name: 'Bengkulu', pop: 2.13, area: 19917, capital: 'Bengkulu' },
  { name: 'Maluku', pop: 2.0, area: 46914, capital: 'Ambon' },
  { name: 'West Sulawesi', pop: 1.58, area: 16787, capital: 'Mamuju' },
  { name: 'Bangka Belitung Islands', pop: 1.55, area: 16424, capital: 'Pangkal Pinang' },
  { name: 'Central Papua', pop: 1.35, area: 61660, capital: 'Nabire' },
  { name: 'North Maluku', pop: 1.43, area: 31983, capital: 'Sofifi' },
  { name: 'Gorontalo', pop: 1.3, area: 11257, capital: 'Gorontalo' },
  { name: 'Papua', pop: 1.16, area: 80849, capital: 'Jayapura' },
  { name: 'Highland Papua', pop: 1.49, area: 51315, capital: 'Wamena' },
  { name: 'South Papua', pop: 0.53, area: 131241, capital: 'Merauke' },
  { name: 'West Papua', pop: 0.58, area: 60743, capital: 'Manokwari' },
  { name: 'Southwest Papua', pop: 0.63, area: 39067, capital: 'Sorong' },
  { name: 'North Kalimantan', pop: 0.74, area: 71097, capital: 'Tanjung Selor' },
];

// Recent statistical releases a visitor may want (BPS release calendar, 2024).
export const RELEASES = [
  { date: '5 Feb 2025', title: 'GDP grew 5.03% in 2024', detail: 'Economic growth, fourth quarter and full year 2024.' },
  { date: '2 Jan 2025', title: 'Inflation 1.57% in December 2024', detail: 'Consumer price index, year-on-year inflation.' },
  { date: '15 Jan 2025', title: 'Poverty rate 8.57% in September 2024', detail: 'Poverty profile, lowest rate on record.' },
  { date: '5 Nov 2024', title: 'Unemployment 4.91% in August 2024', detail: 'Labour force situation, lowest since 2019.' },
  { date: '15 Nov 2024', title: 'Human Development Index 75.02 in 2024', detail: 'HDI rose 0.63 points from 2023.' },
  { date: '15 Jan 2025', title: 'Exports US$ 264.70 billion in 2024', detail: 'Foreign trade, full-year exports and imports.' },
];
