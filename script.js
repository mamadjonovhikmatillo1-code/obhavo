const CITIES = [
  {
    id: "toshkent",
    name: "Toshkent",
    country: "O'zbekiston",
    countryCode: "UZ",
    lat: 41.2995,
    lon: 69.2401,
    temp: 7,
    condition: "Bulutli",
    high: 12,
    low: 6,
    humidity: 89,
    windSpeed: 7,
    windDir: "Shim.-G'arb",
    pressure: 1022,
    sunrise: "07:30",
    sunset: "16:54",
    rainChance: 35,
    uvIndex: 2,
    image: "./images/city_tashkent_1796225628289.jpg",
    hourly: [
      { time: "20:00", temp: 9 },
      { time: "23:00", temp: 7 },
      { time: "02:00", temp: 6 },
      { time: "05:00", temp: 6 },
      { time: "08:00", temp: 7 },
      { time: "11:00", temp: 10 },
      { time: "14:00", temp: 12 },
      { time: "17:00", temp: 9 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Bulutli",
        high: 12,
        low: 6,
        rainChance: 35,
        uvMax: 2,
        windSpeed: 7,
      },
      {
        day: "PAY",
        condition: "Mayda yomg'ir",
        high: 10,
        low: 5,
        rainChance: 60,
        uvMax: 2,
        windSpeed: 9,
      },
      {
        day: "JUM",
        condition: "Qisman bulutli",
        high: 11,
        low: 4,
        rainChance: 20,
        uvMax: 3,
        windSpeed: 6,
      },
      {
        day: "SHAN",
        condition: "Ochiq osmon",
        high: 13,
        low: 3,
        rainChance: 10,
        uvMax: 4,
        windSpeed: 5,
      },
      {
        day: "YAK",
        condition: "Bulutli",
        high: 9,
        low: 4,
        rainChance: 30,
        uvMax: 2,
        windSpeed: 8,
      },
      {
        day: "DUSH",
        condition: "Mayda yomg'ir",
        high: 8,
        low: 3,
        rainChance: 55,
        uvMax: 2,
        windSpeed: 10,
      },
      {
        day: "SESH",
        condition: "Qisman bulutli",
        high: 11,
        low: 4,
        rainChance: 15,
        uvMax: 3,
        windSpeed: 6,
      },
    ],
  },
  {
    id: "samarqand",
    name: "Samarqand",
    country: "O'zbekiston",
    countryCode: "UZ",
    lat: 39.6542,
    lon: 66.9597,
    temp: 8,
    condition: "Bulutli",
    high: 15,
    low: 5,
    humidity: 76,
    windSpeed: 5,
    windDir: "Sharq",
    pressure: 1021,
    sunrise: "07:36",
    sunset: "17:02",
    rainChance: 25,
    uvIndex: 3,
    image: "./images/city_samarkand_1796225628611.jpg",
    hourly: [
      { time: "20:00", temp: 10 },
      { time: "23:00", temp: 8 },
      { time: "02:00", temp: 6 },
      { time: "05:00", temp: 5 },
      { time: "08:00", temp: 7 },
      { time: "11:00", temp: 12 },
      { time: "14:00", temp: 15 },
      { time: "17:00", temp: 11 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Bulutli",
        high: 15,
        low: 5,
        rainChance: 25,
        uvMax: 3,
        windSpeed: 5,
      },
      {
        day: "PAY",
        condition: "Qisman bulutli",
        high: 13,
        low: 4,
        rainChance: 20,
        uvMax: 3,
        windSpeed: 6,
      },
      {
        day: "JUM",
        condition: "Ochiq osmon",
        high: 14,
        low: 5,
        rainChance: 10,
        uvMax: 4,
        windSpeed: 4,
      },
      {
        day: "SHAN",
        condition: "Ochiq osmon",
        high: 16,
        low: 6,
        rainChance: 5,
        uvMax: 4,
        windSpeed: 5,
      },
      {
        day: "YAK",
        condition: "Bulutli",
        high: 12,
        low: 4,
        rainChance: 35,
        uvMax: 3,
        windSpeed: 7,
      },
      {
        day: "DUSH",
        condition: "Mayda yomg'ir",
        high: 10,
        low: 3,
        rainChance: 50,
        uvMax: 2,
        windSpeed: 9,
      },
      {
        day: "SESH",
        condition: "Qisman bulutli",
        high: 13,
        low: 4,
        rainChance: 15,
        uvMax: 3,
        windSpeed: 6,
      },
    ],
  },
  {
    id: "buxoro",
    name: "Buxoro",
    country: "O'zbekiston",
    countryCode: "UZ",
    lat: 39.7747,
    lon: 64.4286,
    temp: 11,
    condition: "Qisman bulutli",
    high: 16,
    low: 4,
    humidity: 64,
    windSpeed: 8,
    windDir: "Shim.-Sharq",
    pressure: 1024,
    sunrise: "07:45",
    sunset: "17:12",
    rainChance: 15,
    uvIndex: 4,
    image: "./images/city_bukhara_1796225628203.jpg",
    hourly: [
      { time: "20:00", temp: 12 },
      { time: "23:00", temp: 9 },
      { time: "02:00", temp: 6 },
      { time: "05:00", temp: 4 },
      { time: "08:00", temp: 8 },
      { time: "11:00", temp: 13 },
      { time: "14:00", temp: 16 },
      { time: "17:00", temp: 12 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Qisman bulutli",
        high: 16,
        low: 4,
        rainChance: 15,
        uvMax: 4,
        windSpeed: 8,
      },
      {
        day: "PAY",
        condition: "Ochiq osmon",
        high: 17,
        low: 5,
        rainChance: 10,
        uvMax: 4,
        windSpeed: 7,
      },
      {
        day: "JUM",
        condition: "Ochiq osmon",
        high: 15,
        low: 4,
        rainChance: 10,
        uvMax: 4,
        windSpeed: 6,
      },
      {
        day: "SHAN",
        condition: "Qisman bulutli",
        high: 14,
        low: 5,
        rainChance: 20,
        uvMax: 3,
        windSpeed: 9,
      },
      {
        day: "YAK",
        condition: "Bulutli",
        high: 12,
        low: 3,
        rainChance: 30,
        uvMax: 3,
        windSpeed: 10,
      },
      {
        day: "DUSH",
        condition: "Qisman bulutli",
        high: 14,
        low: 4,
        rainChance: 15,
        uvMax: 3,
        windSpeed: 7,
      },
      {
        day: "SESH",
        condition: "Ochiq osmon",
        high: 16,
        low: 5,
        rainChance: 5,
        uvMax: 4,
        windSpeed: 6,
      },
    ],
  },
  {
    id: "namangan",
    name: "Namangan",
    country: "O'zbekiston",
    countryCode: "UZ",
    lat: 40.9983,
    lon: 71.6726,
    temp: 10,
    condition: "Bulutli",
    high: 15,
    low: 8,
    humidity: 84,
    windSpeed: 3,
    windDir: "Shimol",
    pressure: 1020,
    sunrise: "07:19",
    sunset: "16:45",
    rainChance: 47,
    uvIndex: 3,
    image: "./images/city_namangan_1796225628157.jpg",
    hourly: [
      { time: "20:00", temp: 10 },
      { time: "23:00", temp: 8 },
      { time: "02:00", temp: 7 },
      { time: "05:00", temp: 7 },
      { time: "08:00", temp: 6 },
      { time: "11:00", temp: 7 },
      { time: "14:00", temp: 8 },
      { time: "17:00", temp: 7 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Mayda yomg'ir",
        high: 15,
        low: 8,
        rainChance: 47,
        uvMax: 3,
        windSpeed: 3,
      },
      {
        day: "PAY",
        condition: "Yomg'irli",
        high: 9,
        low: 5,
        rainChance: 72,
        uvMax: 2,
        windSpeed: 6,
      },
      {
        day: "JUM",
        condition: "Mayda yomg'ir",
        high: 6,
        low: 2,
        rainChance: 54,
        uvMax: 2,
        windSpeed: 5,
      },
      {
        day: "SHAN",
        condition: "Mayda yomg'ir",
        high: 4,
        low: 2,
        rainChance: 48,
        uvMax: 2,
        windSpeed: 4,
      },
      {
        day: "YAK",
        condition: "Mayda yomg'ir",
        high: 6,
        low: 3,
        rainChance: 40,
        uvMax: 3,
        windSpeed: 3,
      },
      {
        day: "DUSH",
        condition: "Mayda yomg'ir",
        high: 6,
        low: 4,
        rainChance: 44,
        uvMax: 3,
        windSpeed: 4,
      },
      {
        day: "SESH",
        condition: "Mayda yomg'ir",
        high: 8,
        low: 0,
        rainChance: 35,
        uvMax: 3,
        windSpeed: 5,
      },
    ],
  },
  {
    id: "tokio",
    name: "Tokio",
    country: "Yaponiya",
    countryCode: "JP",
    lat: 35.6762,
    lon: 139.6503,
    temp: 12,
    condition: "Qisman bulutli",
    high: 17,
    low: 9,
    humidity: 68,
    windSpeed: 11,
    windDir: "Sharq",
    pressure: 1018,
    sunrise: "06:34",
    sunset: "16:28",
    rainChance: 20,
    uvIndex: 3,
    image: "./images/city_tokio.svg",
    hourly: [
      { time: "20:00", temp: 13 },
      { time: "23:00", temp: 11 },
      { time: "02:00", temp: 10 },
      { time: "05:00", temp: 9 },
      { time: "08:00", temp: 11 },
      { time: "11:00", temp: 15 },
      { time: "14:00", temp: 17 },
      { time: "17:00", temp: 14 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Qisman bulutli",
        high: 17,
        low: 9,
        rainChance: 20,
        uvMax: 3,
        windSpeed: 11,
      },
      {
        day: "PAY",
        condition: "Ochiq osmon",
        high: 18,
        low: 10,
        rainChance: 10,
        uvMax: 4,
        windSpeed: 9,
      },
      {
        day: "JUM",
        condition: "Bulutli",
        high: 15,
        low: 8,
        rainChance: 40,
        uvMax: 2,
        windSpeed: 12,
      },
      {
        day: "SHAN",
        condition: "Yomg'irli",
        high: 13,
        low: 7,
        rainChance: 75,
        uvMax: 2,
        windSpeed: 14,
      },
      {
        day: "YAK",
        condition: "Ochiq osmon",
        high: 16,
        low: 8,
        rainChance: 10,
        uvMax: 4,
        windSpeed: 8,
      },
      {
        day: "DUSH",
        condition: "Qisman bulutli",
        high: 17,
        low: 9,
        rainChance: 15,
        uvMax: 3,
        windSpeed: 10,
      },
      {
        day: "SESH",
        condition: "Ochiq osmon",
        high: 18,
        low: 10,
        rainChance: 5,
        uvMax: 4,
        windSpeed: 7,
      },
    ],
  },
  {
    id: "dubay",
    name: "Dubay",
    country: "BAA",
    countryCode: "AE",
    lat: 25.2048,
    lon: 55.2708,
    temp: 27,
    condition: "Ochiq osmon",
    high: 30,
    low: 24,
    humidity: 52,
    windSpeed: 14,
    windDir: "Shim.-G'arb",
    pressure: 1015,
    sunrise: "06:48",
    sunset: "17:27",
    rainChance: 5,
    uvIndex: 7,
    image: "./images/city_dubai_1796225628151.jpg",
    hourly: [
      { time: "20:00", temp: 27 },
      { time: "23:00", temp: 25 },
      { time: "02:00", temp: 24 },
      { time: "05:00", temp: 24 },
      { time: "08:00", temp: 26 },
      { time: "11:00", temp: 29 },
      { time: "14:00", temp: 30 },
      { time: "17:00", temp: 28 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Ochiq osmon",
        high: 30,
        low: 24,
        rainChance: 5,
        uvMax: 7,
        windSpeed: 14,
      },
      {
        day: "PAY",
        condition: "Ochiq osmon",
        high: 31,
        low: 24,
        rainChance: 0,
        uvMax: 7,
        windSpeed: 12,
      },
      {
        day: "JUM",
        condition: "Ochiq osmon",
        high: 29,
        low: 23,
        rainChance: 5,
        uvMax: 7,
        windSpeed: 15,
      },
      {
        day: "SHAN",
        condition: "Qisman bulutli",
        high: 28,
        low: 22,
        rainChance: 10,
        uvMax: 6,
        windSpeed: 16,
      },
      {
        day: "YAK",
        condition: "Ochiq osmon",
        high: 30,
        low: 23,
        rainChance: 0,
        uvMax: 7,
        windSpeed: 11,
      },
      {
        day: "DUSH",
        condition: "Ochiq osmon",
        high: 31,
        low: 24,
        rainChance: 0,
        uvMax: 7,
        windSpeed: 13,
      },
      {
        day: "SESH",
        condition: "Ochiq osmon",
        high: 30,
        low: 23,
        rainChance: 5,
        uvMax: 7,
        windSpeed: 12,
      },
    ],
  },
  {
    id: "london",
    name: "London",
    country: "Buyuk Britaniya",
    countryCode: "GB",
    lat: 51.5072,
    lon: -0.1276,
    temp: 13,
    condition: "Mayda yomg'ir",
    high: 13,
    low: 9,
    humidity: 86,
    windSpeed: 18,
    windDir: "G'arb",
    pressure: 1009,
    sunrise: "07:47",
    sunset: "15:53",
    rainChance: 68,
    uvIndex: 1,
    image: "./images/city_london.svg",
    hourly: [
      { time: "20:00", temp: 12 },
      { time: "23:00", temp: 11 },
      { time: "02:00", temp: 10 },
      { time: "05:00", temp: 9 },
      { time: "08:00", temp: 10 },
      { time: "11:00", temp: 12 },
      { time: "14:00", temp: 13 },
      { time: "17:00", temp: 11 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Mayda yomg'ir",
        high: 13,
        low: 9,
        rainChance: 68,
        uvMax: 1,
        windSpeed: 18,
      },
      {
        day: "PAY",
        condition: "Yomg'irli",
        high: 11,
        low: 7,
        rainChance: 80,
        uvMax: 1,
        windSpeed: 21,
      },
      {
        day: "JUM",
        condition: "Bulutli",
        high: 12,
        low: 8,
        rainChance: 40,
        uvMax: 2,
        windSpeed: 15,
      },
      {
        day: "SHAN",
        condition: "Qisman bulutli",
        high: 12,
        low: 6,
        rainChance: 25,
        uvMax: 2,
        windSpeed: 12,
      },
      {
        day: "YAK",
        condition: "Mayda yomg'ir",
        high: 10,
        low: 7,
        rainChance: 60,
        uvMax: 1,
        windSpeed: 17,
      },
      {
        day: "DUSH",
        condition: "Bulutli",
        high: 11,
        low: 6,
        rainChance: 35,
        uvMax: 2,
        windSpeed: 14,
      },
      {
        day: "SESH",
        condition: "Qisman bulutli",
        high: 12,
        low: 7,
        rainChance: 20,
        uvMax: 2,
        windSpeed: 11,
      },
    ],
  },
  {
    id: "nyu-york",
    name: "Nyu-York",
    country: "AQSH",
    countryCode: "US",
    lat: 40.7128,
    lon: -74.006,
    temp: 5,
    condition: "Ochiq osmon",
    high: 8,
    low: 1,
    humidity: 58,
    windSpeed: 16,
    windDir: "Shim.-G'arb",
    pressure: 1026,
    sunrise: "07:02",
    sunset: "16:29",
    rainChance: 10,
    uvIndex: 2,
    image: "./images/city_nyuyork.svg",
    hourly: [
      { time: "20:00", temp: 5 },
      { time: "23:00", temp: 4 },
      { time: "02:00", temp: 2 },
      { time: "05:00", temp: 1 },
      { time: "08:00", temp: 3 },
      { time: "11:00", temp: 6 },
      { time: "14:00", temp: 8 },
      { time: "17:00", temp: 6 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Ochiq osmon",
        high: 8,
        low: 1,
        rainChance: 10,
        uvMax: 2,
        windSpeed: 16,
      },
      {
        day: "PAY",
        condition: "Qisman bulutli",
        high: 9,
        low: 2,
        rainChance: 15,
        uvMax: 2,
        windSpeed: 14,
      },
      {
        day: "JUM",
        condition: "Bulutli",
        high: 7,
        low: 1,
        rainChance: 35,
        uvMax: 2,
        windSpeed: 18,
      },
      {
        day: "SHAN",
        condition: "Yomg'irli",
        high: 6,
        low: 2,
        rainChance: 70,
        uvMax: 1,
        windSpeed: 22,
      },
      {
        day: "YAK",
        condition: "Ochiq osmon",
        high: 8,
        low: 0,
        rainChance: 10,
        uvMax: 3,
        windSpeed: 13,
      },
      {
        day: "DUSH",
        condition: "Ochiq osmon",
        high: 9,
        low: 1,
        rainChance: 5,
        uvMax: 3,
        windSpeed: 11,
      },
      {
        day: "SESH",
        condition: "Qisman bulutli",
        high: 10,
        low: 3,
        rainChance: 20,
        uvMax: 2,
        windSpeed: 12,
      },
    ],
  },
  {
    id: "parij",
    name: "Parij",
    country: "Fransiya",
    countryCode: "FR",
    lat: 48.8566,
    lon: 2.3522,
    temp: 9,
    condition: "Bulutli",
    high: 9,
    low: 7,
    humidity: 82,
    windSpeed: 12,
    windDir: "G'arb",
    pressure: 1014,
    sunrise: "08:23",
    sunset: "16:54",
    rainChance: 45,
    uvIndex: 2,
    image: "./images/city_paris_1796225629866.jpg",
    hourly: [
      { time: "20:00", temp: 9 },
      { time: "23:00", temp: 8 },
      { time: "02:00", temp: 7 },
      { time: "05:00", temp: 7 },
      { time: "08:00", temp: 8 },
      { time: "11:00", temp: 9 },
      { time: "14:00", temp: 9 },
      { time: "17:00", temp: 8 },
    ],
    daily: [
      {
        day: "BUGUN",
        condition: "Bulutli",
        high: 9,
        low: 7,
        rainChance: 45,
        uvMax: 2,
        windSpeed: 12,
      },
      {
        day: "PAY",
        condition: "Mayda yomg'ir",
        high: 10,
        low: 6,
        rainChance: 65,
        uvMax: 2,
        windSpeed: 15,
      },
      {
        day: "JUM",
        condition: "Qisman bulutli",
        high: 11,
        low: 5,
        rainChance: 25,
        uvMax: 2,
        windSpeed: 10,
      },
      {
        day: "SHAN",
        condition: "Bulutli",
        high: 9,
        low: 4,
        rainChance: 40,
        uvMax: 2,
        windSpeed: 11,
      },
      {
        day: "YAK",
        condition: "Ochiq osmon",
        high: 10,
        low: 3,
        rainChance: 10,
        uvMax: 3,
        windSpeed: 8,
      },
      {
        day: "DUSH",
        condition: "Qisman bulutli",
        high: 11,
        low: 5,
        rainChance: 20,
        uvMax: 2,
        windSpeed: 9,
      },
      {
        day: "SESH",
        condition: "Mayda yomg'ir",
        high: 10,
        low: 6,
        rainChance: 55,
        uvMax: 2,
        windSpeed: 13,
      },
    ],
  },
];

