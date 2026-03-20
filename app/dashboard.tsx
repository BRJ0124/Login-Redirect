import { useAuth } from '@/app/AuthContext';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardScreen() {
  const router = useRouter();
  const { isLoggedIn, email, logout } = useAuth();

  useEffect(() => {
    const guardTimer = setTimeout(() => {
      if (!isLoggedIn) {
        router.replace('/login');
      }
    }, 60);

    return () => clearTimeout(guardTimer);
  }, [isLoggedIn, router]);

  const goProfile = () => {
    router.push('/profile');
  };

  const onLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Retro Dashboard</Text>
        <Text style={styles.welcome}>Welcome back!</Text>
        <Text style={styles.info}>Logged in as: {email || 'Unknown user'}</Text>

        <TouchableOpacity style={[styles.button, styles.profileButton]} onPress={goProfile} testID="profile-button">
          <Text style={styles.buttonText}>Go to Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={onLogout} testID="logout-button">
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a192a',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    borderRadius: 18,
    padding: 24,
    backgroundColor: '#211e35',
    borderWidth: 1,
    borderColor: '#9366ff',
  },
  title: {
    color: '#e9e5ff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 6,
  },
  welcome: {
    color: '#c6bbff',
    fontSize: 18,
    marginBottom: 14,
  },
  info: {
    color: '#d0c8ff',
    marginBottom: 24,
    fontSize: 16,
  },
  button: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 14,
    width: 220,
    alignSelf: 'center',
  },
  profileButton: {
    backgroundColor: '#7f73ff',
  },
  logoutButton: {
    backgroundColor: '#ff3f71',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
