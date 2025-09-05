import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  MessageCircle,
  User,
  Clock,
  CheckCircle2,
  Search,
  Phone,
  Video,
} from "lucide-react-native";
import { useRouter } from "expo-router";

interface Message {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  isOnline: boolean;
  avatar?: string;
  type: "carrier" | "sender";
}

const messagesData: Message[] = [
  {
    id: "1",
    name: "Sarathkumar",
    lastMessage: "Package has been delivered successfully. Thank you!",
    time: "2m ago",
    unreadCount: 2,
    isOnline: true,
    type: "carrier",
  },
  {
    id: "2",
    name: "Ashok",
    lastMessage: "I'm on my way to pickup location",
    time: "15m ago",
    unreadCount: 1,
    isOnline: true,
    type: "carrier",
  },
  {
    id: "3",
    name: "Priya Sharma",
    lastMessage: "When will you pick up the package?",
    time: "1h ago",
    isOnline: false,
    type: "sender",
  },
  {
    id: "4",
    name: "Sambath",
    lastMessage: "Package delivered at the address",
    time: "2h ago",
    isOnline: false,
    type: "carrier",
  },
  {
    id: "5",
    name: "Ravi Kumar",
    lastMessage: "Thanks for the quick delivery!",
    time: "1d ago",
    isOnline: false,
    type: "sender",
  },
];

export default function MessagesScreen() {
  const [activeFilter, setActiveFilter] = useState<"all" | "carrier" | "sender">("all");
  const router = useRouter();

  const filteredData = messagesData.filter((message) => {
    return activeFilter === "all" || message.type === activeFilter;
  });

  const handleMessagePress = (message: Message) => {
    router.push({
      pathname: "/chat",
      params: { name: message.name },
    });
  };

  const handleCallPress = (message: Message) => {
    console.log('Calling:', message.name);
  };

  const handleVideoPress = (message: Message) => {
    console.log('Video calling:', message.name);
  };

  const renderMessageItem = ({ item }: { item: Message }) => (
    <TouchableOpacity 
      style={styles.messageCard}
      onPress={() => handleMessagePress(item)}
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <User color="#6B7280" size={24} />
        </View>
        {item.isOnline && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.messageContent}>
        <View style={styles.messageHeader}>
          <Text style={styles.senderName}>{item.name}</Text>
          <Text style={styles.messageTime}>{item.time}</Text>
        </View>
        
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
        
        <View style={styles.messageFooter}>
          <View style={styles.typeIndicator}>
            <Text style={[
              styles.typeText,
              { color: item.type === "carrier" ? "#10B981" : "#3B82F6" }
            ]}>
              {item.type === "carrier" ? "Carrier" : "Sender"}
            </Text>
          </View>
          
          {item.unreadCount && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleCallPress(item)}
        >
          <Phone color="#6B7280" size={20} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleVideoPress(item)}
        >
          <Video color="#6B7280" size={20} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Search color="#6B7280" size={24} />
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterRow}>
            <TouchableOpacity
              style={[styles.filterChip, activeFilter === "all" && styles.activeFilterChip]}
              onPress={() => setActiveFilter("all")}
            >
              <Text style={[
                styles.filterText,
                activeFilter === "all" && styles.activeFilterText
              ]}>
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterChip, activeFilter === "carrier" && styles.activeFilterChip]}
              onPress={() => setActiveFilter("carrier")}
            >
              <Text style={[
                styles.filterText,
                activeFilter === "carrier" && styles.activeFilterText
              ]}>
                Carriers
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterChip, activeFilter === "sender" && styles.activeFilterChip]}
              onPress={() => setActiveFilter("sender")}
            >
              <Text style={[
                styles.filterText,
                activeFilter === "sender" && styles.activeFilterText
              ]}>
                Senders
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>



      {/* Messages List */}
      <FlatList
        data={filteredData}
        renderItem={renderMessageItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MessageCircle color="#9CA3AF" size={48} />
            <Text style={styles.emptyTitle}>No Messages</Text>
            <Text style={styles.emptySubtitle}>
              Your conversations will appear here
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: "#FAFAFA",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
  },
  searchButton: {
    padding: 8,
  },
  filtersContainer: {
    paddingVertical: 16,
  },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    gap: 6,
  },
  activeFilterChip: {
    backgroundColor: "#E53E3E",
  },
  filterText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6B7280",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },

  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  messageCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  messageContent: {
    flex: 1,
    marginRight: 12,
  },
  messageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  senderName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  messageTime: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  lastMessage: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
  },
  messageFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  typeIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
  },
  typeText: {
    fontSize: 12,
    fontWeight: "500",
  },
  unreadBadge: {
    backgroundColor: "#E53E3E",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  unreadText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
  },
});