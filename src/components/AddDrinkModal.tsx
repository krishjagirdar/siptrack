import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { DrinkType, DRINK_TYPES } from '../types';
import { useDrinks } from '../context/DrinkContext';

interface AddDrinkModalProps {
  visible: boolean;
  onClose: () => void;
}

const AddDrinkModal: React.FC<AddDrinkModalProps> = ({ visible, onClose }) => {
  const { addDrink } = useDrinks();
  const [selectedType, setSelectedType] = useState<DrinkType>('beer');
  const [quantity, setQuantity] = useState(1);

  const handleAddDrink = () => {
    addDrink(selectedType, quantity);
    setQuantity(1);
    setSelectedType('beer');
    onClose();
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modalContainer} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>Log a Drink</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Type of Drink</Text>
          <View style={styles.drinkGrid}>
            {DRINK_TYPES.map((drink) => (
              <TouchableOpacity
                key={drink.id}
                style={[
                  styles.drinkOption,
                  selectedType === drink.id && styles.drinkOptionSelected,
                ]}
                onPress={() => setSelectedType(drink.id)}
              >
                <Text style={styles.drinkEmoji}>{drink.emoji}</Text>
                <Text
                  style={[
                    styles.drinkName,
                    selectedType === drink.id && styles.drinkNameSelected,
                  ]}
                >
                  {drink.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={decrementQuantity}
            >
              <Ionicons name="remove" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
            <View style={styles.quantityDisplay}>
              <Text style={styles.quantityNumber}>{quantity}</Text>
              <Text style={styles.quantityLabel}>drink{quantity !== 1 ? 's' : ''}</Text>
            </View>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={incrementQuantity}
            >
              <Ionicons name="add" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddDrink}>
            <Text style={styles.addButtonText}>Add Drink</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: colors.cardBackground,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  closeButton: {
    padding: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  drinkGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  drinkOption: {
    width: '31%',
    aspectRatio: 1.2,
    backgroundColor: colors.cardBackgroundLight,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  drinkOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(212, 160, 77, 0.15)',
  },
  drinkEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  drinkName: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  drinkNameSelected: {
    color: colors.primary,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.cardBackgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityDisplay: {
    alignItems: 'center',
    marginHorizontal: 32,
  },
  quantityNumber: {
    fontSize: 48,
    fontWeight: '300',
    color: colors.textPrimary,
  },
  quantityLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.background,
  },
});

export default AddDrinkModal;

