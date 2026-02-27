import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>

      {/* Header / Welcome Section */}
      <View style={styles.headerSection}>
        <Text style={styles.systemTitle}>Delarama System</Text>
        <Text style={styles.welcomeMessage}>Welcome to Delarama System</Text>
        <Text style={styles.subtitle}>Please sign in to continue</Text>
      </View>

      {/* Form Card */}
      <View style={styles.card}>

        {/* Username Field */}
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        {/* Password Field */}
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        {/* Login Button */}
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEDCE',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  /* Header */
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  systemTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0C2C55',
    letterSpacing: 1,
    marginBottom: 8,
  },
  welcomeMessage: {
    fontSize: 16,
    color: '#296374',
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#296374',
    opacity: 0.8,
  },

  /* Card */
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#0C2C55',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },

  /* Labels */
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0C2C55',
    marginBottom: 6,
    marginTop: 12,
  },

  /* Input Fields */
  input: {
    height: 48,
    borderWidth: 1.5,
    borderColor: '#296374',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#0C2C55',
    backgroundColor: '#FAFAFA',
  },

  /* Login Button */
  loginButton: {
    marginTop: 28,
    backgroundColor: '#0C2C55',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#EDEDCE',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});