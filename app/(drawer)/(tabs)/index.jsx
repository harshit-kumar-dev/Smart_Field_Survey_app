import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import userData from '../../../constants/userData.json';

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Custom App Header */}
        <View style={styles.header}>
          <Text style={styles.greetingText}>Welcome back,</Text>
          <Text style={styles.headerTitle}>{userData.name}</Text>
        </View>

        {/* Today's Survey Count */}
        <View style={[styles.card, styles.highlightCard]}>
          <Text style={[styles.cardTitle, styles.textWhite]}>Today&apos;s Surveys</Text>
          <Text style={[styles.countText, styles.textWhite]}>12</Text>
          <Text style={styles.textWhite}>Completed today</Text>
        </View>

        {/* Quick Action Cards */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsContainer}>
          <Pressable style={styles.actionCard} onPress={() => router.push('/new-survey')}>
            <Ionicons name="add-circle-outline" size={32} color="#798777" style={styles.actionIcon} />
            <Text style={styles.actionText}>New Survey</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => router.push('/history')}>
            <Ionicons name="time-outline" size={32} color="#798777" style={styles.actionIcon} />
            <Text style={styles.actionText}>View History</Text>
          </Pressable>
        </View>

        {/* Recent Survey Summary */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Surveys</Text>
          <Pressable onPress={() => router.push('/history')}>
            <Text style={styles.seeAllText}>See All</Text>
          </Pressable>
        </View>

        <Pressable style={styles.recentCard}>
          <View style={styles.recentIconContainer}>
            <Ionicons name="business-outline" size={24} color="#798777" />
          </View>
          <View style={styles.recentInfo}>
            <Text style={styles.recentTitle}>City Center Mall</Text>
            <Text style={styles.recentClient}>Client: ABC Corp</Text>
          </View>
          <Text style={styles.recentTime}>2h ago</Text>
        </Pressable>
        
        <Pressable style={styles.recentCard}>
          <View style={styles.recentIconContainer}>
            <Ionicons name="business-outline" size={24} color="#798777" />
          </View>
          <View style={styles.recentInfo}>
            <Text style={styles.recentTitle}>Downtown Plaza</Text>
            <Text style={styles.recentClient}>Client: XYZ Ltd</Text>
          </View>
          <Text style={styles.recentTime}>5h ago</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8EDE3',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 25,
    paddingVertical: 10,
  },
  greetingText: {
    fontSize: 16,
    color: '#888',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  highlightCard: {
    backgroundColor: '#798777',
    alignItems: 'center',
    paddingVertical: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  countText: {
    fontSize: 36,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  textWhite: {
    color: '#fff',
  },
  text: {
    fontSize: 16,
    marginBottom: 4,
    color: '#444',
  },
  subText: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 12,
    color: '#333',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: '#fff',
    flex: 1,
    padding: 20,
    borderRadius: 16,
    marginHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    borderWidth: 1,
    borderColor: '#eee',
  },
  actionText: {
    color: '#798777',
    fontWeight: 'bold',
    fontSize: 16,
  },
  actionIcon: {
    marginBottom: 8,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 12,
  },
  seeAllText: {
    color: '#798777',
    fontWeight: '600',
    fontSize: 14,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  recentIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8EDE3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  recentInfo: {
    flex: 1,
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  recentClient: {
    fontSize: 13,
    color: '#666',
  },
  recentTime: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
});
