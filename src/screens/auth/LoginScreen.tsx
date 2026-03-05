import { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useLoginMutation } from '../../hooks/useQueries';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const loginMutation = useLoginMutation();

  const handleRequestOtp = () => {
    if (phone.length !== 10) {
      Alert.alert('Invalid phone', 'Enter a 10-digit phone number');
      return;
    }
    // TODO: call authApi.requestOtp and handle lockout logic
    setOtpRequested(true);
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Enter the 6-digit OTP');
      return;
    }
    loginMutation.mutate({
      phone,
      otp,
      device_id: 'demo-device-id',
    });
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: '600', marginBottom: 24 }}>
        AMS Login
      </Text>

      <Text style={{ marginBottom: 8 }}>Phone number</Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={10}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      />

      {!otpRequested ? (
        <Button title="Request OTP" onPress={handleRequestOtp} />
      ) : (
        <>
          <Text style={{ marginTop: 16, marginBottom: 8 }}>OTP</Text>
          <TextInput
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
            maxLength={6}
            style={{
              borderWidth: 1,
              borderColor: '#ccc',
              padding: 12,
              borderRadius: 8,
              marginBottom: 16,
            }}
          />
          <Button
            title={loginMutation.isPending ? 'Verifying...' : 'Verify OTP'}
            onPress={handleVerifyOtp}
            disabled={loginMutation.isPending}
          />
        </>
      )}
    </View>
  );
}

