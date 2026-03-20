import { useAuth } from '@/app/AuthContext';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const { email, isLoggedIn } = useAuth();

  useEffect(() => {
    const guardTimer = setTimeout(() => {
      if (!isLoggedIn) {
        router.replace('/login');
      }
    }, 60);

    return () => clearTimeout(guardTimer);
  }, [isLoggedIn, router]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Retro Profile</Text>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{email || 'Unknown'}</Text>

        <Text style={styles.label}>Account Status:</Text>
        <Text style={styles.value}>{isLoggedIn ? 'Active' : 'Logged out'}</Text>

        <TouchableOpacity style={styles.button} onPress={() => router.back()} testID="back-button">
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#120f22',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    borderRadius: 18,
    padding: 24,
    backgroundColor: '#1d1b32',
    borderColor: '#a484ff',
    borderWidth: 1,
  },
  title: {
    color: '#f8f8ff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    color: '#c0b7fb',
    fontSize: 14,
    marginTop: 10,
  },
  value: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  button: {
    marginTop: 24,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#7c69ff',
    alignItems: 'center',
    width: 220,
    alignSelf: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
