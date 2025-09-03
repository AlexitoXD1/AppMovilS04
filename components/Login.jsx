import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const trimmedUser = username.trim();
  const isValid = trimmedUser.length >= 3 && password.length >= 4;

  const handleLogin = () => {
    if (trimmedUser === 'admin' && password === '1234') {
      Alert.alert('✅ Acceso concedido', 'Bienvenido, administrador.');
    } else {
      Alert.alert('❌ Acceso denegado', 'Usuario o contraseña incorrectos');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.container}>
            <Text style={styles.title}>Inicio de sesión</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Usuario</Text>
              <TextInput
                placeholder="mín. 3 caracteres"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                onSubmitEditing={Keyboard.dismiss}
                style={styles.input}
                testID="input-username"
                accessibilityLabel="Campo de usuario"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Contraseña</Text>
              <View style={styles.passwordRow}>
                <TextInput
                  placeholder="mín. 4 caracteres"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  style={[styles.input, { flex: 1 }]}
                  testID="input-password"
                  accessibilityLabel="Campo de contraseña"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(p => !p)}
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  style={styles.toggleBtn}
                  testID="toggle-password-visibility"
                >
                  <Text style={styles.toggleText}>
                    {showPassword ? 'Ocultar' : 'Mostrar'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={!isValid}
              style={[styles.button, !isValid && styles.buttonDisabled]}
              accessibilityRole="button"
              accessibilityState={{ disabled: !isValid }}
              testID="button-login"
            >
              <Text style={styles.buttonText}>Ingresar</Text>
            </TouchableOpacity>

            <Text style={styles.hint}>
              Demo: usuario <Text style={styles.code}>admin</Text> · contraseña{' '}
              <Text style={styles.code}>1234</Text>
            </Text>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0f172a' }, // azul oscuro
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: '#e2e8f0',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  field: { gap: 8 },
  label: { color: '#94a3b8', fontSize: 14, fontWeight: '600' },
  input: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: '#e2e8f0',
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#0ea5e9',
  },
  toggleText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 12,
  },
  button: {
    marginTop: 8,
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#16a34a66',
  },
  buttonText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  hint: {
    marginTop: 8,
    textAlign: 'center',
    color: '#94a3b8',
  },
  code: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    color: '#eab308',
  },
});
