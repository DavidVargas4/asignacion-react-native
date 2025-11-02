import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Ejercicio3() {
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setHora(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Ejercicio 3</Text>
      <Text style={styles.reloj}>
        {hora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', margin: 15, padding: 20, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, alignItems: 'center' },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  reloj: { fontSize: 48, fontFamily: 'monospace', color: '#6a1b9a' },
});