import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { MASJID_INFO } from '../constants/masjidInfo';

function InfoRow({ icon, label, value, onPress, color }) {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper style={styles.infoRow} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.infoIcon, { backgroundColor: (color || Colors.primary) + '18' }]}>
        <Ionicons name={icon} size={20} color={color || Colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={[styles.infoValue, onPress && { color: color || Colors.primary }]}>{value}</Text>
      </View>
      {onPress && <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />}
    </Wrapper>
  );
}

export default function ContactScreen() {
  const SERVICES = [
    'Daily Prayers (5 times)',
    "Jumu'ah (Friday Prayer)",
    'Quran Classes for All Ages',
    'Weekend Islamic School',
    "Sisters' Programs",
    'Youth Activities',
    'New Muslim Support',
    'Marriage Services',
    'Funeral Services (Janazah)',
    'Counseling & Community Support',
    'Zakat Distribution',
    'Food Bank & Community Service',
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>About & Contact</Text>
          <Text style={styles.headerSubtitle}>{MASJID_INFO.fullName}</Text>
        </View>

        {/* About Card */}
        <View style={styles.card}>
          <Text style={styles.arabicBismillah}>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ</Text>
          <Text style={styles.aboutText}>
            Woodbridge Masjid (Islamic Center of Woodbridge) serves the growing Muslim community in Prince William County, Virginia. We are committed to providing a welcoming spiritual home for Muslims of all backgrounds and offering services that strengthen faith, family, and community.
          </Text>
        </View>

        {/* Contact Info */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contact Information</Text>

          <InfoRow
            icon="location"
            label="Address"
            value={MASJID_INFO.address}
            onPress={() => Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(MASJID_INFO.address)}`)}
          />
          <View style={styles.divider} />
          <InfoRow
            icon="call"
            label="Phone"
            value={MASJID_INFO.phone}
            onPress={() => Linking.openURL(`tel:${MASJID_INFO.phone}`)}
          />
          <View style={styles.divider} />
          <InfoRow
            icon="mail"
            label="Email"
            value={MASJID_INFO.email}
            onPress={() => Linking.openURL(`mailto:${MASJID_INFO.email}`)}
          />
          <View style={styles.divider} />
          <InfoRow
            icon="globe"
            label="Website"
            value={MASJID_INFO.website.replace('https://', '')}
            onPress={() => Linking.openURL(MASJID_INFO.website)}
          />
        </View>

        {/* Hours */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Masjid Hours</Text>
          <View style={styles.hoursTable}>
            {[
              { day: 'Monday – Thursday', hours: 'Fajr to Isha + 30 min' },
              { day: 'Friday', hours: 'Fajr to Isha + 30 min\nJumu\'ah at 1:30 PM' },
              { day: 'Saturday', hours: 'Fajr to Isha + 30 min\nIslamic School 9 AM–12 PM' },
              { day: 'Sunday', hours: 'Fajr to Isha + 30 min\nIslamic School 9 AM–12 PM' },
            ].map((row, i) => (
              <View key={row.day} style={[styles.hoursRow, i > 0 && { borderTopWidth: 0.5, borderTopColor: Colors.border }]}>
                <Text style={styles.hoursDay}>{row.day}</Text>
                <Text style={styles.hoursTime}>{row.hours}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Services */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Our Services</Text>
          <View style={styles.servicesGrid}>
            {SERVICES.map(s => (
              <View key={s} style={styles.serviceItem}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
                <Text style={styles.serviceText}>{s}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Social Links */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Follow Us</Text>
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={[styles.socialBtn, { backgroundColor: '#1877F220' }]}
              onPress={() => Linking.openURL(MASJID_INFO.facebook)}
            >
              <Ionicons name="logo-facebook" size={22} color="#1877F2" />
              <Text style={[styles.socialLabel, { color: '#1877F2' }]}>Facebook</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialBtn, { backgroundColor: '#FF000020' }]}
              onPress={() => Linking.openURL(MASJID_INFO.youtube)}
            >
              <Ionicons name="logo-youtube" size={22} color="#FF0000" />
              <Text style={[styles.socialLabel, { color: '#FF0000' }]}>YouTube</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialBtn, { backgroundColor: Colors.primary + '18' }]}
              onPress={() => Linking.openURL(MASJID_INFO.website)}
            >
              <Ionicons name="globe-outline" size={22} color={Colors.primary} />
              <Text style={[styles.socialLabel, { color: Colors.primary }]}>Website</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Get Directions */}
        <TouchableOpacity
          style={styles.directionsBtn}
          onPress={() => Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(MASJID_INFO.address)}`)}
          activeOpacity={0.85}
        >
          <Ionicons name="navigate" size={20} color={Colors.white} />
          <Text style={styles.directionsBtnText}>Get Directions</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.version}>Woodbridge Masjid App v1.0.0</Text>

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
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: Spacing.md },

  arabicBismillah: { fontSize: 16, color: Colors.primary, textAlign: 'center', marginBottom: Spacing.sm, fontWeight: '600' },
  aboutText: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },

  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.xs },
  infoIcon: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center', marginRight: Spacing.sm,
  },
  infoLabel: { fontSize: 11, color: Colors.textMuted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.3 },
  infoValue: { fontSize: 14, color: Colors.text, marginTop: 1 },
  divider: { height: 0.5, backgroundColor: Colors.border, marginVertical: 2 },

  hoursTable: {},
  hoursRow: { paddingVertical: Spacing.sm, flexDirection: 'column' },
  hoursDay: { fontSize: 13, fontWeight: '700', color: Colors.text },
  hoursTime: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },

  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  serviceItem: { flexDirection: 'row', alignItems: 'center', width: '50%', marginBottom: Spacing.sm },
  serviceText: { fontSize: 13, color: Colors.text, marginLeft: 6, flex: 1 },

  socialRow: { flexDirection: 'row', gap: Spacing.sm },
  socialBtn: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingVertical: Spacing.sm, borderRadius: BorderRadius.md,
  },
  socialLabel: { fontSize: 12, fontWeight: '600', marginTop: 4 },

  directionsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    margin: Spacing.md,
    marginBottom: 0,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: 8,
    elevation: 3,
  },
  directionsBtnText: { color: Colors.white, fontSize: 16, fontWeight: '700' },

  version: { textAlign: 'center', color: Colors.textMuted, fontSize: 12, marginTop: Spacing.lg },
});
