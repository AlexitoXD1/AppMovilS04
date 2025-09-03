import { Pressable, Text, StyleSheet } from 'react-native';


export function PressableDemo() {
return (
<Pressable
onPress={() => {}}
style={({ pressed }) => [styles.base, pressed && styles.pressed]}
>
<Text style={{ color: 'white' }}>Presióname</Text>
</Pressable>
);
}


const styles = StyleSheet.create({
base: { backgroundColor: '#0ea5e9', padding: 12, borderRadius: 10 },
pressed: { opacity: 0.6 },
});