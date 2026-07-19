import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Alert, SafeAreaView } from 'react-native';
import * as Clipboard from 'expo-clipboard';

export default function ClipboardScreen() {
  const [pastedText, setPastedText] = useState('');

  const copyToClipboard = async (text, type) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('Success', `${type} copied to clipboard!`);
  };

  const fetchCopiedText = async () => {
    const text = await Clipboard.getStringAsync();
    setPastedText(text);
  };

  const clearClipboardData = async () => {
    await Clipboard.setStringAsync('');
    setPastedText('');
    Alert.alert('Cleared', 'Clipboard data has been cleared.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Clipboard Actions</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Copy</Text>
          <Pressable 
            style={styles.actionButton} 
            onPress={() => copyToClipboard('SRV-2023-0891', 'Survey ID')}
          >
            <Text style={styles.actionButtonText}>Copy Survey ID (SRV-2023-0891)</Text>
          </Pressable>
          
          <Pressable 
            style={styles.actionButton} 
            onPress={() => copyToClipboard('+1 234 567 8900', 'Contact Number')}
          >
            <Text style={styles.actionButtonText}>Copy Contact Number</Text>
          </Pressable>

          <Pressable 
            style={styles.actionButton} 
            onPress={() => copyToClipboard('Lat: 40.7128, Lon: -74.0060', 'Location')}
          >
            <Text style={styles.actionButtonText}>Copy Current Location</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Paste & View Notes</Text>
          <View style={styles.pasteArea}>
            <TextInput
              style={styles.textInput}
              multiline
              placeholder="Pasted notes will appear here..."
              value={pastedText}
              onChangeText={setPastedText}
            />
          </View>
          <View style={styles.row}>
            <Pressable style={[styles.button, styles.pasteButton]} onPress={fetchCopiedText}>
              <Text style={styles.buttonText}>Paste Notes</Text>
            </Pressable>
            
            <Pressable style={[styles.button, styles.clearButton]} onPress={clearClipboardData}>
              <Text style={styles.buttonText}>Clear Data</Text>
            </Pressable>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8EDE3',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#798777',
    marginBottom: 5,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#444',
  },
  actionButton: {
    backgroundColor: '#e6f2ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#b3d9ff',
  },
  actionButtonText: {
    color: '#798777',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  pasteArea: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    backgroundColor: '#fafafa',
  },
  textInput: {
    flex: 1,
    textAlignVertical: 'top',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  pasteButton: {
    backgroundColor: '#34C759',
  },
  clearButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
