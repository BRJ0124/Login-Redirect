import { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/app/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { isLoggedIn, login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/dashboard');
    }
  }, [isLoggedIn, router]);

  const onLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Validation Error', 'Please enter both email and password.');
      return;
    }

    login(email.trim());
    router.replace('/dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Retro Login Portal</Text>
        <Text style={styles.subtitle}>Enter your credentials to continue</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#d6bbff"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          testID="email-input"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#d6bbff"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          testID="password-input"
        />

        <TouchableOpacity style={styles.button} onPress={onLogin} testID="login-button">
          <Text style={styles.buttonText}>LOGIN</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#191720',
    padding: 24,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 18,
    backgroundColor: '#1f1a2d',
    borderColor: '#8f76ff',
    borderWidth: 1,
    padding: 24,
    shadowColor: '#8f76ff',
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },
  title: {
    color: '#f6f4ff',
    fontSize: 26,
    marginBottom: 8,
    fontWeight: '700',
  },
  subtitle: {
    color: '#c8beff',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#2a2341',
    borderColor: '#7a5dff',
    borderWidth: 1,
    color: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  button: {
    backgroundColor: '#7e5bff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    width: 220,
    alignSelf: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 1,
  },
});
