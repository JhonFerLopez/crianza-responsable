import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function SeguimientoScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<'day' | 'week' | 'month'>('week');

  const screenTimeData = [
    { day: 'Lun', hours: 2.5 },
    { day: 'Mar', hours: 3.0 },
    { day: 'Mié', hours: 2.0 },
    { day: 'Jue', hours: 2.8 },
    { day: 'Vie', hours: 3.2 },
    { day: 'Sáb', hours: 4.0 },
    { day: 'Dom', hours: 3.5 },
  ];

  const maxHours = Math.max(...screenTimeData.map(d => d.hours));

  return (
    <LinearGradient
      colors={['#FAF5FF', '#FDF4FF', '#FEF3C7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Seguimiento</Text>
          </View>

          {/* Selector de Período */}
          <View style={styles.periodSelector}>
            <TouchableOpacity
              style={[styles.periodButton, selectedPeriod === 'day' && styles.periodButtonActive]}
              onPress={() => setSelectedPeriod('day')}
            >
              <Text style={[styles.periodText, selectedPeriod === 'day' && styles.periodTextActive]}>
                Día
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.periodButton, selectedPeriod === 'week' && styles.periodButtonActive]}
              onPress={() => setSelectedPeriod('week')}
            >
              <Text style={[styles.periodText, selectedPeriod === 'week' && styles.periodTextActive]}>
                Semana
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.periodButton, selectedPeriod === 'month' && styles.periodButtonActive]}
              onPress={() => setSelectedPeriod('month')}
            >
              <Text style={[styles.periodText, selectedPeriod === 'month' && styles.periodTextActive]}>
                Mes
              </Text>
            </TouchableOpacity>
          </View>

          {/* Tiempo de Pantalla */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Tiempo de Pantalla</Text>
              <Text style={styles.cardSubtitle}>Promedio: 2.9h/día</Text>
            </View>
            
            {/* Gráfico Simple de Barras */}
            <View style={styles.chart}>
              {screenTimeData.map((item, index) => (
                <View key={index} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        { height: `${(item.hours / maxHours) * 100}%` }
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{item.day}</Text>
                  <Text style={styles.barValue}>{item.hours}h</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Desarrollo del Lenguaje */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Desarrollo del Lenguaje</Text>
            
            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Ionicons name="chatbubbles" size={24} color={Colors.primary} />
                <View style={styles.statInfo}>
                  <Text style={styles.statValue}>247</Text>
                  <Text style={styles.statLabel}>Palabras totales</Text>
                </View>
              </View>
              
              <View style={styles.statItem}>
                <Ionicons name="trending-up" size={24} color={Colors.secondary} />
                <View style={styles.statInfo}>
                  <Text style={styles.statValue}>+12</Text>
                  <Text style={styles.statLabel}>Esta semana</Text>
                </View>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <Text style={styles.progressLabel}>Progreso mensual</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '68%' }]} />
              </View>
              <Text style={styles.progressValue}>68% del objetivo</Text>
            </View>
          </View>

          {/* Actividades Registradas */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Actividades Esta Semana</Text>
            
            <View style={styles.activityStat}>
              <Ionicons name="book" size={20} color="#8B5CF6" />
              <Text style={styles.activityStatText}>Lectura: 5 sesiones</Text>
            </View>
            
            <View style={styles.activityStat}>
              <Ionicons name="musical-notes" size={20} color="#EC4899" />
              <Text style={styles.activityStatText}>Música: 3 sesiones</Text>
            </View>
            
            <View style={styles.activityStat}>
              <Ionicons name="game-controller" size={20} color="#F59E0B" />
              <Text style={styles.activityStatText}>Juegos: 8 sesiones</Text>
            </View>
            
            <View style={styles.activityStat}>
              <Ionicons name="tv" size={20} color="#3B82F6" />
              <Text style={styles.activityStatText}>Videos: 12 sesiones</Text>
            </View>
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
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  periodSelector: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  periodButtonActive: {
    backgroundColor: Colors.primary,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray,
  },
  periodTextActive: {
    color: Colors.white,
  },
  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: Colors.gray,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
    paddingTop: 20,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    width: '100%',
    height: 120,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: 24,
    backgroundColor: Colors.primary,
    borderRadius: 4,
    minHeight: 8,
  },
  barLabel: {
    fontSize: 11,
    color: Colors.gray,
    marginTop: 8,
  },
  barValue: {
    fontSize: 10,
    color: Colors.gray,
    marginTop: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statInfo: {
    marginLeft: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray,
  },
  progressContainer: {
    marginTop: 20,
  },
  progressLabel: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 8,
  },
  progressBar: {
    height: 10,
    backgroundColor: Colors.lightGray,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: 5,
  },
  progressValue: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 4,
  },
  activityStat: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  activityStatText: {
    marginLeft: 12,
    fontSize: 15,
    color: '#1F2937',
  },
});