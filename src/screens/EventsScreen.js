import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { EVENTS, EVENT_CATEGORIES, CATEGORY_COLORS } from '../constants/events';
import { MASJID_INFO } from '../constants/masjidInfo';

const CATEGORY_ICONS = {
  Prayer: 'moon',
  Education: 'book',
  Community: 'people',
  Youth: 'happy',
  'Community Service': 'hand-left',
  All: 'grid',
};

function EventCard({ event }) {
  const [expanded, setExpanded] = useState(false);
  const catColor = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.Default;

  return (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.9}
    >
      <View style={[styles.eventStripe, { backgroundColor: catColor }]} />
      <View style={styles.eventBody}>
        <View style={styles.eventTop}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <View style={styles.eventMeta}>
              <Ionicons name="calendar-outline" size={13} color={Colors.textMuted} />
              <Text style={styles.eventMetaText}>{event.date}</Text>
              {event.time && (
                <>
                  <Text style={styles.metaDot}>·</Text>
                  <Ionicons name="time-outline" size={13} color={Colors.textMuted} />
                  <Text style={styles.eventMetaText}>{event.time}</Text>
                </>
              )}
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={[styles.categoryBadge, { backgroundColor: catColor + '18' }]}>
              <Text style={[styles.categoryText, { color: catColor }]}>{event.category}</Text>
            </View>
            <Ionicons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={16}
              color={Colors.textMuted}
              style={{ marginLeft: 4 }}
            />
          </View>
        </View>
        {event.recurring && (
          <View style={styles.recurringBadge}>
            <Ionicons name="repeat" size={11} color={Colors.primary} />
            <Text style={styles.recurringText}>Recurring</Text>
          </View>
        )}
        {expanded && (
          <Text style={styles.eventDescription}>{event.description}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

export default function EventsScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? EVENTS
    : EVENTS.filter(e => e.category === activeCategory);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Events & Programs</Text>
        <Text style={styles.headerSubtitle}>Community activities at Woodbridge Masjid</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {EVENT_CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.filterChip, activeCategory === cat && styles.filterChipActive]}
              onPress={() => setActiveCategory(cat)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={CATEGORY_ICONS[cat] || 'grid-outline'}
                size={14}
                color={activeCategory === cat ? Colors.white : Colors.textSecondary}
              />
              <Text style={[styles.filterChipText, activeCategory === cat && styles.filterChipTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Event Cards */}
        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={48} color={Colors.border} />
            <Text style={styles.emptyText}>No events in this category</Text>
          </View>
        ) : (
          filtered.map(event => <EventCard key={event.id} event={event} />)
        )}

        {/* View Full Calendar CTA */}
        <TouchableOpacity
          style={styles.calendarCTA}
          onPress={() => Linking.openURL(MASJID_INFO.eventsUrl)}
          activeOpacity={0.85}
        >
          <Ionicons name="open-outline" size={18} color={Colors.primary} />
          <Text style={styles.calendarCTAText}>View Full Calendar on Website</Text>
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
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  headerTitle: { color: Colors.white, fontSize: 24, fontWeight: '800' },
  headerSubtitle: { color: Colors.accentLight, fontSize: 13, marginTop: 2 },

  filterScroll: { backgroundColor: Colors.surface, maxHeight: 60 },
  filterContent: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    gap: 4,
    marginRight: 8,
  },
  filterChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterChipText: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  filterChipTextActive: { color: Colors.white },

  eventCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  eventStripe: { width: 5 },
  eventBody: { flex: 1, padding: Spacing.md },
  eventTop: { flexDirection: 'row', alignItems: 'flex-start' },
  eventTitle: { fontSize: 15, fontWeight: '700', color: Colors.text, marginBottom: 4, flex: 1 },
  eventMeta: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  eventMetaText: { fontSize: 12, color: Colors.textMuted, marginLeft: 3 },
  metaDot: { color: Colors.textMuted, marginHorizontal: 4, fontSize: 12 },

  categoryBadge: {
    paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  categoryText: { fontSize: 11, fontWeight: '700' },

  recurringBadge: {
    flexDirection: 'row', alignItems: 'center', marginTop: 6,
  },
  recurringText: { fontSize: 11, color: Colors.primary, fontWeight: '600', marginLeft: 3 },

  eventDescription: {
    marginTop: Spacing.sm,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: { color: Colors.textMuted, fontSize: 15, marginTop: Spacing.sm },

  calendarCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.surface,
    gap: 8,
  },
  calendarCTAText: { color: Colors.primary, fontWeight: '700', fontSize: 15 },
});
