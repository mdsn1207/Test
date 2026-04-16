export const MASJID_INFO = {
  name: 'Woodbridge Masjid',
  fullName: 'Islamic Center of Woodbridge',
  tagline: 'Serving the Muslim Community',
  address: '13901 Noblewood Plaza, Woodbridge, VA 22193',
  city: 'Woodbridge',
  state: 'VA',
  country: 'US',
  phone: '+1 (703) 670-8080',
  email: 'info@woodbridgemasjid.com',
  website: 'https://woodbridgemasjid.com',
  donateUrl: 'https://woodbridgemasjid.com/donate',
  eventsUrl: 'https://woodbridgemasjid.com/events',
  facebook: 'https://www.facebook.com/WoodbridgeMasjid',
  youtube: 'https://www.youtube.com/@WoodbridgeMasjid',
  latitude: 38.6532,
  longitude: -77.2631,
};

// Aladhan calculation method 2 = Islamic Society of North America (ISNA)
export const PRAYER_CALCULATION_METHOD = 2;

// Prayer names
export const PRAYER_NAMES = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
export const PRAYER_NAMES_ARABIC = ['الفجر', 'الشروق', 'الظهر', 'العصر', 'المغرب', 'العشاء'];

// Iqama offsets in minutes (configurable)
export const IQAMA_OFFSETS = {
  Fajr: 20,
  Dhuhr: 15,
  Asr: 15,
  Maghrib: 5,
  Isha: 15,
};
