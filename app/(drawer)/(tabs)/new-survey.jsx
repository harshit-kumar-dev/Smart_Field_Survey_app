import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSurvey } from '../../context/SurveyContext';

export default function NewSurveyScreen() {
  const router = useRouter();
  const { setCurrentDraft, currentPhoto, currentLocation, currentContact } = useSurvey();

  const [siteName, setSiteName] = useState('');
  const [clientName, setClientName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Normal'); // Low, Normal, High
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // YYYY-MM-DD

  const handleSubmit = () => {
    // Validate Required Fields
    if (!siteName.trim()) {
      Alert.alert('Validation Error', 'Site Name is required');
      return;
    }
    if (!clientName.trim()) {
      Alert.alert('Validation Error', 'Client Name is required');
      return;
    }
    
    setCurrentDraft({
      siteName,
      clientName,
      description,
      priority,
      date,
    });

    router.push('/survey-preview');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Create New Survey</Text>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Site Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter site name"
            value={siteName}
            onChangeText={setSiteName}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Client Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter client name"
            value={clientName}
            onChangeText={setClientName}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter description"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Priority</Text>
          <View style={styles.priorityContainer}>
            {['Low', 'Normal', 'High'].map((p) => (
              <Pressable
                key={p}
                style={[styles.priorityButton, priority === p && styles.priorityButtonActive]}
                onPress={() => setPriority(p)}
              >
                <Text style={[styles.priorityText, priority === p && styles.priorityTextActive]}>{p}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Date</Text>
          <TextInput
            style={styles.input}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Attachments</Text>
          <Pressable style={styles.attachmentButton} onPress={() => router.push('/(drawer)/camera')}>
            <Ionicons name="camera-outline" size={24} color="#798777" style={styles.attachmentIcon} />
            <Text style={styles.attachmentText}>{currentPhoto ? 'Photo Attached (Tap to change)' : 'Add Photo'}</Text>
          </Pressable>

          <Pressable style={styles.attachmentButton} onPress={() => router.push('/(drawer)/location')}>
            <Ionicons name="location-outline" size={24} color="#798777" style={styles.attachmentIcon} />
            <Text style={styles.attachmentText}>{currentLocation ? 'Location Attached (Tap to change)' : 'Add Location'}</Text>
          </Pressable>

          <Pressable style={styles.attachmentButton} onPress={() => router.push('/(drawer)/contacts')}>
            <Ionicons name="person-outline" size={24} color="#798777" style={styles.attachmentIcon} />
            <Text style={styles.attachmentText}>{currentContact ? `${currentContact.name} Attached` : 'Add Contact'}</Text>
          </Pressable>
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.submitButton,
            pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] }
          ]} 
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Continue</Text>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  priorityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#798777',
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: '#798777',
  },
  priorityText: {
    color: '#798777',
    fontWeight: 'bold',
  },
  priorityTextActive: {
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#798777',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  attachmentButton: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#798777',
    marginBottom: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  attachmentIcon: {
    marginRight: 8,
  },
  attachmentText: {
    color: '#798777',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
