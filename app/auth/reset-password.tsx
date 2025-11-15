import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import BackButton from '@/components/BackButton';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      username: '',
      password: '',
      confirmPassword: '',
    };

    if (!formData.username.trim()) {
      newErrors.username = 'El usuario es requerido';
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
      valid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleResetPassword = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Contraseña restablecida exitosamente!');
      router.push('./(auth)/login');
    }, 1500);
  };

  return (
    <LinearGradient
      colors={['#FAF5FF', '#FDF4FF', '#FEF3C7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <BackButton />

          <View style={styles.content}>
            <Text style={styles.title}>Restaurar contraseña</Text>

            <View style={styles.form}>
              <CustomInput
                label="Usuario / Email"
                value={formData.username}
                onChangeText={(text) => setFormData({ ...formData, username: text })}
                placeholder="Pepito_Perez"
                autoCapitalize="none"
                error={errors.username}
              />

              <CustomInput
                label="Contraseña"
                value={formData.password}
                onChangeText={(text) => setFormData({ ...formData, password: text })}
                placeholder="Pepito_123"
                secureTextEntry
                error={errors.password}
              />

              <CustomInput
                label="Repetir contraseña"
                value={formData.confirmPassword}
                onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
                placeholder="Pepito_123"
                secureTextEntry
                error={errors.confirmPassword}
              />

              <View style={styles.buttonContainer}>
                <CustomButton
                  title="Guardar"
                  onPress={handleResetPassword}
                  loading={loading}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 32,
  },
  form: {
    width: '100%',
  },
  buttonContainer: {
    marginTop: 16,
  },
});