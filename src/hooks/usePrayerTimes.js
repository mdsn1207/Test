import { useState, useEffect, useCallback } from 'react';
import { MASJID_INFO, PRAYER_CALCULATION_METHOD } from '../constants/masjidInfo';

const BASE_URL = 'https://api.aladhan.com/v1';

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  if (modifier === 'PM' && hours !== 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function formatTo12Hour(time24) {
  if (!time24) return '';
  const [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${h}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function usePrayerTimes() {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState(null);
  const [countdown, setCountdown] = useState('');

  const fetchPrayerTimes = useCallback(async (date = new Date()) => {
    try {
      setLoading(true);
      setError(null);
      const dateStr = `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
      const url = `${BASE_URL}/timingsByCity/${dateStr}?city=${MASJID_INFO.city}&country=${MASJID_INFO.country}&state=${MASJID_INFO.state}&method=${PRAYER_CALCULATION_METHOD}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.code === 200) {
        const timings = data.data.timings;
        setPrayerTimes({
          Fajr: formatTo12Hour(timings.Fajr),
          Sunrise: formatTo12Hour(timings.Sunrise),
          Dhuhr: formatTo12Hour(timings.Dhuhr),
          Asr: formatTo12Hour(timings.Asr),
          Maghrib: formatTo12Hour(timings.Maghrib),
          Isha: formatTo12Hour(timings.Isha),
          date: data.data.date,
          hijri: data.data.date.hijri,
          gregorian: data.data.date.gregorian,
        });
      } else {
        setError('Failed to load prayer times');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMonthlyTimes = useCallback(async (month, year) => {
    try {
      const url = `${BASE_URL}/calendarByCity/${year}/${month}?city=${MASJID_INFO.city}&country=${MASJID_INFO.country}&state=${MASJID_INFO.state}&method=${PRAYER_CALCULATION_METHOD}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.code === 200) return data.data;
      return null;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    fetchPrayerTimes(currentDate);
  }, [currentDate, fetchPrayerTimes]);

  // Calculate next prayer & countdown
  useEffect(() => {
    if (!prayerTimes) return;

    const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    const interval = setInterval(() => {
      const now = new Date();
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      let found = null;
      for (const name of prayers) {
        const pMinutes = parseTimeToMinutes(prayerTimes[name]);
        if (pMinutes > nowMinutes) {
          found = { name, time: prayerTimes[name], minutesLeft: pMinutes - nowMinutes };
          break;
        }
      }
      if (!found) {
        // Next is Fajr tomorrow
        const fajrMinutes = parseTimeToMinutes(prayerTimes.Fajr);
        const minutesLeft = 1440 - nowMinutes + fajrMinutes;
        found = { name: 'Fajr', time: prayerTimes.Fajr, minutesLeft };
      }
      setNextPrayer(found);
      const h = Math.floor(found.minutesLeft / 60);
      const m = found.minutesLeft % 60;
      setCountdown(h > 0 ? `${h}h ${m}m` : `${m}m`);
    }, 30000);

    // Run immediately
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const prayers2 = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    let found = null;
    for (const name of prayers2) {
      const pMinutes = parseTimeToMinutes(prayerTimes[name]);
      if (pMinutes > nowMinutes) {
        found = { name, time: prayerTimes[name], minutesLeft: pMinutes - nowMinutes };
        break;
      }
    }
    if (!found) {
      const fajrMinutes = parseTimeToMinutes(prayerTimes.Fajr);
      const minutesLeft = 1440 - nowMinutes + fajrMinutes;
      found = { name: 'Fajr', time: prayerTimes.Fajr, minutesLeft };
    }
    setNextPrayer(found);
    const h = Math.floor(found.minutesLeft / 60);
    const m = found.minutesLeft % 60;
    setCountdown(h > 0 ? `${h}h ${m}m` : `${m}m`);

    return () => clearInterval(interval);
  }, [prayerTimes]);

  return {
    prayerTimes,
    loading,
    error,
    currentDate,
    setCurrentDate,
    nextPrayer,
    countdown,
    refresh: () => fetchPrayerTimes(currentDate),
    fetchMonthlyTimes,
  };
}
