import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MapComponent({ location }) {
  if (!location) return null;
  return (
    <View style={styles.mapContainer}>
      <Text style={styles.text}>Map is not supported on Web.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    height: 200,
    width: '100%',
    borderRadius: 8,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  text: {
    color: '#888',
  }
});