const EXTRA_UZ_CITIES = [
  {
    id: "naman-extra",
    name: "Naman",
    country: "O'zbekiston",
    countryCode: "UZ",
    lat: 41.0,
    lon: 71.65,
    image: "./images/city_namangan_1796225628157.jpg",
  },
];

const state = {
  cities: CITIES,
  selectedCityId: "toshkent",
  selectedDayIndex: 0,
  cartIds: loadCart(),
  theme: loadTheme(),
  customCities: {},
};

function loadCart() {
  try {
    const raw = localStorage.getItem("obhavo_cart");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("obhavo_cart", JSON.stringify(state.cartIds));
  } catch {
    return;
  }
}

function loadTheme() {
  try {
    return localStorage.getItem("obhavo_theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("obhavo_theme", theme);
  } catch {
    return;
  }
}

function getAllKnownCities() {
  return [...state.cities, ...Object.values(state.customCities)];
}

function getActiveCity() {
  return (
    getAllKnownCities().find((c) => c.id === state.selectedCityId) ||
    state.cities[0]
  );
}

function formatUzbekDate() {
  const months = [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "Iyun",
    "Iyul",
    "Avgust",
    "Sentabr",
    "Oktabr",
    "Noyabr",
    "Dekabr",
  ];
  const weekdays = [
    "Yakshanba",
    "Dushanba",
    "Seshanba",
    "Chorshanba",
    "Payshanba",
    "Juma",
    "Shanba",
  ];
  const now = new Date();
  return `${now.getDate()}-${months[now.getMonth()]}, ${weekdays[now.getDay()]}`;
}

function mapWmoCode(code) {
  if (code === 0) return "Ochiq osmon";
  if (code === 1 || code === 2) return "Qisman bulutli";
  if (code === 3) return "Bulutli";
  if (code === 45 || code === 48) return "Tumanli";
  if (code >= 51 && code <= 57) return "Mayda yomg'ir";
  if (code >= 61 && code <= 67) return "Yomg'irli";
  if (code >= 71 && code <= 77) return "Qorli";
  if (code >= 80 && code <= 82) return "Jala yomg'ir";
  if (code >= 95) return "Momaqaldiroq";
  return "Bulutli";
}

function mapWindDir(deg) {
  const dirs = [
    "Shimol",
    "Shim.-Sharq",
    "Sharq",
    "Jan.-Sharq",
    "Janub",
    "Jan.-G'arb",
    "G'arb",
    "Shim.-G'arb",
  ];
  const normalized = ((deg % 360) + 360) % 360;
  return dirs[Math.round(normalized / 45) % 8];
}

function buildSmoothPath(points) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX.toFixed(2)} ${p0.y.toFixed(2)}, ${midX.toFixed(2)} ${p1.y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  return d;
}

