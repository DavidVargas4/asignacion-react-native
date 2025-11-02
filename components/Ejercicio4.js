import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Ejercicio4() {
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setCargando(false), 3000);
    return () => clearTimeout(id);
  }, []);

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Ejercicio 4</Text>
      <Text style={styles.mensaje}>{cargando ? 'Cargando...' : 'Bienvenido'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', margin: 15, padding: 20, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, alignItems: 'center' },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  mensaje: { fontSize: 20, fontWeight: 'bold', color: '#ff8f00' },
});