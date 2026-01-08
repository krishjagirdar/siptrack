import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Modal,
  TextInput,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import Card from '../components/Card';
import { useDrinks } from '../context/DrinkContext';
import { DRINK_TYPES, CalorieDefaults } from '../types';

const SettingsScreen: React.FC = () => {
  const { calorieDefaults, updateCalorieDefaults, clearAllData, exportData } = useDrinks();
  const [showCalorieModal, setShowCalorieModal] = useState(false);
  const [tempCalories, setTempCalories] = useState<CalorieDefaults>(calorieDefaults);

  const handleExportData = async () => {
    try {
      const data = exportData();
      const jsonString = JSON.stringify(data, null, 2);
      await Share.share({
        message: jsonString,
        title: 'SipTrack Data Export',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to export data');
    }
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to delete all your drink data? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => {
            clearAllData();
            Alert.alert('Success', 'All data has been cleared');
          },
        },
      ]
    );
  };

  const handleSaveCalories = () => {
    updateCalorieDefaults(tempCalories);
    setShowCalorieModal(false);
    Alert.alert('Success', 'Calorie defaults updated');
  };

  const CalorieModal = () => (
    <Modal
      visible={showCalorieModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowCalorieModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Calorie Defaults</Text>
            <TouchableOpacity onPress={() => setShowCalorieModal(false)}>
              <Ionicons name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.calorieList}>
            {DRINK_TYPES.map((type) => (
              <View key={type.id} style={styles.calorieRow}>
                <View style={styles.calorieLabel}>
                  <Text style={styles.calorieEmoji}>{type.emoji}</Text>
                  <Text style={styles.calorieName}>{type.name}</Text>
                </View>
                <TextInput
                  style={styles.calorieInput}
                  value={String(tempCalories[type.id])}
                  onChangeText={(text) => {
                    const num = parseInt(text) || 0;
                    setTempCalories((prev) => ({ ...prev, [type.id]: num }));
                  }}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={colors.textMuted}
                />
                <Text style={styles.calorieUnit}>cal</Text>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveCalories}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize your experience</Text>
        </View>

        <TouchableOpacity onPress={() => {
          setTempCalories(calorieDefaults);
          setShowCalorieModal(true);
        }}>
          <Card style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Calorie Defaults</Text>
                <Text style={styles.settingDescription}>
                  Customize calories per drink type
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
            </View>
          </Card>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>DATA MANAGEMENT</Text>

        <TouchableOpacity onPress={handleExportData}>
          <Card style={styles.settingCard}>
            <View style={styles.settingRow}>
              <Ionicons name="download-outline" size={24} color={colors.primary} />
              <View style={[styles.settingInfo, { marginLeft: 12 }]}>
                <Text style={styles.settingTitle}>Export Data</Text>
                <Text style={styles.settingDescription}>
                  Download your data as JSON
                </Text>
              </View>
            </View>
          </Card>
        </TouchableOpacity>

        <Card style={styles.settingCard}>
          <View style={styles.settingRow}>
            <Ionicons name="cloud-upload-outline" size={24} color={colors.primary} />
            <View style={[styles.settingInfo, { marginLeft: 12 }]}>
              <Text style={styles.settingTitle}>Import Data</Text>
              <Text style={styles.settingDescription}>
                Restore from a backup file
              </Text>
            </View>
          </View>
        </Card>

        <TouchableOpacity onPress={handleClearData}>
          <Card variant="danger" style={styles.settingCard}>
            <View style={styles.settingRow}>
              <Ionicons name="warning-outline" size={24} color={colors.danger} />
              <View style={[styles.settingInfo, { marginLeft: 12 }]}>
                <Text style={[styles.settingTitle, { color: colors.danger }]}>
                  Danger Zone
                </Text>
                <Text style={styles.settingDescription}>Clear all data</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
            </View>
          </Card>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.version}>SipTrack v1.0.0</Text>
          <Text style={styles.tagline}>Track mindfully 🍷</Text>
        </View>
      </ScrollView>

      <CalorieModal />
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
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    letterSpacing: 1,
    marginTop: 24,
    marginBottom: 12,
  },
  settingCard: {
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
  },
  version: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: colors.textMuted,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.cardBackground,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  calorieList: {
    marginBottom: 24,
  },
  calorieRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  calorieLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  calorieEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  calorieName: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  calorieInput: {
    width: 80,
    height: 40,
    backgroundColor: colors.cardBackgroundLight,
    borderRadius: 8,
    paddingHorizontal: 12,
    textAlign: 'center',
    color: colors.textPrimary,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  calorieUnit: {
    fontSize: 14,
    color: colors.textMuted,
    marginLeft: 8,
    width: 24,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.background,
  },
});

export default SettingsScreen;