function applyTheme(theme) {
  state.theme = theme;
  const html = document.documentElement;
  const sun = document.getElementById("theme-icon-sun");
  const moon = document.getElementById("theme-icon-moon");
  if (theme === "light") {
    html.classList.remove("dark");
    html.classList.add("light");
    if (sun) sun.classList.add("hidden");
    if (moon) moon.classList.remove("hidden");
  } else {
    html.classList.remove("light");
    html.classList.add("dark");
    if (sun) sun.classList.remove("hidden");
    if (moon) moon.classList.add("hidden");
  }
  saveTheme(theme);
}

function renderHero() {
  const city = getActiveCity();
  const inCart = state.cartIds.includes(city.id);

  document.getElementById("hero-country").textContent = city.country;
  document.getElementById("hero-city-name").textContent = city.name;
  document.getElementById("hero-temp").textContent = `${city.temp}°`;
  document.getElementById("hero-condition").textContent = city.condition;
  document.getElementById("hero-date").textContent = formatUzbekDate();
  document.getElementById("hero-humidity").textContent = `${city.humidity}%`;
  document.getElementById("hero-wind-label").textContent =
    city.windDir.toUpperCase();
  document.getElementById("hero-wind").textContent = `${city.windSpeed} km/s`;
  document.getElementById("hero-pressure").textContent = `${city.pressure} hPa`;

  const imgEl = document.getElementById("hero-city-img");
  imgEl.src = city.image;
  imgEl.alt = `${city.name} shahri`;

  document.getElementById("hero-card-location").textContent =
    `${city.name}, ${city.countryCode}`;
  document.getElementById("hero-card-condition").textContent = city.condition;
  document.getElementById("hero-high").textContent = `↑ ${city.high}°`;
  document.getElementById("hero-low").textContent = `↓ ${city.low}°`;
  document.getElementById("hero-sunrise").textContent = city.sunrise;
  document.getElementById("hero-sunset").textContent = city.sunset;

  const heroAddBtn = document.getElementById("hero-add-savat");
  const heroAddIcon = document.getElementById("hero-add-savat-icon");
  const heroAddText = document.getElementById("hero-add-savat-text");
  heroAddBtn.classList.toggle("in-cart", inCart);
  heroAddIcon.textContent = inCart ? "✓" : "+";
  heroAddText.textContent = inCart ? "Savatda" : "Savatga qo'shish";

  const plusBtn = document.getElementById("hero-card-plus");
  plusBtn.classList.toggle("in-cart", inCart);
  plusBtn.querySelector(".plus-icon").classList.toggle("hidden", inCart);
  plusBtn.querySelector(".check-icon").classList.toggle("hidden", !inCart);
}

