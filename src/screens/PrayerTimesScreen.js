import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  RefreshControl, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { IQAMA_OFFSETS } from '../constants/masjidInfo';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import NextPrayerBanner from '../components/NextPrayerBanner';

const PRAYER_ICONS = { Fajr: '🌙', Sunrise: '🌅', Dhuhr: '☀️', Asr: '🌤', Maghrib: '🌇', Isha: '🌃' };

function addMinutes(timeStr, mins) {
  if (!timeStr || !mins) return null;
  const [time, period] = timeStr.split(' ');
  let [h, m] = time.split(':').map(Number);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  const total = h * 60 + m + mins;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  const np = nh >= 12 ? 'PM' : 'AM';
  const displayH = nh % 12 || 12;
  return `${displayH}:${String(nm).padStart(2, '0')} ${np}`;
}

export default function PrayerTimesScreen() {
  const { prayerTimes, loading, error, currentDate, setCurrentDate, nextPrayer, countdown, refresh } = usePrayerTimes();
  const [viewMode, setViewMode] = useState('today'); // 'today' | 'weekly'

  function changeDate(delta) {
    const d = new Date(currentDate);
    d.setDate(d.getDate() + delta);
    setCurrentDate(d);
  }

  const isToday = currentDate.toDateString() === new Date().toDateString();

  const dateStr = currentDate.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });

  const prayers = prayerTimes
    ? [
        { name: 'Fajr', adhan: prayerTimes.Fajr, iqama: addMinutes(prayerTimes.Fajr, IQAMA_OFFSETS.Fajr) },
        { name: 'Sunrise', adhan: prayerTimes.Sunrise, iqama: null },
        { name: 'Dhuhr', adhan: prayerTimes.Dhuhr, iqama: addMinutes(prayerTimes.Dhuhr, IQAMA_OFFSETS.Dhuhr) },
        { name: 'Asr', adhan: prayerTimes.Asr, iqama: addMinutes(prayerTimes.Asr, IQAMA_OFFSETS.Asr) },
        { name: 'Maghrib', adhan: prayerTimes.Maghrib, iqama: addMinutes(prayerTimes.Maghrib, IQAMA_OFFSETS.Maghrib) },
        { name: 'Isha', adhan: prayerTimes.Isha, iqama: addMinutes(prayerTimes.Isha, IQAMA_OFFSETS.Isha) },
      ]
    : [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Prayer Times</Text>
        <Text style={styles.headerSubtitle}>Woodbridge, VA · ISNA Method</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Next Prayer Banner (today only) */}
        {isToday && nextPrayer && !loading && (
          <NextPrayerBanner nextPrayer={nextPrayer} countdown={countdown} />
        )}

        {/* Date Navigator */}
        <View style={styles.dateNav}>
          <TouchableOpacity onPress={() => changeDate(-1)} style={styles.navBtn}>
            <Ionicons name="chevron-back" size={22} color={Colors.primary} />
          </TouchableOpacity>
          <View style={styles.dateCenter}>
            <Text style={styles.dateText}>{dateStr}</Text>
            {prayerTimes?.hijri && (
              <Text style={styles.hijriText}>
                {prayerTimes.hijri.day} {prayerTimes.hijri.month.en} {prayerTimes.hijri.year} AH
              </Text>
            )}
          </View>
          <TouchableOpacity onPress={() => changeDate(1)} style={styles.navBtn}>
            <Ionicons name="chevron-forward" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {!isToday && (
          <TouchableOpacity style={styles.todayBtn} onPress={() => setCurrentDate(new Date())}>
            <Text style={styles.todayBtnText}>Back to Today</Text>
          </TouchableOpacity>
        )}

        {/* Prayer Cards */}
        {error ? (
          <View style={styles.errorContainer}>
            <Ionicons name="wifi-outline" size={40} color={Colors.textMuted} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={refresh}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading prayer times...</Text>
          </View>
        ) : (
          <>
            <View style={styles.tableCard}>
              <View style={styles.tableHeader}>
                <Text style={[styles.thText, { flex: 2 }]}>Prayer</Text>
                <Text style={[styles.thText, { flex: 2, textAlign: 'center' }]}>Adhan</Text>
                <Text style={[styles.thText, { flex: 2, textAlign: 'center' }]}>Iqama</Text>
              </View>
              {prayers.map((p, i) => {
                const isNext = isToday && nextPrayer?.name === p.name;
                return (
                  <View
                    key={p.name}
                    style={[
                      styles.row,
                      isNext && styles.nextRow,
                      i < prayers.length - 1 && styles.rowBorder,
                    ]}
                  >
                    <View style={[styles.nameCell, { flex: 2 }]}>
                      <Text style={styles.icon}>{PRAYER_ICONS[p.name]}</Text>
                      <View>
                        <Text style={[styles.prayerName, isNext && styles.nextText]}>{p.name}</Text>
                        {isNext && <Text style={styles.nextLabel}>Next</Text>}
                      </View>
                    </View>
                    <Text style={[styles.timeText, { flex: 2, textAlign: 'center' }, isNext && styles.nextText]}>
                      {p.adhan}
                    </Text>
                    <Text style={[styles.timeText, { flex: 2, textAlign: 'center' }, isNext && styles.nextText]}>
                      {p.iqama || '—'}
                    </Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.noteCard}>
              <Ionicons name="information-circle-outline" size={18} color={Colors.textMuted} />
              <Text style={styles.noteText}>
                Iqama times are approximate. Please arrive early. Jumu'ah at 1:30 PM every Friday.
              </Text>
            </View>
          </>
        )}

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.primary },
  scroll: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: Spacing.xl },

  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  headerTitle: { color: Colors.white, fontSize: 24, fontWeight: '800' },
  headerSubtitle: { color: Colors.accentLight, fontSize: 13, marginTop: 2 },

  dateNav: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  navBtn: { padding: Spacing.sm },
  dateCenter: { flex: 1, alignItems: 'center' },
  dateText: { fontSize: 15, fontWeight: '700', color: Colors.text },
  hijriText: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },

  todayBtn: {
    alignSelf: 'center', marginTop: Spacing.sm,
    paddingHorizontal: Spacing.md, paddingVertical: 5,
    backgroundColor: Colors.primary, borderRadius: BorderRadius.full,
  },
  todayBtnText: { color: Colors.white, fontSize: 12, fontWeight: '600' },

  tableCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    margin: Spacing.md,
    padding: Spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: 4,
  },
  thText: { fontSize: 11, fontWeight: '700', color: Colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },

  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 4, borderRadius: 8 },
  rowBorder: { borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  nextRow: { backgroundColor: Colors.surfaceAlt, paddingHorizontal: 8 },

  nameCell: { flexDirection: 'row', alignItems: 'center' },
  icon: { fontSize: 18, marginRight: 8 },
  prayerName: { fontSize: 15, fontWeight: '600', color: Colors.text },
  nextText: { color: Colors.primary, fontWeight: '700' },
  nextLabel: { fontSize: 10, color: Colors.primary, fontWeight: '700' },
  timeText: { fontSize: 14, color: Colors.text },

  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.sm,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  noteText: { flex: 1, marginLeft: Spacing.sm, fontSize: 13, color: Colors.textSecondary, lineHeight: 18 },

  loadingContainer: { alignItems: 'center', paddingVertical: 48 },
  loadingText: { color: Colors.textMuted, fontSize: 14 },
  errorContainer: { alignItems: 'center', paddingVertical: 48 },
  errorText: { color: Colors.textMuted, fontSize: 14, marginTop: Spacing.sm, textAlign: 'center' },
  retryBtn: {
    marginTop: Spacing.sm, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xs,
    backgroundColor: Colors.primary, borderRadius: BorderRadius.full,
  },
  retryText: { color: Colors.white, fontWeight: '600', fontSize: 14 },
});
