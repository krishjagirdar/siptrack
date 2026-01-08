import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { colors } from '../theme/colors';
import Card from '../components/Card';
import FilterButton from '../components/FilterButton';
import AddDrinkModal from '../components/AddDrinkModal';
import { useDrinks } from '../context/DrinkContext';
import { filterDrinksByPeriod, TimeFilter } from '../utils/dateUtils';
import { DRINK_TYPES } from '../types';

const LogScreen: React.FC = () => {
  const { drinks, removeDrink } = useDrinks();
  const [filter, setFilter] = useState<TimeFilter>('today');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredDrinks = useMemo(() => {
    return filterDrinksByPeriod(drinks, filter).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [drinks, filter]);

  const totalDrinks = filteredDrinks.reduce((sum, d) => sum + d.quantity, 0);
  const totalCalories = filteredDrinks.reduce((sum, d) => sum + d.calories, 0);

  const filterLabels: Record<TimeFilter, string> = {
    today: 'Today',
    week: 'This Week',
    month: 'This Month',
  };

  const getDrinkTypeInfo = (type: string) => {
    return DRINK_TYPES.find((d) => d.id === type);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>SipTrack</Text>
          <Text style={styles.subtitle}>Track your drinks mindfully</Text>
        </View>

        <View style={styles.filterContainer}>
          {(['today', 'week', 'month'] as TimeFilter[]).map((f) => (
            <FilterButton
              key={f}
              label={filterLabels[f]}
              isActive={filter === f}
              onPress={() => setFilter(f)}
            />
          ))}
        </View>

        <Card style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>{filterLabels[filter]}</Text>
          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.summaryNumber}>{totalDrinks}</Text>
              <Text style={styles.summaryUnit}>drinks</Text>
            </View>
            <View style={styles.caloriesContainer}>
              <Ionicons name="flame" size={18} color={colors.primary} />
              <Text style={styles.caloriesText}>
                {totalCalories >= 1000 ? `${(totalCalories / 1000).toFixed(1)}k` : totalCalories} cal
              </Text>
            </View>
          </View>
        </Card>

        {filteredDrinks.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No drinks logged {filter === 'today' ? 'today' : `this ${filter}`}</Text>
            <Text style={styles.emptySubtitle}>Tap + to add one</Text>
          </View>
        ) : (
          <View style={styles.drinkList}>
            {filteredDrinks.map((drink) => {
              const typeInfo = getDrinkTypeInfo(drink.type);
              return (
                <Card key={drink.id} style={styles.drinkCard}>
                  <View style={styles.drinkRow}>
                    <Text style={styles.drinkEmoji}>{typeInfo?.emoji}</Text>
                    <View style={styles.drinkInfo}>
                      <Text style={styles.drinkName}>
                        {typeInfo?.name} × {drink.quantity}
                      </Text>
                      <Text style={styles.drinkTime}>
                        {format(new Date(drink.timestamp), 'MMM d, h:mm a')}
                      </Text>
                    </View>
                    <View style={styles.drinkMeta}>
                      <Text style={styles.drinkCalories}>{drink.calories} cal</Text>
                      <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => removeDrink(drink.id)}
                      >
                        <Ionicons name="trash-outline" size={18} color={colors.danger} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowAddModal(true)}
      >
        <Ionicons name="add" size={28} color={colors.background} />
      </TouchableOpacity>

      <AddDrinkModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 24,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    fontFamily: 'serif',
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  summaryCard: {
    marginBottom: 24,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  summaryNumber: {
    fontSize: 48,
    fontWeight: '300',
    color: colors.textPrimary,
  },
  summaryUnit: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: -8,
  },
  caloriesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  caloriesText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },
  drinkList: {
    gap: 12,
  },
  drinkCard: {
    padding: 12,
  },
  drinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  drinkEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  drinkInfo: {
    flex: 1,
  },
  drinkName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  drinkTime: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  drinkMeta: {
    alignItems: 'flex-end',
  },
  drinkCalories: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  deleteButton: {
    padding: 8,
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 100,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default LogScreen;

