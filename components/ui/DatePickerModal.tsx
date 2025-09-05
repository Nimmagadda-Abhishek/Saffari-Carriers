import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { tokens } from '@/constants/tokens';
import { X } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface DatePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onDateSelect: (date: string) => void;
  selectedDate?: string;
  minimumDate?: string;
}

export default function DatePickerModal({
  visible,
  onClose,
  onDateSelect,
  selectedDate,
  minimumDate,
}: DatePickerModalProps) {
  const handleDateSelect = (date: string) => {
    onDateSelect(date);
    onClose();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Select Date</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color={tokens.colors.gray[600]} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={(day) => handleDateSelect(day.dateString)}
              markedDates={{
                [selectedDate || '']: {
                  selected: true,
                  selectedColor: tokens.colors.primary.main,
                },
              }}
              minDate={minimumDate || today}
              theme={{
                backgroundColor: tokens.colors.white,
                calendarBackground: tokens.colors.white,
                textSectionTitleColor: tokens.colors.gray[700],
                selectedDayBackgroundColor: tokens.colors.primary.main,
                selectedDayTextColor: tokens.colors.white,
                todayTextColor: tokens.colors.primary.main,
                dayTextColor: tokens.colors.gray[800],
                textDisabledColor: tokens.colors.gray[400],
                arrowColor: tokens.colors.primary.main,
                monthTextColor: tokens.colors.gray[800],
                textDayFontSize: 16,
                textMonthFontSize: 16,
                textDayHeaderFontSize: 14,
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: width * 0.9,
    maxWidth: 400,
    backgroundColor: tokens.colors.white,
    borderRadius: tokens.borderRadius.xl,
    padding: tokens.spacing.lg,
    ...tokens.shadows.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  title: {
    fontSize: tokens.fontSize.xl,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.gray[800],
  },
  closeButton: {
    padding: tokens.spacing.xs,
  },
  calendarContainer: {
    marginTop: tokens.spacing.sm,
  },
});
