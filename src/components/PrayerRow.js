import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, BorderRadius } from '../constants/theme';

const PRAYER_ICONS = {
  Fajr: '🌙',
  Sunrise: '🌅',
  Dhuhr: '☀️',
  Asr: '🌤',
  Maghrib: '🌇',
  Isha: '🌃',
};

export default function PrayerRow({ prayer, isNext, isLast }) {
  return (
    <View style={[styles.row, isNext && styles.nextRow, !isLast && styles.borderBottom]}>
      <View style={[styles.nameCell, { flex: 2 }]}>
        <Text style={styles.icon}>{PRAYER_ICONS[prayer.name]}</Text>
        <Text style={[styles.prayerName, isNext && styles.nextText]}>{prayer.name}</Text>
        {isNext && <View style={styles.nextBadge}><Text style={styles.nextBadgeText}>Next</Text></View>}
      </View>
      <Text style={[styles.time, { flex: 2, textAlign: 'center' }, isNext && styles.nextText]}>
        {prayer.adhan}
      </Text>
      <Text style={[styles.time, { flex: 2, textAlign: 'center' }, isNext && styles.nextText]}>
        {prayer.iqama || '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 6,
  },
  borderBottom: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  nextRow: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: 8,
  },
  nameCell: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: { fontSize: 16, marginRight: 6 },
  prayerName: { fontSize: 14, fontWeight: '600', color: Colors.text },
  nextText: { color: Colors.primaryLight, fontWeight: '700' },
  time: { fontSize: 14, color: Colors.text },
  nextBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    marginLeft: 6,
  },
  nextBadgeText: { color: Colors.white, fontSize: 9, fontWeight: '700' },
});
