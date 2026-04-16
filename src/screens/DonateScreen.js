import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { MASJID_INFO } from '../constants/masjidInfo';

const DONATION_OPTIONS = [
  {
    id: 'general',
    title: 'General Fund',
    icon: 'home',
    color: '#1B5E20',
    description: 'Support the daily operations, maintenance, and upkeep of the masjid.',
  },
  {
    id: 'zakat',
    title: 'Zakat',
    icon: 'hand-left',
    color: '#1565C0',
    description: 'Fulfill your obligatory Zakat. Properly distributed to eligible recipients.',
  },
  {
    id: 'sadaqah',
    title: 'Sadaqah',
    icon: 'heart',
    color: '#B71C1C',
    description: 'Voluntary charity for the sake of Allah. Every dollar counts.',
  },
  {
    id: 'education',
    title: 'Education Fund',
    icon: 'book',
    color: '#4A148C',
    description: 'Support the Weekend Islamic School, Quran classes, and educational programs.',
  },
  {
    id: 'building',
    title: 'Building Fund',
    icon: 'construct',
    color: '#E65100',
    description: 'Help us expand and improve our facilities for the growing community.',
  },
  {
    id: 'ramadan',
    title: 'Ramadan Campaign',
    icon: 'moon',
    color: '#00695C',
    description: 'Special Ramadan fundraiser to cover iftars, taraweeh, and community programs.',
  },
];

const QUICK_AMOUNTS = [25, 50, 100, 250, 500];

