import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '@/components/CustomButton';
import { Colors } from '@/constants/Colors';

export default function PresentationScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#FAF5FF', '#FDF4FF', '#FEF3C7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.imageContainer}>
            <View style={[styles.bubble, styles.bubble1]} />
            <View style={[styles.bubble, styles.bubble2]} />
            <View style={[styles.bubble, styles.bubble3]} />
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=400&fit=crop' }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.title}>Crianza Responsable</Text>
          <Text style={styles.description}>
            Herramienta diseñada para ayudar a padres y cuidadores a asumir 
            responsabilidades sobre el uso de las pantallas y el desarrollo 
            del lenguaje en la primera infancia
          </Text>

          <View style={styles.buttonContainer}>
            <CustomButton
              title="Inicio →"
              onPress={() => router.push('./(auth)/login')}
              variant="primary"
            />
            <View style={styles.buttonSpacer} />
            <CustomButton
              title="Registrarse →"
              onPress={() => router.push('./(auth)/register')}
              variant="secondary"
            />
          </View>
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 32,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 24,
  },
  bubble: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.6,
  },
  bubble1: {
    width: 32,
    height: 32,
    backgroundColor: '#FCA5A5',
    top: 16,
    left: -16,
  },
  bubble2: {
    width: 24,
    height: 24,
    backgroundColor: '#C4B5FD',
    top: 48,
    right: -12,
  },
  bubble3: {
    width: 40,
    height: 40,
    backgroundColor: '#FDE047',
    bottom: 32,
    left: -20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: Colors.gray,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
    paddingHorizontal: 16,
  },
  buttonContainer: {
    width: '100%',
  },
  buttonSpacer: {
    height: 12,
  },
});