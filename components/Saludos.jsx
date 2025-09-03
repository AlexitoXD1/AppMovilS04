import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';


export default function GreetingForm() {
  const [name, setName] = useState('');


  return (
    <View style={styles.card}>
      <Text style={styles.title}>¿Cómo te llamas?</Text>
      <TextInput
        placeholder="Escribe tu nombre"
        value={name}
        onChangeText={setName}
        onSubmitEditing={() => { }}
        style={styles.input}
      />
      <Text>Hola {name || '👋'}, ¡bienvenido!</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: '#f2f2f2', gap: 12 },
  title: { fontSize: 18, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 10 },
});