export default function DonateScreen({ navigation }) {
  function openDonate(fund) {
    navigation.navigate('WebView', {
      url: MASJID_INFO.donateUrl,
      title: fund ? `Donate — ${fund}` : 'Donate',
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Banner */}
        <View style={styles.headerBanner}>
          <Text style={styles.arabicText}>وَأَنفِقُوا فِي سَبِيلِ ٱللَّهِ</Text>
          <Text style={styles.headerTitle}>Support Woodbridge Masjid</Text>
          <Text style={styles.headerSubtitle}>
            "Spend in the way of Allah" — Quran 2:195
          </Text>
        </View>

        {/* Impact Statement */}
        <View style={styles.impactCard}>
          <Text style={styles.impactTitle}>Your Donation Makes a Difference</Text>
          <View style={styles.impactRow}>
            {[
              { icon: 'people', value: '2,000+', label: 'Community Members' },
              { icon: 'book', value: '5', label: 'Weekly Programs' },
              { icon: 'calendar', value: '7', label: 'Days a Week Open' },
            ].map(item => (
              <View key={item.label} style={styles.impactItem}>
                <Ionicons name={item.icon} size={22} color={Colors.primary} />
                <Text style={styles.impactValue}>{item.value}</Text>
                <Text style={styles.impactLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Donation Categories */}
        <Text style={styles.sectionTitle}>Choose a Fund</Text>
        <View style={styles.donationGrid}>
          {DONATION_OPTIONS.map(option => (
            <TouchableOpacity
              key={option.id}
              style={styles.donationCard}
              onPress={() => openDonate(option.title)}
              activeOpacity={0.85}
            >
              <View style={[styles.donationIcon, { backgroundColor: option.color + '18' }]}>
                <Ionicons name={option.icon} size={26} color={option.color} />
              </View>
              <Text style={styles.donationTitle}>{option.title}</Text>
              <Text style={styles.donationDesc}>{option.description}</Text>
              <View style={[styles.donateNowBtn, { backgroundColor: option.color }]}>
                <Text style={styles.donateNowText}>Donate</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Online Donate Button */}
        <TouchableOpacity
          style={styles.mainDonateBtn}
          onPress={() => openDonate(null)}
          activeOpacity={0.85}
        >
          <Ionicons name="heart" size={20} color={Colors.white} />
          <Text style={styles.mainDonateBtnText}>Donate Online Now</Text>
        </TouchableOpacity>

        {/* Alternative Methods */}
        <View style={styles.altCard}>
          <Text style={styles.altTitle}>Other Ways to Give</Text>
          <TouchableOpacity
            style={styles.altRow}
            onPress={() => Linking.openURL(`tel:${MASJID_INFO.phone}`)}
          >
            <View style={styles.altIcon}>
              <Ionicons name="call-outline" size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.altMethod}>By Phone</Text>
              <Text style={styles.altDetail}>{MASJID_INFO.phone}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.altDivider} />

          <View style={styles.altRow}>
            <View style={styles.altIcon}>
              <Ionicons name="business-outline" size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.altMethod}>In Person / Drop Box</Text>
              <Text style={styles.altDetail}>Donation box available at masjid entrance</Text>
            </View>
          </View>

          <View style={styles.altDivider} />

          <View style={styles.altRow}>
            <View style={styles.altIcon}>
              <Ionicons name="mail-outline" size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.altMethod}>By Check</Text>
              <Text style={styles.altDetail}>
                Payable to "Islamic Center of Woodbridge"{'\n'}{MASJID_INFO.address}
              </Text>
            </View>
          </View>
        </View>

        {/* Tax Note */}
        <View style={styles.taxNote}>
          <Ionicons name="shield-checkmark-outline" size={16} color={Colors.textMuted} />
          <Text style={styles.taxText}>
            Woodbridge Masjid is a 501(c)(3) non-profit organization. All donations are tax-deductible to the full extent of the law.
          </Text>
        </View>

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.primary },
  scroll: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: Spacing.xl },

  headerBanner: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
  },
  arabicText: { color: Colors.accent, fontSize: 22, fontWeight: '700', marginBottom: Spacing.sm },
  headerTitle: { color: Colors.white, fontSize: 22, fontWeight: '800', textAlign: 'center' },
  headerSubtitle: { color: Colors.accentLight, fontSize: 13, marginTop: 4, textAlign: 'center' },

  impactCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    margin: Spacing.md,
    marginTop: -Spacing.md,
    padding: Spacing.md,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  impactTitle: { fontSize: 14, fontWeight: '700', color: Colors.text, marginBottom: Spacing.sm, textAlign: 'center' },
  impactRow: { flexDirection: 'row', justifyContent: 'space-around' },
  impactItem: { alignItems: 'center', flex: 1 },
  impactValue: { fontSize: 18, fontWeight: '800', color: Colors.primary, marginTop: 4 },
  impactLabel: { fontSize: 11, color: Colors.textMuted, textAlign: 'center', marginTop: 2 },

  sectionTitle: {
    fontSize: 16, fontWeight: '700', color: Colors.text,
    marginHorizontal: Spacing.md, marginTop: Spacing.sm, marginBottom: Spacing.xs,
  },

  donationGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    marginHorizontal: Spacing.sm,
  },
  donationCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    margin: Spacing.xs,
    padding: Spacing.md,
    width: '46%',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  donationIcon: {
    width: 48, height: 48, borderRadius: BorderRadius.md,
    alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.sm,
  },
  donationTitle: { fontSize: 14, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  donationDesc: { fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginBottom: Spacing.sm, flex: 1 },
  donateNowBtn: {
    paddingVertical: 6, borderRadius: BorderRadius.full,
    alignItems: 'center', marginTop: 'auto',
  },
  donateNowText: { color: Colors.white, fontSize: 12, fontWeight: '700' },

  mainDonateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: 8,
    elevation: 3,
  },
  mainDonateBtnText: { color: Colors.white, fontSize: 17, fontWeight: '800' },

  altCard: {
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
  altTitle: { fontSize: 15, fontWeight: '700', color: Colors.text, marginBottom: Spacing.md },
  altRow: { flexDirection: 'row', alignItems: 'center' },
  altDivider: { height: 0.5, backgroundColor: Colors.border, marginVertical: Spacing.sm },
  altIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center', justifyContent: 'center', marginRight: Spacing.sm,
  },
  altMethod: { fontSize: 14, fontWeight: '600', color: Colors.text },
  altDetail: { fontSize: 12, color: Colors.textSecondary, marginTop: 1, lineHeight: 17 },

  taxNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: Spacing.md,
    padding: Spacing.sm,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.sm,
    gap: 6,
  },
  taxText: { flex: 1, fontSize: 12, color: Colors.textMuted, lineHeight: 17 },
});
