import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import TacticalButton from '../components/TacticalButton';
import theme from '../theme';

const LoginScreen = () => {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Enter credentials');
      return;
    }

    try {
      setLoading(true);
      const response = await api.post(
        '/cc_assets/api/signin/',
        { username, password }
      );

      // Adjust if API response key differs
      const token = response.data.token || response.data.access;
      if (!token) throw new Error('Token not found');

      await login(token);
    } catch (error) {
      Alert.alert(
        'Authentication Failed',
        'Invalid credentials or server error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DEFENCE ACCESS</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor={theme.colors.textMuted}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={theme.colors.textMuted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TacticalButton
        title={loading ? 'AUTHENTICATING...' : 'LOGIN'}
        onPress={handleLogin}
        style={{ marginTop: theme.spacing.lg }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    justifyContent: 'center',
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
    letterSpacing: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
    color: theme.colors.textPrimary,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
});

export default LoginScreen;