function renderCitiesGrid() {
  const grid = document.getElementById("cities-grid");
  grid.innerHTML = "";

  state.cities.forEach((city) => {
    const inCart = state.cartIds.includes(city.id);
    const isActive = city.id === state.selectedCityId;

    const card = document.createElement("article");
    card.className = `city-card tilt-card${isActive ? " active-city" : ""}`;

    card.innerHTML = `
      <img class="city-card-bg" src="${city.image}" alt="${city.name}" referrerpolicy="no-referrer" />
      <div class="city-card-scrim"></div>
      <div class="tilt-glare"></div>
      <button type="button" class="city-card-hit" aria-label="${city.name} ob-havosini ko'rish"></button>
      <div class="city-card-top">
        <span class="jonli-badge"><span class="jonli-dot"></span>JONLI</span>
        <button type="button" class="card-plus-btn${inCart ? " in-cart" : ""}" data-city-toggle="${city.id}" aria-label="${city.name} savatga qo'shish">
          <svg class="plus-icon${inCart ? " hidden" : ""}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
          <svg class="check-icon${inCart ? "" : " hidden"}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
        </button>
      </div>
      <div class="city-card-bottom">
        <div class="city-card-main">
          <div>
            <div class="city-country">${city.country}</div>
            <h3 class="city-name">${city.name}</h3>
          </div>
          <div class="city-temp">${city.temp}°</div>
        </div>
        <div class="city-card-meta">
          <span>${city.condition}</span>
          <span class="city-meta-minmax">↑ ${city.high}° &nbsp; ↓ ${city.low}°</span>
          <span class="city-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>
          </span>
        </div>
      </div>
    `;

    const toggleBtn = card.querySelector("[data-city-toggle]");
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCart(city.id);
    });

    card.querySelector(".city-card-hit").addEventListener("click", () => {
      selectCity(city.id, true);
    });

    attachTiltEffect(card);
    grid.appendChild(card);
  });
}

