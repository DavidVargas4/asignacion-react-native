import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Ejercicio1 from '@/components/Ejercicio1.js';
import Ejercicio2 from '@/components/Ejercicio2.js';
import Ejercicio3 from '@/components/Ejercicio3.js';
import Ejercicio4 from '@/components/Ejercicio4.js';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Ejercicio1 />
      <View style={styles.sep} />
      <Ejercicio2 />
      <View style={styles.sep} />
      <Ejercicio3 />
      <View style={styles.sep} />
      <Ejercicio4 />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  sep: { height: 30 },
});