import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '@/constants/Colors';

export default function PerfilScreen() {
  const router = useRouter();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const name = await AsyncStorage.getItem('userName');
      if (name) setUserName(name);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro que deseas cerrar sesión?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('userToken');
              await AsyncStorage.removeItem('userName');
              router.replace('./(auth)');
            } catch (error) {
              console.error('Error logging out:', error);
            }
          },
        },
      ]
    );
  };

  const MenuItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    showChevron = true,
    color = Colors.primary 
  }: any) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.menuIcon, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      {showChevron && <Ionicons name="chevron-forward" size={20} color={Colors.gray} />}
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#FAF5FF', '#FDF4FF', '#FEF3C7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Perfil</Text>
          </View>

          {/* Perfil Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {userName.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text style={styles.profileName}>{userName || 'Usuario'}</Text>
            <Text style={styles.profileEmail}>usuario@ejemplo.com</Text>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Editar Perfil</Text>
            </TouchableOpacity>
          </View>

          {/* Información del Niño */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Información del Niño</Text>
            <View style={styles.menuCard}>
              <MenuItem
                icon="person"
                title="Datos del niño"
                subtitle="Pedrito, 3 años"
                color="#8B5CF6"
                onPress={() => Alert.alert('Próximamente', 'Esta función estará disponible pronto')}
              />
              <MenuItem
                icon="calendar"
                title="Fecha de nacimiento"
                subtitle="15 de Marzo, 2021"
                color="#EC4899"
                onPress={() => Alert.alert('Próximamente', 'Esta función estará disponible pronto')}
              />
            </View>
          </View>

          {/* Configuración */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Configuración</Text>
            <View style={styles.menuCard}>
              <MenuItem
                icon="notifications"
                title="Notificaciones"
                subtitle="Gestionar alertas"
                color="#F59E0B"
                onPress={() => Alert.alert('Próximamente', 'Esta función estará disponible pronto')}
              />
              <MenuItem
                icon="time"
                title="Límites de tiempo"
                subtitle="Configurar restricciones"
                color="#3B82F6"
                onPress={() => Alert.alert('Próximamente', 'Esta función estará disponible pronto')}
              />
              <MenuItem
                icon="lock-closed"
                title="Privacidad"
                subtitle="Control de datos"
                color="#10B981"
                onPress={() => Alert.alert('Próximamente', 'Esta función estará disponible pronto')}
              />
            </View>
          </View>

          {/* Soporte */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Soporte</Text>
            <View style={styles.menuCard}>
              <MenuItem
                icon="help-circle"
                title="Ayuda y soporte"
                color="#8B5CF6"
                onPress={() => Alert.alert('Ayuda', 'Contáctanos en soporte@crianzaresponsable.com')}
              />
              <MenuItem
                icon="document-text"
                title="Términos y condiciones"
                color="#6B7280"
                onPress={() => Alert.alert('Próximamente', 'Esta función estará disponible pronto')}
              />
              <MenuItem
                icon="shield-checkmark"
                title="Política de privacidad"
                color="#6B7280"
                onPress={() => Alert.alert('Próximamente', 'Esta función estará disponible pronto')}
              />
            </View>
          </View>

          {/* Botón de Cerrar Sesión */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Cerrar Sesión</Text>
          </TouchableOpacity>

          <Text style={styles.version}>Versión 1.0.0</Text>

          <View style={{ height: 40 }} />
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
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  profileCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.white,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 16,
  },
  editButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  menuCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 13,
    color: Colors.gray,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
    marginLeft: 8,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.gray,
    marginTop: 24,
  },
});