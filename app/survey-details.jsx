import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSurvey } from './context/SurveyContext';

export default function SurveyDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { surveys } = useSurvey();
  const router = useRouter();

  const survey = surveys.find(s => s.id === id);

  if (!survey) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>Survey not found.</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Survey Details</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Survey ID:</Text>
            <Text style={styles.value}>{survey.id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Site Name:</Text>
            <Text style={styles.value}>{survey.siteName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Client Name:</Text>
            <Text style={styles.value}>{survey.clientName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Priority:</Text>
            <Text style={styles.value}>{survey.priority}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>{survey.date}</Text>
          </View>
          <View style={styles.rowCol}>
            <Text style={styles.label}>Description / Notes:</Text>
            <Text style={styles.valueNote}>{survey.description || 'N/A'}</Text>
          </View>
        </View>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back to History</Text>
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
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  rowCol: {
    flexDirection: 'column',
    marginTop: 8,
  },
  label: {
    fontWeight: '600',
    color: '#555',
    fontSize: 16,
  },
  value: {
    fontSize: 16,
    color: '#111',
    flex: 1,
    textAlign: 'right',
  },
  valueNote: {
    fontSize: 16,
    color: '#111',
    marginTop: 6,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#798777',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#798777',
  },
  backButtonText: {
    color: '#798777',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 18,
    color: '#FF3B30',
    marginBottom: 16,
  },
});
