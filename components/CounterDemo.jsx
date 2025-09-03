import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';


export default function CounterDemo() {
const [count, setCount] = useState(0);


return (
<View style={styles.card}>
<Text style={styles.title}>Contador: {count}</Text>
<Button title="Sumar" onPress={() => setCount(prev => prev + 1)} />
</View>
);
}


const styles = StyleSheet.create({
card: { padding: 16, borderRadius: 12, backgroundColor: '#f2f2f2', gap: 12 },
title: { fontSize: 18, fontWeight: '600' },
});