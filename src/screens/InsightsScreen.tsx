import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { colors } from '../theme/colors';
import Card from '../components/Card';
import FilterButton from '../components/FilterButton';
import { useDrinks } from '../context/DrinkContext';
import {
  getLast30DaysStats,
  getLast14DaysData,
  getDrinksByDayOfWeek,
  getDrinksByType,
  formatDate,
} from '../utils/dateUtils';
import { DRINK_TYPES } from '../types';

type InsightTab = 'trend' | 'day' | 'type';

const DAYS_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const InsightsScreen: React.FC = () => {
  const { drinks } = useDrinks();
  const [activeTab, setActiveTab] = useState<InsightTab>('trend');

  const stats = useMemo(() => getLast30DaysStats(drinks), [drinks]);
  const trendData = useMemo(() => getLast14DaysData(drinks), [drinks]);
  const byDayData = useMemo(() => getDrinksByDayOfWeek(drinks), [drinks]);
  const byTypeData = useMemo(() => getDrinksByType(drinks), [drinks]);

  const maxTrend = Math.max(...trendData.map((d) => d.count), 4);
  const maxByDay = Math.max(...byDayData, 4);
  const totalByType = Object.values(byTypeData).reduce((sum, val) => sum + val, 0);

  const formatCalories = (cal: number) => {
    if (cal >= 1000) return `${(cal / 1000).toFixed(1)}k`;
    return cal.toString();
  };

  const renderTrendChart = () => {
    const chartHeight = 200;
    const chartWidth = SCREEN_WIDTH - 100;
    const pointSpacing = chartWidth / (trendData.length - 1);

    return (
      <Card style={styles.chartCard}>
        <Text style={styles.chartTitle}>14-Day Trend</Text>
        <View style={styles.chartContainer}>
          {/* Y-axis labels */}
          <View style={styles.yAxis}>
            {[4, 3, 2, 1, 0].map((val) => (
              <Text key={val} style={styles.axisLabel}>
                {val}
              </Text>
            ))}
          </View>

          {/* Chart area */}
          <View style={[styles.chartArea, { height: chartHeight }]}>
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <View
                key={i}
                style={[
                  styles.gridLine,
                  { top: (i / 4) * chartHeight },
                ]}
              />
            ))}

            {/* Data line and points */}
            <View style={styles.dataLayer}>
              {trendData.map((point, index) => {
                const x = index * pointSpacing;
                const y = chartHeight - (point.count / maxTrend) * chartHeight;
                return (
                  <View
                    key={index}
                    style={[
                      styles.dataPoint,
                      {
                        left: x - 4,
                        top: y - 4,
                      },
                    ]}
                  />
                );
              })}
            </View>

            {/* X-axis labels */}
            <View style={styles.xAxis}>
              {trendData.filter((_, i) => i % 3 === 0 || i === trendData.length - 1).map((point, index) => (
                <Text key={index} style={styles.axisLabel}>
                  {formatDate(point.date)}
                </Text>
              ))}
            </View>
          </View>
        </View>
      </Card>
    );
  };

  const renderByDayChart = () => {
    return (
      <Card style={styles.chartCard}>
        <Text style={styles.chartTitle}>Drinks by Day of Week</Text>
        <View style={styles.barChartContainer}>
          {byDayData.map((count, index) => {
            const barHeight = maxByDay > 0 ? (count / maxByDay) * 120 : 0;
            return (
              <View key={index} style={styles.barColumn}>
                <View style={styles.barWrapper}>
                  <View
                    style={[
                      styles.bar,
                      { height: barHeight || 2 },
                    ]}
                  />
                </View>
                <Text style={styles.barLabel}>{DAYS_LABELS[index]}</Text>
                <Text style={styles.barValue}>{count}</Text>
              </View>
            );
          })}
        </View>
      </Card>
    );
  };

  const renderByTypeChart = () => {
    return (
      <Card style={styles.chartCard}>
        <Text style={styles.chartTitle}>Drinks by Type</Text>
        <View style={styles.typeList}>
          {DRINK_TYPES.map((type) => {
            const count = byTypeData[type.id] || 0;
            const percentage = totalByType > 0 ? (count / totalByType) * 100 : 0;
            return (
              <View key={type.id} style={styles.typeRow}>
                <View style={styles.typeInfo}>
                  <Text style={styles.typeEmoji}>{type.emoji}</Text>
                  <Text style={styles.typeName}>{type.name}</Text>
                </View>
                <View style={styles.typeBarContainer}>
                  <View
                    style={[
                      styles.typeBar,
                      { width: `${percentage}%` },
                    ]}
                  />
                </View>
                <Text style={styles.typeCount}>{count}</Text>
              </View>
            );
          })}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Insights</Text>
          <Text style={styles.subtitle}>Last 30 days</Text>
        </View>

        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.totalDrinks}</Text>
            <Text style={styles.statLabel}>Total Drinks</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.avgPerDay.toFixed(1)}</Text>
            <Text style={styles.statLabel}>Avg/Day</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>{formatCalories(stats.totalCalories)}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </Card>
        </View>

        <View style={styles.filterContainer}>
          <FilterButton
            label="Trend"
            isActive={activeTab === 'trend'}
            onPress={() => setActiveTab('trend')}
          />
          <FilterButton
            label="By Day"
            isActive={activeTab === 'day'}
            onPress={() => setActiveTab('day')}
          />
          <FilterButton
            label="By Type"
            isActive={activeTab === 'type'}
            onPress={() => setActiveTab('type')}
          />
        </View>

        {activeTab === 'trend' && renderTrendChart()}
        {activeTab === 'day' && renderByDayChart()}
        {activeTab === 'type' && renderByTypeChart()}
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
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  chartCard: {
    padding: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  chartContainer: {
    flexDirection: 'row',
  },
  yAxis: {
    width: 24,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 8,
    height: 200,
  },
  chartArea: {
    flex: 1,
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: colors.borderLight,
  },
  dataLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  dataPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  xAxis: {
    position: 'absolute',
    bottom: -24,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  axisLabel: {
    fontSize: 10,
    color: colors.textMuted,
  },
  barChartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    paddingTop: 20,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    height: 120,
    justifyContent: 'flex-end',
  },
  bar: {
    width: 24,
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  barLabel: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 8,
  },
  barValue: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  typeList: {
    gap: 16,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 100,
  },
  typeEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  typeName: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  typeBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: colors.cardBackgroundLight,
    borderRadius: 4,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  typeBar: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  typeCount: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    width: 30,
    textAlign: 'right',
  },
});

export default InsightsScreen;

