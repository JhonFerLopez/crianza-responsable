import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import BackButton from '@/components/BackButton';
import { Colors } from '@/constants/Colors';

export default function RegisterScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    relationship: 'Padre',
  });
  const [errors, setErrors] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  });
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      username: '',
      password: '',
      confirmPassword: '',
      fullName: '',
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

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'El nombre completo es requerido';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Registro exitoso!');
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
            <Text style={styles.title}>Registro</Text>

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

              <CustomInput
                label="Nombre completo"
                value={formData.fullName}
                onChangeText={(text) => setFormData({ ...formData, fullName: text })}
                placeholder="Pepito Perez"
                autoCapitalize="words"
                error={errors.fullName}
              />

              <View style={styles.pickerContainer}>
                <Text style={styles.label}>Parentesco</Text>
                <View style={styles.pickerWrapper}>
                  <Picker
                    selectedValue={formData.relationship}
                    onValueChange={(value) => setFormData({ ...formData, relationship: value })}
                    style={styles.picker}
                  >
                    <Picker.Item label="Padre" value="Padre" />
                    <Picker.Item label="Madre" value="Madre" />
                    <Picker.Item label="Tutor" value="Tutor" />
                    <Picker.Item label="Cuidador" value="Cuidador" />
                    <Picker.Item label="Otro" value="Otro" />
                  </Picker>
                </View>
              </View>

              <View style={styles.buttonContainer}>
                <CustomButton
                  title="Registrarse"
                  onPress={handleRegister}
                  variant="secondary"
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
    paddingBottom: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 32,
  },
  form: {
    width: '100%',
  },
  pickerContainer: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 8,
    fontWeight: '500',
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  buttonContainer: {
    marginTop: 8,
  },
});