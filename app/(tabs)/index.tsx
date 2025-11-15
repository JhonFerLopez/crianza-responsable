import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function HomeScreen() {
  const childName = "Pedrito";

  return (
    <LinearGradient
      colors={['#FAF5FF', '#FDF4FF', '#FEF3C7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hola! 👋</Text>
              <Text style={styles.childName}>Seguimiento de {childName}</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Tarjeta de Resumen del Día */}
          <View style={styles.summaryCard}>
            <Text style={styles.cardTitle}>Resumen de Hoy</Text>
            <View style={styles.summaryGrid}>
              <View style={styles.summaryItem}>
                <Ionicons name="tv-outline" size={24} color={Colors.primary} />
                <Text style={styles.summaryValue}>2h 30m</Text>
                <Text style={styles.summaryLabel}>Tiempo en pantallas</Text>
              </View>
              <View style={styles.summaryItem}>
                <Ionicons name="chatbubbles-outline" size={24} color={Colors.secondary} />
                <Text style={styles.summaryValue}>45</Text>
                <Text style={styles.summaryLabel}>Palabras nuevas</Text>
              </View>
            </View>
          </View>

          {/* Acciones Rápidas */}
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#EDE9FE' }]}>
                <Ionicons name="add-circle" size={28} color={Colors.primary} />
              </View>
              <Text style={styles.actionText}>Registrar Actividad</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#FED7AA' }]}>
                <Ionicons name="time-outline" size={28} color={Colors.secondary} />
              </View>
              <Text style={styles.actionText}>Tiempo de Pantalla</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#DBEAFE' }]}>
                <Ionicons name="ribbon-outline" size={28} color="#3B82F6" />
              </View>
              <Text style={styles.actionText}>Logros</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#D1FAE5' }]}>
                <Ionicons name="calendar-outline" size={28} color="#10B981" />
              </View>
              <Text style={styles.actionText}>Calendario</Text>
            </TouchableOpacity>
          </View>

          {/* Actividades Recientes */}
          <Text style={styles.sectionTitle}>Actividades Recientes</Text>
          <View style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Ionicons name="book-outline" size={20} color={Colors.primary} />
              <Text style={styles.activityTitle}>Lectura de cuentos</Text>
            </View>
            <Text style={styles.activityTime}>Hace 2 horas - Duración: 20 min</Text>
            <Text style={styles.activityDescription}>
              Lectura del cuento "El patito feo" con interacción y preguntas
            </Text>
          </View>

          <View style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Ionicons name="game-controller-outline" size={20} color={Colors.secondary} />
              <Text style={styles.activityTitle}>Juego educativo</Text>
            </View>
            <Text style={styles.activityTime}>Hace 4 horas - Duración: 30 min</Text>
            <Text style={styles.activityDescription}>
              Aplicación educativa de formas y colores
            </Text>
          </View>

          <View style={{ height: 20 }} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: Colors.gray,
  },
  childName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 4,
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 4,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  actionCard: {
    width: '45%',
    backgroundColor: Colors.white,
    margin: 8,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  activityCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  activityTime: {
    fontSize: 12,
    color: Colors.gray,
    marginBottom: 8,
  },
  activityDescription: {
    fontSize: 14,
    color: Colors.gray,
    lineHeight: 20,
  },
});