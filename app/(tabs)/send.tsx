import React, { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Platform,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { 
  MapPin, 
  Calendar, 
  Search, 
  ArrowRight,
  Clock,
  ChevronDown,
  ArrowUpDown
} from "lucide-react-native";
import { router } from "expo-router";
import { tokens } from '@/constants/tokens';
import { useAppStore } from '@/store/appStore';

import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get("window");

interface RecentSearch {
  id: string;
  from: string;
  to: string;
  date: string;
  items: number;
}

interface PopularCity {
  id: string;
  name: string;
}

const recentSearches: RecentSearch[] = [
  {
    id: "1",
    from: "Chennai",
    to: "Bangalore",
    date: "17 Jun 2024",
    items: 3
  },
  {
    id: "2",
    from: "Chennai",
    to: "Kanyakumari",
    date: "15 Jun 2024",
    items: 3
  },
  {
    id: "3",
    from: "Trichy",
    to: "Kollam",
    date: "12 Jun 2024",
    items: 1
  }
];

const popularCitiesChips = [
  "Chennai", "Madurai", "Bangalore", "Mumbai", "Delhi"
];

export default function SendScreen() {
  const { fromLocation, toLocation, setFromLocation, setToLocation, addSearchHistory } = useAppStore();
  const [selectedDate, setSelectedDate] = useState("");
  const [transportType, setTransportType] = useState("Transport type");
  const [isTransportOpen, setIsTransportOpen] = useState(false);
  const transportOptions = ["Commercial", "Private", "Public"];
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateObj, setDateObj] = useState<Date | null>(null);
  const [searchType, setSearchType] = useState<'Sender' | 'Carrier'>('Sender');
  const webDateRef = useRef<any>(null);
  const formatDate = (d: Date) =>
    d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
  const onChangeDate = (_event: any, selected?: Date) => {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (selected) {
      setDateObj(selected);
      setSelectedDate(formatDate(selected));
    }
  };
  const openDate = () => {
    if (Platform.OS === 'web') {
      webDateRef.current?.showPicker?.();
      webDateRef.current?.focus();
    } else {
      setShowDatePicker(true);
    }
  };

  const handleSearch = () => {
    if (!fromLocation || !toLocation) {
      alert("Please select both 'From' and 'To' locations.");
      return;
    }
    addSearchHistory({
      from: fromLocation.description,
      to: toLocation.description,
      date: selectedDate || new Date().toISOString().split('T')[0],
      transportType,
    });

    if (searchType === 'Sender') {
      router.push('/search-results');
    } else if (searchType === 'Carrier') {
      router.push('/sender-search'); // Assuming 'sender-search' is the correct route for carrier search
    }
  };

  const handleSwapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const handleRecentSearchSelect = (search: RecentSearch) => {
    setFromLocation({ description: search.from, place_id: "" });
    setToLocation({ description: search.to, place_id: "" });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Search</Text>
          <Text style={styles.headerSubtitle}>"Connecting You to the World"</Text>
        </View>

        {/* Toggle Buttons */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, searchType === 'Sender' && styles.toggleButtonActive]}
            onPress={() => setSearchType('Sender')}
          >
            <Text style={[styles.toggleButtonText, searchType === 'Sender' && styles.toggleButtonTextActive]}>Sender</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, searchType === 'Carrier' && styles.toggleButtonActive]}
            onPress={() => setSearchType('Carrier')}
          >
            <Text style={[styles.toggleButtonText, searchType === 'Carrier' && styles.toggleButtonTextActive]}>Carrier</Text>
          </TouchableOpacity>
        </View>

        {/* Search Form */}
        <View style={styles.searchForm}>
          {/* From Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>From</Text>
            <TouchableOpacity onPress={() => router.push('/from')}>
              <TextInput
                style={styles.textInput}
                value={fromLocation?.description || ''}
                placeholder="Enter departure city"
                placeholderTextColor={tokens.colors.gray[400]}
                editable={false}
                pointerEvents="none"
              />
            </TouchableOpacity>
          </View>

          {/* Swap Button */}
          <TouchableOpacity style={styles.swapButton} onPress={handleSwapLocations}>
            <ArrowUpDown color={tokens.colors.white} size={20} />
          </TouchableOpacity>

          {/* To Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>To</Text>
            <TouchableOpacity onPress={() => router.push('/to')}>
              <TextInput
                style={styles.textInput}
                value={toLocation?.description || ''}
                placeholder="Enter destination city"
                placeholderTextColor={tokens.colors.gray[400]}
                editable={false}
                pointerEvents="none"
              />
            </TouchableOpacity>
          </View>

          {/* Date and Transport Type Row */}
          <View style={styles.rowInputs}>
            <TouchableOpacity 
              style={[styles.inputContainer, styles.halfWidth]}
              onPress={openDate}
              activeOpacity={0.7}
            >
              <Text style={styles.inputLabel}>Date</Text>
              <View style={styles.selectInput}>
                <Calendar color={tokens.colors.gray[400]} size={16} />
                <Text style={styles.selectText}>
                  {selectedDate || 'Select date'}
                </Text>
              </View>
            </TouchableOpacity>

            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Transport type</Text>
              <TouchableOpacity
                style={styles.selectInput}
                onPress={() => setIsTransportOpen(true)}
              >
                <Text style={styles.selectText}>{transportType}</Text>
                <ChevronDown color={tokens.colors.gray[400]} size={16} />
              </TouchableOpacity>
            </View>
          </View>

          <Modal
            transparent={true}
            visible={isTransportOpen}
            onRequestClose={() => setIsTransportOpen(false)}
          >
            <TouchableOpacity
              style={styles.modalOverlay}
              onPress={() => setIsTransportOpen(false)}
            >
              <View style={styles.modalContent}>
                {transportOptions.map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={styles.modalOption}
                    onPress={() => {
                      setTransportType(option);
                      setIsTransportOpen(false);
                    }}
                  >
                    <Text>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableOpacity>
          </Modal>

          {/* Web date input (hidden) */}
          {Platform.OS === 'web' && (
            // @ts-ignore - input works only on web
            <input
              ref={webDateRef}
              type="date"
              style={{ position: 'absolute', opacity: 0, height: 0, width: 0 }}
              onChange={(e: any) => {
                const v = e.target.value; // yyyy-mm-dd
                if (v) {
                  const d = new Date(v + 'T00:00:00');
                  setDateObj(d);
                  setSelectedDate(formatDate(d));
                }
              }}
            />
          )}

          {/* Native date picker */}
          {Platform.OS !== 'web' && showDatePicker && (
            <DateTimePicker
              value={dateObj || new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onChangeDate}
            />
          )}

          {/* Search Button */}
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Search */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Search:</Text>
          
          {recentSearches.map((search) => (
            <TouchableOpacity 
              key={search.id} 
              style={styles.recentSearchItem}
              onPress={() => handleRecentSearchSelect(search)}
            >
              <View style={styles.recentSearchContent}>
                <View style={styles.recentSearchRoute}>
                  <Text style={styles.recentSearchText}>
                    {search.from} → {search.to}
                  </Text>
                  <View style={styles.recentSearchBadge}>
                    <Text style={styles.recentSearchBadgeText}>Public</Text>
                  </View>
                </View>
                <Text style={styles.recentSearchItems}>{search.items} Items</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.white,
  },
  header: {
    alignItems: 'center',
    paddingVertical: tokens.spacing['2xl'],
    paddingHorizontal: tokens.spacing.xl,
  },
  headerTitle: {
    fontSize: tokens.fontSize['2xl'],
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.gray[800],
    marginBottom: tokens.spacing.xs,
  },
  headerSubtitle: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.gray[500],
  },
  searchForm: {
    paddingHorizontal: tokens.spacing.xl,
    marginBottom: tokens.spacing['3xl'],
  },
  inputContainer: {
    marginBottom: tokens.spacing.lg,
  },
  inputLabel: {
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.gray[700],
    marginBottom: tokens.spacing.sm,
  },
  textInput: {
    borderWidth: 1,
    borderColor: tokens.colors.gray[300],
    borderRadius: tokens.borderRadius.lg,
    paddingHorizontal: tokens.spacing.lg,
    paddingVertical: tokens.spacing.md,
    fontSize: tokens.fontSize.base,
    color: tokens.colors.gray[800],
    backgroundColor: tokens.colors.white,
  },
  swapButton: {
    position: 'absolute',
    right: tokens.spacing.xl,
    top: 85,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: tokens.colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    ...tokens.shadows.md,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  selectInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: tokens.colors.gray[300],
    borderRadius: tokens.borderRadius.lg,
    paddingHorizontal: tokens.spacing.lg,
    paddingVertical: tokens.spacing.md,
    backgroundColor: tokens.colors.white,
  },
  selectText: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.gray[600],
    flex: 1,
  },
  searchButton: {
    backgroundColor: tokens.colors.primary.main,
    borderRadius: tokens.borderRadius.lg,
    paddingVertical: tokens.spacing.lg,
    alignItems: 'center',
    marginTop: tokens.spacing.lg,
    ...tokens.shadows.md,
  },
  searchButtonText: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.white,
  },
  section: {
    paddingHorizontal: tokens.spacing.xl,
  },
  sectionTitle: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.gray[800],
    marginBottom: tokens.spacing.lg,
  },
  recentSearchItem: {
    backgroundColor: tokens.colors.gray[50],
    borderRadius: tokens.borderRadius.lg,
    padding: tokens.spacing.lg,
    marginBottom: tokens.spacing.md,
  },
  recentSearchContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recentSearchRoute: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
  },
  recentSearchText: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.gray[800],
  },
  recentSearchBadge: {
    backgroundColor: tokens.colors.gray[200],
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    borderRadius: tokens.borderRadius.sm,
  },
  recentSearchBadgeText: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.gray[600],
  },
    recentSearchItems: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.gray[500],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: tokens.colors.white,
    borderRadius: tokens.borderRadius.lg,
    padding: tokens.spacing.lg,
    width: '80%',
  },
  modalOption: {
    paddingVertical: tokens.spacing.md,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: tokens.spacing.xl,
    paddingHorizontal: tokens.spacing.xl,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: tokens.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: tokens.colors.gray[300],
    borderRadius: tokens.borderRadius.lg,
    marginHorizontal: tokens.spacing.xs,
  },
  toggleButtonActive: {
    backgroundColor: tokens.colors.primary.main,
    borderColor: tokens.colors.primary.main,
  },
  toggleButtonText: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.gray[700],
  },
  toggleButtonTextActive: {
    color: tokens.colors.white,
  },
});