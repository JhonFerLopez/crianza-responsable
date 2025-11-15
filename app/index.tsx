import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Verificar si el usuario ya está logueado
      const userToken = await AsyncStorage.getItem('userToken');
      
      // Pequeño delay para evitar flash
      await new Promise(resolve => setTimeout(resolve, 500));

      if (userToken) {
        // Si hay token, ir a la app principal
        router.replace('/(tabs)');
      } else {
        // Si no hay token, ir a la presentación
        router.replace('./(auth)');
      }
    } catch (error) {
      console.error('Error checking auth:', error);
      router.replace('./(auth)');
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAF5FF',
  },
});
