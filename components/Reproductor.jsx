import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';


export default function ToggleButtonDemo() {
  const [playing, setPlaying] = useState(false);
  const label = playing ? '⏸️ Pause' : '▶️ Play';


  return (
    <View style={styles.card}>
      <TouchableOpacity
        accessibilityRole="button"
        style={[styles.btn, playing ? styles.btnOn : styles.btnOff]}
        onPress={() => setPlaying(p => !p)}
        onLongPress={() => setPlaying(false)}
      >
        <Text style={styles.btnText}>{label}</Text>
      </TouchableOpacity>
      <Text>Estado: {playing ? 'Reproduciendo' : 'Pausado'}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: '#f2f2f2', gap: 12 },
  btn: { paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnOn: { backgroundColor: '#0ea5e9' },
  btnOff: { backgroundColor: '#94a3b8' },
  btnText: { color: 'white', fontWeight: '700' },
});