function renderHourlyChart() {
  const city = getActiveCity();
  const svg = document.getElementById("hourly-chart-svg");
  const tooltip = document.getElementById("chart-tooltip");
  const width = 960;
  const height = 240;
  const padX = 48;
  const padTop = 44;
  const padBottom = 46;

  const temps = city.hourly.map((h) => h.temp);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const range = Math.max(maxT - minT, 2);
  const usableW = width - padX * 2;
  const usableH = height - padTop - padBottom;

  const coords = city.hourly.map((h, i) => {
    const x =
      city.hourly.length === 1
        ? width / 2
        : padX + (i / (city.hourly.length - 1)) * usableW;
    const norm = (h.temp - minT) / range;
    const y = padTop + (1 - norm) * usableH;
    return { x, y, temp: h.temp, time: h.time };
  });

  const linePath = buildSmoothPath(coords);
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(2)} ${(height - padBottom + 10).toFixed(2)} L ${coords[0].x.toFixed(2)} ${(height - padBottom + 10).toFixed(2)} Z`;

  let gridLines = "";
  for (let i = 0; i < 4; i++) {
    const gy = padTop + (i / 3) * usableH;
    gridLines += `<line x1="${padX}" y1="${gy}" x2="${width - padX}" y2="${gy}" stroke="currentColor" stroke-opacity="0.06" stroke-dasharray="4 6" />`;
  }

  const labelsHtml = coords
    .map(
      (pt, idx) => `
      <g class="chart-node" data-idx="${idx}" style="cursor:pointer;">
        <text x="${pt.x}" y="${pt.y - 16}" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">${pt.temp}°</text>
        <text x="${pt.x}" y="${height - 10}" text-anchor="middle" fill="var(--text-muted)" font-size="12" font-weight="600">${pt.time}</text>
        <circle cx="${pt.x}" cy="${pt.y}" r="14" fill="transparent" />
        <circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="var(--bg)" stroke="var(--accent)" stroke-width="3" />
      </g>
    `,
    )
    .join("");

  svg.innerHTML = `
    <defs>
      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10d8b2" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#10d8b2" stop-opacity="0.0" />
      </linearGradient>
    </defs>
    ${gridLines}
    <path d="${areaPath}" fill="url(#areaGrad)" />
    <path class="chart-line-animate" d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" />
    ${labelsHtml}
  `;

  svg.querySelectorAll(".chart-node").forEach((node) => {
    node.addEventListener("mouseenter", () => {
      const idx = Number(node.getAttribute("data-idx"));
      const pt = coords[idx];
      tooltip.textContent = `${pt.time} — ${pt.temp}°C`;
      tooltip.style.left = `${(pt.x / width) * 100}%`;
      tooltip.style.top = `${(pt.y / height) * 100}%`;
      tooltip.classList.remove("hidden");
    });
    node.addEventListener("mouseleave", () => {
      tooltip.classList.add("hidden");
    });
  });
}

function renderForecastDetails() {
  const city = getActiveCity();
  const day = city.daily[state.selectedDayIndex] || city.daily[0];
  const rainVal = day ? day.rainChance : city.rainChance;
  const uvVal = day ? day.uvMax : city.uvIndex;
  const windVal = day ? day.windSpeed : city.windSpeed;

  document.getElementById("detail-rain").textContent = `${rainVal}%`;
  document.getElementById("detail-uv").textContent = `${uvVal}`;
  document.getElementById("detail-wind").textContent = `${windVal} km/s`;
  document.getElementById("detail-wind-dir").textContent = city.windDir;
  document.getElementById("detail-daylight").textContent =
    `${city.sunrise} — ${city.sunset}`;

  const strip = document.getElementById("weekly-strip");
  strip.innerHTML = "";

  city.daily.forEach((d, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `day-card${idx === state.selectedDayIndex ? " active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute(
      "aria-selected",
      idx === state.selectedDayIndex ? "true" : "false",
    );
    btn.innerHTML = `
      <div>
        <div class="day-name">${d.day}</div>
        <div class="day-cond">${d.condition}</div>
      </div>
      <div class="day-temps">
        <span class="day-high">${d.high}°</span>
        <span class="day-low">${d.low}°</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.selectedDayIndex = idx;
      renderForecastDetails();
    });
    strip.appendChild(btn);
  });
}

function renderSavat() {
  const badge = document.getElementById("savat-count-badge");
  const subtitle = document.getElementById("savat-subtitle");
  const body = document.getElementById("savat-body");
  const footer = document.getElementById("savat-footer");

  badge.textContent = String(state.cartIds.length);
  subtitle.textContent = `${state.cartIds.length} ta shahar solishtirishda`;

  const known = getAllKnownCities();
  const savedCities = state.cartIds
    .map((id) => known.find((c) => c.id === id))
    .filter(Boolean);

  if (savedCities.length === 0) {
    footer.classList.add("hidden");
    body.innerHTML = `
      <div class="drawer-empty">
        <svg width="68" height="68" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13" stroke="url(#obhavoRing)" stroke-width="5.5" />
        </svg>
        <h3>Savat hozircha bo'sh</h3>
        <p>Yoqqan shaharlarni qo'shing va ularning ob-havosini yonma-yon solishtiring.</p>
        <button type="button" id="empty-search-trigger" class="btn-primary">
          <span>Shahar qidirish</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>
        </button>
      </div>
    `;
    document
      .getElementById("empty-search-trigger")
      .addEventListener("click", () => {
        closeSavatDrawer();
        const input = document.getElementById("city-search-input");
        input.focus();
        input.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    return;
  }

  footer.classList.remove("hidden");
  const list = document.createElement("div");
  list.className = "drawer-items";

  savedCities.forEach((city) => {
    const item = document.createElement("div");
    item.className = "drawer-item";
    item.innerHTML = `
      <img class="drawer-item-thumb" src="${city.image}" alt="${city.name}" referrerpolicy="no-referrer" />
      <div class="drawer-item-info" role="button" tabindex="0">
        <div class="drawer-item-country">${city.country.toUpperCase()}</div>
        <div class="drawer-item-name">${city.name}</div>
        <div class="drawer-item-weather">
          <span class="drawer-item-temp">${city.temp}°</span>
          <span class="drawer-item-cond">${city.condition}</span>
        </div>
        <div class="drawer-item-stats">Namlik ${city.humidity}% · Shamol ${city.windSpeed} km/s</div>
      </div>
      <button type="button" class="drawer-remove-btn" aria-label="${city.name}ni savatdan o'chirish">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
      </button>
    `;

    item.querySelector(".drawer-item-info").addEventListener("click", () => {
      closeSavatDrawer();
      selectCity(city.id, true);
    });
    item.querySelector(".drawer-remove-btn").addEventListener("click", () => {
      toggleCart(city.id);
    });
    list.appendChild(item);
  });

  body.innerHTML = "";
  body.appendChild(list);
}

function toggleCart(cityId) {
  if (state.cartIds.includes(cityId)) {
    state.cartIds = state.cartIds.filter((id) => id !== cityId);
  } else {
    state.cartIds = [...state.cartIds, cityId];
  }
  saveCart();
  renderHero();
  renderCitiesGrid();
  renderSavat();
}

function selectCity(cityId, scrollTop = false) {
  state.selectedCityId = cityId;
  state.selectedDayIndex = 0;
  renderAll();
  const active = getActiveCity();
  refreshCityFromApi(active);
  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

async function refreshCityFromApi(city) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,pressure_msl,wind_speed_10m,wind_direction_10m,weather_code&hourly=temperature_2m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,uv_index_max,wind_speed_10m_max&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    if (!data.current) return;

    city.temp = Math.round(data.current.temperature_2m);
    city.humidity = Math.round(data.current.relative_humidity_2m);
    city.pressure = Math.round(data.current.pressure_msl || city.pressure);
    city.windSpeed = Math.round(data.current.wind_speed_10m);
    city.windDir = mapWindDir(data.current.wind_direction_10m || 0);
    city.condition = mapWmoCode(data.current.weather_code);

    if (
      data.daily &&
      data.daily.temperature_2m_max &&
      data.daily.temperature_2m_max.length > 0
    ) {
      city.high = Math.round(data.daily.temperature_2m_max[0]);
      city.low = Math.round(data.daily.temperature_2m_min[0]);
      if (data.daily.sunrise && data.daily.sunrise[0]) {
        city.sunrise = data.daily.sunrise[0].slice(11, 16);
      }
      if (data.daily.sunset && data.daily.sunset[0]) {
        city.sunset = data.daily.sunset[0].slice(11, 16);
      }
      if (
        data.daily.precipitation_probability_max &&
        data.daily.precipitation_probability_max[0] != null
      ) {
        city.rainChance = Math.round(
          data.daily.precipitation_probability_max[0],
        );
      }
      if (data.daily.uv_index_max && data.daily.uv_index_max[0] != null) {
        city.uvIndex = Math.round(data.daily.uv_index_max[0]);
      }

      const dayNames = ["YAK", "DUSH", "SESH", "CHOR", "PAY", "JUM", "SHAN"];
      city.daily = data.daily.time.slice(0, 7).map((dateStr, idx) => {
        const dt = new Date(`${dateStr}T12:00:00`);
        return {
          day: idx === 0 ? "BUGUN" : dayNames[dt.getDay()],
          condition: mapWmoCode(data.daily.weather_code[idx]),
          high: Math.round(data.daily.temperature_2m_max[idx]),
          low: Math.round(data.daily.temperature_2m_min[idx]),
          rainChance: Math.round(
            (data.daily.precipitation_probability_max &&
              data.daily.precipitation_probability_max[idx]) ??
              city.rainChance,
          ),
          uvMax: Math.round(
            (data.daily.uv_index_max && data.daily.uv_index_max[idx]) ??
              city.uvIndex,
          ),
          windSpeed: Math.round(
            (data.daily.wind_speed_10m_max &&
              data.daily.wind_speed_10m_max[idx]) ??
              city.windSpeed,
          ),
        };
      });
    }

    if (data.hourly && data.hourly.time && data.hourly.temperature_2m) {
      const hours = [];
      for (let i = 0; i < 24 && i < data.hourly.time.length; i += 3) {
        hours.push({
          time: data.hourly.time[i].slice(11, 16),
          temp: Math.round(data.hourly.temperature_2m[i]),
        });
      }
      if (hours.length >= 4) {
        city.hourly = hours;
      }
    }

    if (state.selectedCityId === city.id) {
      renderAll();
    } else {
      renderCitiesGrid();
      renderSavat();
    }
  } catch {
    return;
  }
}

function openSavatDrawer() {
  const backdrop = document.getElementById("savat-backdrop");
  const drawer = document.getElementById("savat-drawer");
  backdrop.classList.remove("hidden");
  requestAnimationFrame(() => {
    backdrop.classList.add("open");
    drawer.classList.add("open");
  });
  drawer.setAttribute("aria-hidden", "false");
}

function closeSavatDrawer() {
  const backdrop = document.getElementById("savat-backdrop");
  const drawer = document.getElementById("savat-drawer");
  backdrop.classList.remove("open");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    backdrop.classList.add("hidden");
  }, 260);
}

function setupSearch() {
  const form = document.getElementById("city-search-form");
  const input = document.getElementById("city-search-input");
  const dropdown = document.getElementById("search-dropdown");
  let searchTimer = null;

  function renderDropdown(items) {
    if (items.length === 0) {
      dropdown.classList.add("hidden");
      dropdown.innerHTML = "";
      return;
    }
    dropdown.innerHTML = items
      .map(
        (item, index) => `
        <button type="button" class="search-option" data-search-idx="${index}" role="option">
          <span class="search-option-main">
            <span class="search-option-name">${item.name}</span>
            <span class="search-option-sub">${item.subtitle}</span>
          </span>
          <span class="search-option-temp">${item.tempLabel}</span>
        </button>
      `,
      )
      .join("");
    dropdown.classList.remove("hidden");

    dropdown.querySelectorAll(".search-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = items[Number(btn.getAttribute("data-search-idx"))];
        dropdown.classList.add("hidden");
        input.value = "";
        if (picked.cityId) {
          selectCity(picked.cityId, false);
        } else if (picked.geo) {
          const newId = `geo-${picked.geo.id}`;
          if (!state.customCities[newId]) {
            state.customCities[newId] = {
              id: newId,
              name: picked.geo.name,
              country:
                `${picked.geo.name}, ${picked.geo.country || ""}`.replace(
                  /,\s*$/,
                  "",
                ),
              countryCode: (picked.geo.country_code || "GL").toUpperCase(),
              lat: picked.geo.latitude,
              lon: picked.geo.longitude,
              temp: 10,
              condition: "Bulutli",
              high: 14,
              low: 6,
              humidity: 72,
              windSpeed: 6,
              windDir: "Shimol",
              pressure: 1018,
              sunrise: "07:15",
              sunset: "17:05",
              rainChance: 25,
              uvIndex: 3,
              image: "./images/city_samarkand_1796225628611.jpg",
              hourly: CITIES[3].hourly.map((h) => ({ ...h })),
              daily: CITIES[3].daily.map((d) => ({ ...d })),
            };
          }
          selectCity(newId, false);
        }
      });
    });
  }

  async function handleQuery(q) {
    const clean = q.trim().toLowerCase();
    if (!clean) {
      renderDropdown([]);
      return;
    }

    const localMatches = state.cities
      .filter(
        (c) =>
          c.name.toLowerCase().includes(clean) ||
          c.country.toLowerCase().includes(clean),
      )
      .map((c) => ({
        cityId: c.id,
        name: c.name,
        subtitle: c.country,
        tempLabel: `${c.temp}°`,
      }));

    if (localMatches.length > 0) {
      renderDropdown(localMatches.slice(0, 5));
    }

    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q.trim())}&count=5&language=en`,
      );
      if (!res.ok) return;
      const data = await res.json();
      if (!data.results || data.results.length === 0) return;

      const merged = [...localMatches];
      data.results.forEach((r) => {
        const exists = merged.some(
          (m) => m.name.toLowerCase() === r.name.toLowerCase(),
        );
        if (!exists) {
          merged.push({
            name: r.name,
            subtitle: [r.admin1, r.country].filter(Boolean).join(", "),
            tempLabel: r.country_code || "→",
            geo: r,
          });
        }
      });
      renderDropdown(merged.slice(0, 6));
    } catch {
      const fallbackExtra = EXTRA_UZ_CITIES.filter((c) =>
        c.name.toLowerCase().includes(clean),
      ).map((c) => ({
        cityId: "namangan",
        name: c.name,
        subtitle: c.country,
        tempLabel: "10°",
      }));
      if (localMatches.length === 0 && fallbackExtra.length > 0) {
        renderDropdown(fallbackExtra);
      }
    }
  }

  input.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      handleQuery(input.value);
    }, 140);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const firstOption = dropdown.querySelector(".search-option");
    if (firstOption) {
      firstOption.click();
      return;
    }
    const clean = input.value.trim().toLowerCase();
    const match = state.cities.find((c) =>
      c.name.toLowerCase().includes(clean),
    );
    if (match) {
      selectCity(match.id, false);
      input.value = "";
    }
  });

  document.addEventListener("click", (e) => {
    if (!form.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.add("hidden");
    }
  });
}

