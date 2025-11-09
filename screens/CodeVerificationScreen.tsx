import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import CodeInput from '../components/CodeInput';
import { COLORS } from '../constants/colors';
import { useState } from 'react';

export default function CodeVerificationScreen() {
  const [code, setCode] = useState('');

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <Text style={styles.title}>Enter confirmation code</Text>
          <Text style={styles.subtitle}>A 4-digit code was sent to{'\n'} +380666543210</Text>

          <CodeInput code={code} />

          <Text style={styles.resend}>Resend code</Text>

          <PrimaryButton title="Continue" onPress={() => {}} style={{ marginTop: 40, width: '100%' }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1 },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 60,
  },
  resend: {
    marginTop: 24,
    color: COLORS.primary,
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});