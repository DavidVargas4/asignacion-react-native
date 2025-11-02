import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Ejercicio2() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    console.log(`Contador: ${contador}`);
  }, [contador]);

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Ejercicio 2</Text>
      <Text style={styles.numero}>{contador}</Text>
      <Button title="Incrementar" onPress={() => setContador(contador + 1)} color="#007bff" />
      {contador % 5 === 0 && contador > 0 && <Text style={styles.multiplo}>Múltiplo de 5</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', margin: 15, padding: 20, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, alignItems: 'center' },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  numero: { fontSize: 36, marginVertical: 16, fontWeight: 'bold' },
  multiplo: { fontSize: 16, color: '#1976d2', marginTop: 10, fontWeight: 'bold' },
});