function attachTiltEffect(el) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 9;
    const ry = (x - 0.5) * 11;
    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
  });
}

function setupCursorParticles() {
  if (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const canvas = document.getElementById("particle-canvas");
  const ring = document.getElementById("cursor-ring");
  const ctx = canvas.getContext("2d");
  const palette = ["#10d8b2", "#38bdf8", "#a3e635", "#fbbf24", "#fb7185"];
  const particles = [];
  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let lastSpawn = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    ring.classList.add("active");

    const target = e.target;
    const isInteractive =
      target &&
      target.closest &&
      target.closest("a, button, input, .city-card, .day-card");
    ring.classList.toggle("hovered", Boolean(isInteractive));

    const now = performance.now();
    if (now - lastSpawn > 16) {
      lastSpawn = now;
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: mouseX + (Math.random() - 0.5) * 8,
          y: mouseY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4 - 0.2,
          radius: Math.random() * 3.2 + 2,
          alpha: 0.9,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    }
  });

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ringX += (mouseX - ringX) * 0.25;
    ringY += (mouseY - ringY) * 0.25;
    const offset = ring.classList.contains("hovered") ? 22 : 14;
    ring.style.transform = `translate3d(${(ringX - offset).toFixed(1)}px, ${(ringY - offset).toFixed(1)}px, 0)`;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.025;
      p.radius *= 0.97;
      if (p.alpha <= 0.02 || p.radius <= 0.4) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function setupScrollNav() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = ["home", "cities", "forecast"].map((id) =>
    document.getElementById(id),
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("data-section") === entry.target.id,
            );
          });
        }
      });
    },
    { threshold: 0.35 },
  );

  sections.forEach((sec) => {
    if (sec) observer.observe(sec);
  });
}

function renderAll() {
  renderHero();
  renderCitiesGrid();
  renderHourlyChart();
  renderForecastDetails();
  renderSavat();
}

function init() {
  applyTheme(state.theme);
  attachTiltEffect(document.getElementById("hero-tilt-card"));
  renderAll();
  setupSearch();
  setupCursorParticles();
  setupScrollNav();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  document
    .getElementById("savat-open-btn")
    .addEventListener("click", openSavatDrawer);
  document
    .getElementById("savat-close-btn")
    .addEventListener("click", closeSavatDrawer);
  document
    .getElementById("savat-backdrop")
    .addEventListener("click", closeSavatDrawer);

  document.getElementById("hero-add-savat").addEventListener("click", () => {
    toggleCart(state.selectedCityId);
  });

  document.getElementById("hero-card-plus").addEventListener("click", () => {
    toggleCart(state.selectedCityId);
  });

  document.getElementById("savat-clear-btn").addEventListener("click", () => {
    state.cartIds = [];
    saveCart();
    renderHero();
    renderCitiesGrid();
    renderSavat();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSavatDrawer();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
