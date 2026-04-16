import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants/theme';

const PRAYER_ARABIC = {
  Fajr: 'الفجر',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء',
};

export default function NextPrayerBanner({ nextPrayer, countdown }) {
  if (!nextPrayer) return null;
  return (
    <View style={styles.banner}>
      <View style={styles.left}>
        <Text style={styles.label}>Next Prayer</Text>
        <Text style={styles.prayerName}>{nextPrayer.name}</Text>
        <Text style={styles.arabic}>{PRAYER_ARABIC[nextPrayer.name]}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.right}>
        <Text style={styles.label}>Adhan in</Text>
        <Text style={styles.countdown}>{countdown}</Text>
        <Text style={styles.prayerTime}>{nextPrayer.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    marginBottom: 0,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    elevation: 3,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  left: { flex: 1, alignItems: 'flex-start' },
  right: { flex: 1, alignItems: 'flex-end' },
  divider: { width: 1, height: 50, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: Spacing.md },
  label: { color: Colors.accentLight, fontSize: 11, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase' },
  prayerName: { color: Colors.white, fontSize: 24, fontWeight: '800', marginTop: 2 },
  arabic: { color: Colors.accent, fontSize: 16, fontWeight: '600' },
  countdown: { color: Colors.accent, fontSize: 28, fontWeight: '800', marginTop: 2 },
  prayerTime: { color: Colors.accentLight, fontSize: 14, marginTop: 1 },
});
