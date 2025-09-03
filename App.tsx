import React from 'react';
import PropTypes from 'prop-types';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';
import CounterDemo from './components/CounterDemo.jsx';
import ToggleButtonDemo from './components/Reproductor.jsx';
import GreetingForm from './components/Saludos.jsx';
import LoginScreen from './components/Login.jsx';


export default function App() {
return (
<SafeAreaView style={{ flex: 1 }}>
<ScrollView contentContainerStyle={{ padding: 16, gap: 20 }}>
<Text style={styles.h1}>Semana 4 · Sesión 7 – Eventos & Estado</Text>
<Section title="Demo A: Contador"><CounterDemo /></Section>
<Section title="Demo B: Play/Pause"><ToggleButtonDemo /></Section>
<Section title="Demo C: TextInput controlado"><GreetingForm /></Section>
<Section title="Mini-Lab: Login"><LoginScreen /></Section>
</ScrollView>
</SafeAreaView>
);
}


Section.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};


function Section({ title, children} : PropTypes) {
return (
<View style={{ gap: 8 }}>
<Text style={styles.h2}>{title}</Text>
{children}
</View>
);
}

const styles = StyleSheet.create({
  card: { alignSelf : 'center' , padding: 16, borderRadius: 12, backgroundColor: '#f2f2f2', gap: 12 },
  title: { fontSize: 18, fontWeight: '600' },
  h1: { padding : 30 , textAlign: 'center' , fontSize: 22, fontWeight: '800' },
   h2: { fontSize: 16, fontWeight: '700' },
});


