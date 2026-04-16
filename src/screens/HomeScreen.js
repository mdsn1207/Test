import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  RefreshControl, StatusBar, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/theme';
import { MASJID_INFO, IQAMA_OFFSETS } from '../constants/masjidInfo';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import PrayerRow from '../components/PrayerRow';
import NextPrayerBanner from '../components/NextPrayerBanner';

const QUICK_LINKS = [
  { icon: 'time-outline', label: 'Prayer\nTimes', tab: 'Prayer Times', color: '#2E7D32' },
  { icon: 'calendar-outline', label: 'Events', tab: 'Events', color: '#1565C0' },
  { icon: 'heart-outline', label: 'Donate', tab: 'Donate', color: '#B71C1C' },
  { icon: 'information-circle-outline', label: 'About Us', tab: 'More', color: '#4A148C' },
];

export default function HomeScreen({ navigation }) {
  const { prayerTimes, loading, error, nextPrayer, countdown, refresh } = usePrayerTimes();

  const todayStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const hijriStr = prayerTimes?.hijri
    ? `${prayerTimes.hijri.day} ${prayerTimes.hijri.month.en} ${prayerTimes.hijri.year} AH`
    : '';

  function addMinutes(timeStr, mins) {
    if (!timeStr) return '';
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
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} tintColor={Colors.white} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.masjidName}>{MASJID_INFO.name}</Text>
            <Text style={styles.headerDate}>{todayStr}</Text>
            {hijriStr ? <Text style={styles.hijriDate}>{hijriStr}</Text> : null}
          </View>
          <View style={styles.logoContainer}>
            <Text style={styles.arabicCalligraphy}>بِسْمِ اللّٰهِ</Text>
          </View>
        </View>

        {/* Next Prayer Banner */}
        {nextPrayer && !loading && (
          <NextPrayerBanner nextPrayer={nextPrayer} countdown={countdown} />
        )}

        {/* Quick Links */}
        <View style={styles.quickLinks}>
          {QUICK_LINKS.map((link) => (
            <TouchableOpacity
              key={link.tab}
              style={styles.quickLink}
              onPress={() => navigation.navigate(link.tab)}
              activeOpacity={0.8}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: link.color + '18' }]}>
                <Ionicons name={link.icon} size={26} color={link.color} />
              </View>
              <Text style={styles.quickLinkLabel}>{link.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Today's Prayer Times */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="time" size={20} color={Colors.primary} />
            <Text style={styles.cardTitle}>Today's Prayer Times</Text>
          </View>

          {error ? (
            <View style={styles.errorContainer}>
              <Ionicons name="wifi-outline" size={32} color={Colors.textMuted} />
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
              <View style={styles.tableHeader}>
                <Text style={[styles.tableHeaderText, { flex: 2 }]}>Prayer</Text>
                <Text style={[styles.tableHeaderText, { flex: 2, textAlign: 'center' }]}>Adhan</Text>
                <Text style={[styles.tableHeaderText, { flex: 2, textAlign: 'center' }]}>Iqama</Text>
              </View>
              {prayers.map((p, i) => (
                <PrayerRow
                  key={p.name}
                  prayer={p}
                  isNext={nextPrayer?.name === p.name}
                  isLast={i === prayers.length - 1}
                />
              ))}
            </>
          )}
        </View>

        {/* Announcement placeholder */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="megaphone" size={20} color={Colors.primary} />
            <Text style={styles.cardTitle}>Announcements</Text>
          </View>
          <View style={styles.announcementItem}>
            <View style={styles.announcementDot} />
            <Text style={styles.announcementText}>
              Jumu'ah (Friday Prayer) at 1:30 PM — Please arrive early.
            </Text>
          </View>
          <View style={styles.announcementItem}>
            <View style={styles.announcementDot} />
            <Text style={styles.announcementText}>
              Weekend Islamic School registration is now open for the new semester.
            </Text>
          </View>
          <View style={styles.announcementItem}>
            <View style={styles.announcementDot} />
            <Text style={styles.announcementText}>
              Sisters' Halaqa every Saturday after Maghrib.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.viewMoreBtn}
            onPress={() => navigation.navigate('Events')}
          >
            <Text style={styles.viewMoreText}>View All Events</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Donate CTA */}
        <TouchableOpacity
          style={styles.donateCard}
          onPress={() => navigation.navigate('Donate')}
          activeOpacity={0.85}
        >
          <View>
            <Text style={styles.donateTitle}>Support Your Masjid</Text>
            <Text style={styles.donateSubtitle}>Your donation keeps our doors open</Text>
          </View>
          <View style={styles.donateBtnInline}>
            <Ionicons name="heart" size={16} color={Colors.white} />
            <Text style={styles.donateBtnText}>Donate</Text>
          </View>
        </TouchableOpacity>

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
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  masjidName: { color: Colors.white, fontSize: 22, fontWeight: '800', letterSpacing: 0.3 },
  headerDate: { color: Colors.accentLight, fontSize: 13, marginTop: 2 },
  hijriDate: { color: Colors.accent, fontSize: 12, marginTop: 1 },
  logoContainer: { alignItems: 'center', justifyContent: 'center' },
  arabicCalligraphy: { color: Colors.accent, fontSize: 18, fontWeight: '700' },

  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginTop: -Spacing.md,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  quickLink: { alignItems: 'center', flex: 1 },
  quickLinkIcon: {
    width: 52, height: 52, borderRadius: BorderRadius.md,
    alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  quickLinkLabel: { fontSize: 11, fontWeight: '600', color: Colors.text, textAlign: 'center' },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    margin: Spacing.md,
    marginBottom: 0,
    padding: Spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginLeft: Spacing.xs },

  tableHeader: {
    flexDirection: 'row', paddingVertical: 6,
    borderBottomWidth: 1, borderBottomColor: Colors.border, marginBottom: 4,
  },
  tableHeaderText: { fontSize: 12, fontWeight: '600', color: Colors.textMuted, flex: 2 },

  loadingContainer: { alignItems: 'center', paddingVertical: Spacing.lg },
  loadingText: { color: Colors.textMuted, fontSize: 14 },

  errorContainer: { alignItems: 'center', paddingVertical: Spacing.lg },
  errorText: { color: Colors.textMuted, fontSize: 14, marginTop: Spacing.sm, textAlign: 'center' },
  retryBtn: {
    marginTop: Spacing.sm, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xs,
    backgroundColor: Colors.primary, borderRadius: BorderRadius.full,
  },
  retryText: { color: Colors.white, fontWeight: '600', fontSize: 14 },

  announcementItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Spacing.sm },
  announcementDot: {
    width: 7, height: 7, borderRadius: 4,
    backgroundColor: Colors.accent, marginTop: 5, marginRight: Spacing.sm,
  },
  announcementText: { flex: 1, fontSize: 14, color: Colors.text, lineHeight: 20 },
  viewMoreBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end',
    paddingTop: Spacing.xs, marginTop: Spacing.xs,
  },
  viewMoreText: { color: Colors.primary, fontWeight: '600', fontSize: 14, marginRight: 2 },

  donateCard: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    margin: Spacing.md,
    marginBottom: 0,
    padding: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
  },
  donateTitle: { color: Colors.white, fontSize: 17, fontWeight: '700' },
  donateSubtitle: { color: Colors.accentLight, fontSize: 13, marginTop: 2 },
  donateBtnInline: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full,
  },
  donateBtnText: { color: Colors.white, fontWeight: '700', fontSize: 14, marginLeft: 5 },
});
