import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, TextInput, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSurvey } from '../../context/SurveyContext';

export default function HistoryScreen() {
  const router = useRouter();
  const { surveys, deleteSurvey } = useSurvey();
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All'); // All, Low, Normal, High

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Survey',
      'Are you sure you want to delete this survey?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteSurvey(id) }
      ]
    );
  };

  const filteredSurveys = surveys.filter(survey => {
    const matchesSearch = survey.siteName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          survey.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || survey.priority === priorityFilter;
    
    return matchesSearch && matchesPriority;
  });

  const renderSurveyItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.siteName}>{item.siteName}</Text>
        <View style={[styles.priorityBadge, styles[`priority${item.priority}`]]}>
          <Text style={styles.priorityText}>{item.priority}</Text>
        </View>
      </View>
      <Text style={styles.clientName}>Client: {item.clientName}</Text>
      <Text style={styles.dateText}>Date: {item.date}</Text>
      
      <View style={styles.actionRow}>
        <Pressable 
          style={styles.viewButton} 
          onPress={() => router.push({ pathname: '/survey-details', params: { id: item.id } })}
        >
          <Text style={styles.viewButtonText}>View Details</Text>
        </Pressable>
        <Pressable 
          style={styles.deleteButton} 
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by site or client..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <View style={styles.filterRow}>
          <Text style={styles.filterLabel}>Filter Priority:</Text>
          {['All', 'Low', 'Normal', 'High'].map(p => (
            <Pressable 
              key={p} 
              style={[styles.filterChip, priorityFilter === p && styles.filterChipActive]}
              onPress={() => setPriorityFilter(p)}
            >
              <Text style={[styles.filterChipText, priorityFilter === p && styles.filterChipTextActive]}>{p}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {filteredSurveys.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No surveys found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredSurveys}
          keyExtractor={(item) => item.id}
          renderItem={renderSurveyItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8EDE3',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  filterLabel: {
    marginRight: 8,
    fontWeight: '600',
    color: '#555',
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#e0e0e0',
    marginRight: 8,
    marginBottom: 4,
  },
  filterChipActive: {
    backgroundColor: '#798777',
  },
  filterChipText: {
    fontSize: 12,
    color: '#333',
  },
  filterChipTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  siteName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  priorityHigh: {
    backgroundColor: '#FFE5E5',
  },
  priorityNormal: {
    backgroundColor: '#E5F0FF',
  },
  priorityLow: {
    backgroundColor: '#E5FFE5',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  clientName: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  viewButton: {
    backgroundColor: '#798777',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 8,
  },
  viewButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
  },
});
