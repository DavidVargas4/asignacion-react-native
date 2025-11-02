import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function Ejercicio1() {
  const [usuario, setUsuario] = useState({ nombre: '', edad: '' });

  const handleChange = (campo, valor) => {
    setUsuario({ ...usuario, [campo]: valor });
  };

  const esEdadValida = !isNaN(usuario.edad) && usuario.edad !== '';

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Ejercicio 1</Text>
      <TextInput style={styles.input} placeholder="Nombre" value={usuario.nombre} onChangeText={(t) => handleChange('nombre', t)} />
      <TextInput style={styles.input} placeholder="Edad" value={usuario.edad} onChangeText={(t) => handleChange('edad', t)} keyboardType="numeric" />
      {esEdadValida ? (
        <Text style={styles.mensaje}>Hola, {usuario.nombre || 'amigo'}. Tienes {usuario.edad} años.</Text>
      ) : (
        <Text style={styles.error}>Edad debe ser un número</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', margin: 15, padding: 20, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 14, marginBottom: 12, borderRadius: 10, backgroundColor: '#f9f9f9' },
  mensaje: { fontSize: 16, color: '#28a745', marginTop: 10 },
  error: { fontSize: 16, color: '#dc3545', marginTop: 10 },
});