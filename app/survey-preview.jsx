import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSurvey } from './context/SurveyContext';

export default function SurveyPreviewScreen() {
  const router = useRouter();
  const { currentDraft, addSurvey, setCurrentDraft, currentPhoto, currentLocation, currentContact } = useSurvey();

  if (!currentDraft) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>No survey draft found.</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const handleSubmit = () => {
    addSurvey(currentDraft);
    setCurrentDraft(null);
    Alert.alert('Success', 'Survey submitted successfully!', [
      { text: 'OK', onPress: () => router.navigate('/(drawer)/(tabs)/history') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Survey Details</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Site Name:</Text>
            <Text style={styles.value}>{currentDraft.siteName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Client Name:</Text>
            <Text style={styles.value}>{currentDraft.clientName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Priority:</Text>
            <Text style={styles.value}>{currentDraft.priority}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>{currentDraft.date}</Text>
          </View>
          <View style={styles.rowCol}>
            <Text style={styles.label}>Description / Notes:</Text>
            <Text style={styles.valueNote}>{currentDraft.description || 'N/A'}</Text>
          </View>
        </View>
        
        {/* Attachments from context */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Attachments</Text>
          <Text style={currentPhoto ? styles.value : styles.placeholderText}>
            Photo: {currentPhoto ? 'Captured' : 'No Photo Attached'}
          </Text>
          <Text style={currentLocation ? styles.value : styles.placeholderText}>
            Location: {currentLocation ? `Lat: ${currentLocation.coords.latitude.toFixed(4)}, Lon: ${currentLocation.coords.longitude.toFixed(4)}` : 'No Location Attached'}
          </Text>
          <Text style={currentContact ? styles.value : styles.placeholderText}>
            Contact: {currentContact ? currentContact.name : 'No Contact Attached'}
          </Text>
        </View>

        <View style={styles.buttonRow}>
          <Pressable style={[styles.button, styles.editButton]} onPress={() => router.back()}>
            <Text style={styles.editButtonText}>Edit Survey</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.submitButton]} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit Survey</Text>
          </Pressable>
        </View>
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
    padding: 20,
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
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
  },
  valueNote: {
    fontSize: 16,
    color: '#111',
    marginTop: 4,
    fontStyle: 'italic',
  },
  placeholderText: {
    color: '#888',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  editButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#798777',
  },
  submitButton: {
    backgroundColor: '#28a745',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  editButtonText: {
    color: '#798777',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 18,
    color: '#FF3B30',
    marginBottom: 20,
  },
});
