import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors, Theme } from '@/constants';
import { Button, Input } from '@/components';

export function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Login logic will be implemented later
    console.log('Login attempt:', { username, password });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.logo}>Mekteb</Text>
          <Text style={styles.subtitle}>Prijavite se na vaš nalog</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Korisničko ime"
            placeholder="Unesite korisničko ime"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Lozinka"
            placeholder="Unesite lozinku"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Button
            title="Prijavi se"
            onPress={handleLogin}
            variant="primary"
            size="large"
            fullWidth
          />

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>
              Zaboravili ste lozinku?
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Nemate nalog?{' '}
            <Text style={styles.footerLink}>Kontaktirajte administratora</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Theme.spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xxl,
  },
  logo: {
    fontSize: Theme.fontSize['4xl'],
    fontWeight: Theme.fontWeight.bold,
    color: Colors.primary,
    marginBottom: Theme.spacing.sm,
  },
  subtitle: {
    fontSize: Theme.fontSize.md,
    color: Colors.textSecondary,
  },
  form: {
    marginBottom: Theme.spacing.xl,
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: Theme.spacing.md,
  },
  forgotPasswordText: {
    fontSize: Theme.fontSize.sm,
    color: Colors.primary,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: Theme.fontSize.sm,
    color: Colors.textSecondary,
  },
  footerLink: {
    color: Colors.primary,
    fontWeight: Theme.fontWeight.medium,
  },
});
