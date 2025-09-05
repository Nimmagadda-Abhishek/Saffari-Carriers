import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  Package,
  Phone,
  MessageCircle,
  Mail,
  HelpCircle,
  AlertTriangle,
  Camera,
  Send,
  Clock,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { ActionButton } from '@/components/ActionButton';
import { StatusBadge } from '@/components/StatusBadge';
import { useAppStore } from '@/hooks/useAppStore';

export default function IssuesScreen() {
  const { issues, addIssue } = useAppStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'emergency'>('medium');

  const issueCategories = [
    { id: 'damaged', title: 'Package Damaged', icon: Package, color: Colors.primary },
    { id: 'not-responding', title: 'Carrier Not Responding', icon: Phone, color: Colors.warning },
    { id: 'wrong-location', title: 'Wrong Delivery Location', icon: AlertTriangle, color: Colors.primary },
    { id: 'payment', title: 'Payment Issues', icon: Mail, color: Colors.success },
    { id: 'delay', title: 'Delivery Delay', icon: Clock, color: Colors.warning },
    { id: 'other', title: 'Other Issues', icon: HelpCircle, color: Colors.textSecondary },
  ];

  const priorityLevels = [
    { key: 'low', label: 'Low', color: Colors.success },
    { key: 'medium', label: 'Medium', color: Colors.warning },
    { key: 'high', label: 'High', color: Colors.primary },
    { key: 'emergency', label: 'Emergency', color: '#DC2626' },
  ];

  const handleSubmitIssue = () => {
    if (selectedCategory && description.trim()) {
      addIssue({
        category: issueCategories.find(c => c.id === selectedCategory)?.title || 'Other',
        description: description.trim(),
        priority,
        status: 'open',
      });
      setSelectedCategory('');
      setDescription('');
      setPriority('medium');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Support & Issues</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Quick Support Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Support</Text>
          <View style={styles.supportGrid}>
            <TouchableOpacity style={styles.supportButton}>
              <MessageCircle color={Colors.primary} size={24} />
              <Text style={styles.supportButtonText}>Live Chat</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.supportButton}>
              <Phone color={Colors.success} size={24} />
              <Text style={styles.supportButtonText}>Call Support</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.supportButton}>
              <Mail color={Colors.warning} size={24} />
              <Text style={styles.supportButtonText}>Email Support</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.supportButton}>
              <HelpCircle color={Colors.textSecondary} size={24} />
              <Text style={styles.supportButtonText}>FAQ</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Report New Issue */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Report New Issue</Text>
          
          {/* Issue Categories */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Select Issue Category</Text>
            <View style={styles.categoriesGrid}>
              {issueCategories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryButton,
                    selectedCategory === category.id && styles.categoryButtonActive
                  ]}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <category.icon 
                    color={selectedCategory === category.id ? Colors.white : category.color} 
                    size={20} 
                  />
                  <Text style={[
                    styles.categoryButtonText,
                    selectedCategory === category.id && styles.categoryButtonTextActive
                  ]}>
                    {category.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Description */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Describe the Issue</Text>
            <TextInput
              style={styles.descriptionInput}
              placeholder="Please provide detailed information about the issue..."
              multiline
              numberOfLines={4}
              value={description}
              onChangeText={setDescription}
              textAlignVertical="top"
            />
            
            <TouchableOpacity style={styles.photoButton}>
              <Camera color={Colors.primary} size={20} />
              <Text style={styles.photoButtonText}>Add Photo/Video Evidence</Text>
            </TouchableOpacity>
          </View>

          {/* Priority Level */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Priority Level</Text>
            <View style={styles.priorityContainer}>
              {priorityLevels.map((level) => (
                <TouchableOpacity
                  key={level.key}
                  style={[
                    styles.priorityButton,
                    { borderColor: level.color },
                    priority === level.key && { backgroundColor: level.color }
                  ]}
                  onPress={() => setPriority(level.key as any)}
                >
                  <Text style={[
                    styles.priorityButtonText,
                    { color: priority === level.key ? Colors.white : level.color }
                  ]}>
                    {level.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <ActionButton
            title="Submit Issue"
            onPress={handleSubmitIssue}
            disabled={!selectedCategory || !description.trim()}
            style={styles.submitButton}
          />
        </View>

        {/* Previous Issues */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Previous Issues ({issues.length})</Text>
          
          {issues.length > 0 ? (
            issues.map((issue) => (
              <View key={issue.id} style={styles.issueCard}>
                <View style={styles.issueHeader}>
                  <View style={styles.issueInfo}>
                    <Text style={styles.issueCategory}>{issue.category}</Text>
                    <Text style={styles.issueDescription} numberOfLines={2}>
                      {issue.description}
                    </Text>
                    <Text style={styles.issueDate}>
                      {new Date(issue.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                  <View style={styles.issueStatus}>
                    <StatusBadge 
                      status={issue.status as any} 
                      size="small" 
                    />
                    <View style={[
                      styles.priorityIndicator,
                      { backgroundColor: priorityLevels.find(p => p.key === issue.priority)?.color }
                    ]} />
                  </View>
                </View>
                
                <View style={styles.issueActions}>
                  <TouchableOpacity style={styles.issueActionButton}>
                    <Text style={styles.issueActionText}>View Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.issueActionButton}>
                    <Text style={styles.issueActionText}>Add Update</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <HelpCircle color={Colors.textLight} size={48} />
              <Text style={styles.emptyTitle}>No Issues Reported</Text>
              <Text style={styles.emptyText}>
                Your reported issues will appear here
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  supportGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  supportButton: {
    backgroundColor: Colors.white,
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  supportButtonText: {
    fontSize: 12,
    color: Colors.textPrimary,
    marginTop: 8,
    fontWeight: '600',
  },
  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.background,
    gap: 6,
    marginBottom: 8,
  },
  categoryButtonActive: {
    backgroundColor: Colors.primary,
  },
  categoryButtonText: {
    fontSize: 12,
    color: Colors.textPrimary,
  },
  categoryButtonTextActive: {
    color: Colors.white,
  },
  descriptionInput: {
    backgroundColor: Colors.background,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: Colors.textPrimary,
    minHeight: 100,
    marginBottom: 12,
  },
  photoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.background,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  photoButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
  },
  priorityButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  submitButton: {
    marginHorizontal: 20,
  },
  issueCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  issueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  issueInfo: {
    flex: 1,
  },
  issueCategory: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  issueDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  issueDate: {
    fontSize: 10,
    color: Colors.textLight,
  },
  issueStatus: {
    alignItems: 'flex-end',
    gap: 8,
  },
  priorityIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  issueActions: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  issueActionButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
  },
  issueActionText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    marginHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginTop: 12,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});