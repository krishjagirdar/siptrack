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
import { format, getDaysInMonth, isSameDay, isAfter, startOfDay } from 'date-fns';
import { colors } from '../theme/colors';
import Card from '../components/Card';
import { useDrinks } from '../context/DrinkContext';
import { getDrinksForMonth, getSoberDaysInMonth, getFirstDayOfMonth } from '../utils/dateUtils';

const DAYS_OF_WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const CalendarScreen: React.FC = () => {
  const { drinks } = useDrinks();
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const drinksByDay = useMemo(() => {
    return getDrinksForMonth(drinks, year, month);
  }, [drinks, year, month]);

  const soberDays = useMemo(() => {
    return getSoberDaysInMonth(drinks, year, month);
  }, [drinks, year, month]);

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfWeek = getFirstDayOfMonth(year, month);
  const today = new Date();

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const renderDay = (day: number) => {
    const date = new Date(year, month, day);
    const isToday = isSameDay(date, today);
    const isFuture = isAfter(startOfDay(date), startOfDay(today));
    const dayDrinks = drinksByDay.get(day) || [];
    const drinkCount = dayDrinks.reduce((sum, d) => sum + d.quantity, 0);
    const isSober = !isFuture && drinkCount === 0;

    return (
      <TouchableOpacity
        key={day}
        style={[styles.dayCell, isToday && styles.todayCell]}
      >
        {isSober && !isFuture && (
          <Text style={styles.soberStar}>⭐</Text>
        )}
        <Text
          style={[
            styles.dayNumber,
            isToday && styles.todayText,
            isFuture && styles.futureText,
          ]}
        >
          {day}
        </Text>
        {!isFuture && drinkCount > 0 && (
          <Text style={styles.drinkCount}>{drinkCount}</Text>
        )}
        {!isFuture && isSober && (
          <Text style={styles.drinkCount}>0</Text>
        )}
      </TouchableOpacity>
    );
  };

  const renderEmptyDays = () => {
    const emptyDays = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      emptyDays.push(<View key={`empty-${i}`} style={styles.dayCell} />);
    }
    return emptyDays;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Calendar</Text>
          <Text style={styles.subtitle}>View your drinking history</Text>
        </View>

        <Card style={styles.calendarCard}>
          <View style={styles.monthNavigation}>
            <TouchableOpacity onPress={goToPreviousMonth} style={styles.navButton}>
              <Ionicons name="chevron-back" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
            <Text style={styles.monthTitle}>{format(currentDate, 'MMMM yyyy')}</Text>
            <TouchableOpacity onPress={goToNextMonth} style={styles.navButton}>
              <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.daysHeader}>
            {DAYS_OF_WEEK.map((day, index) => (
              <View key={index} style={styles.dayHeaderCell}>
                <Text style={styles.dayHeaderText}>{day}</Text>
              </View>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {renderEmptyDays()}
            {Array.from({ length: daysInMonth }, (_, i) => renderDay(i + 1))}
          </View>

          <View style={styles.soberSummary}>
            <Text style={styles.soberStar}>⭐</Text>
            <Text style={styles.soberText}>
              Sober Days (This Month): <Text style={styles.soberCount}>{soberDays}</Text>
            </Text>
          </View>
        </Card>
      </ScrollView>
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
  calendarCard: {
    padding: 16,
  },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  navButton: {
    padding: 8,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  daysHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dayHeaderCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  dayHeaderText: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  todayCell: {
    backgroundColor: colors.primaryDark,
    borderRadius: 12,
  },
  dayNumber: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  todayText: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  futureText: {
    color: colors.textMuted,
  },
  soberStar: {
    fontSize: 14,
    position: 'absolute',
    top: 4,
  },
  drinkCount: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  soberSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    gap: 8,
  },
  soberText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  soberCount: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
});

export default CalendarScreen;

