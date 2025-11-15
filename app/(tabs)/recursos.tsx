import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function RecursosScreen() {
  const recursos = [
    {
      id: 1,
      title: 'Guía de uso responsable de pantallas',
      category: 'Artículo',
      icon: 'document-text',
      color: '#8B5CF6',
    },
    {
      id: 2,
      title: 'Actividades para estimular el lenguaje',
      category: 'Guía práctica',
      icon: 'bulb',
      color: '#F59E0B',
    },
    {
      id: 3,
      title: 'Cuentos recomendados por edad',
      category: 'Lista',
      icon: 'book',
      color: '#EC4899',
    },
    {
      id: 4,
      title: 'Apps educativas verificadas',
      category: 'Directorio',
      icon: 'phone-portrait',
      color: '#3B82F6',
    },
    {
      id: 5,
      title: 'Consejos para establecer límites',
      category: 'Artículo',
      icon: 'time',
      color: '#10B981',
    },
    {
      id: 6,
      title: 'Desarrollo por etapas',
      category: 'Infografía',
      icon: 'analytics',
      color: '#F97316',
    },
  ];

  return (
    <LinearGradient
      colors={['#FAF5FF', '#FDF4FF', '#FEF3C7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Recursos</Text>
            <TouchableOpacity style={styles.searchButton}>
              <Ionicons name="search" size={20} color={Colors.gray} />
            </TouchableOpacity>
          </View>

          {/* Categorías */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
            contentContainerStyle={styles.categoriesContent}
          >
            <TouchableOpacity style={[styles.categoryChip, styles.categoryChipActive]}>
              <Text style={styles.categoryChipTextActive}>Todos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryChip}>
              <Text style={styles.categoryChipText}>Artículos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryChip}>
              <Text style={styles.categoryChipText}>Guías</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryChip}>
              <Text style={styles.categoryChipText}>Videos</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Recurso Destacado */}
          <View style={styles.featuredCard}>
            <View style={styles.featuredBadge}>
              <Ionicons name="star" size={12} color="#FFFFFF" />
              <Text style={styles.featuredBadgeText}>Destacado</Text>
            </View>
            <Text style={styles.featuredTitle}>
              Desarrollo del lenguaje en la primera infancia
            </Text>
            <Text style={styles.featuredDescription}>
              Una guía completa con actividades y consejos prácticos para estimular 
              el desarrollo del lenguaje en niños de 0 a 5 años.
            </Text>
            <TouchableOpacity style={styles.featuredButton}>
              <Text style={styles.featuredButtonText}>Leer más</Text>
              <Ionicons name="arrow-forward" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Lista de Recursos */}
          <Text style={styles.sectionTitle}>Todos los Recursos</Text>
          {recursos.map((recurso) => (
            <TouchableOpacity key={recurso.id} style={styles.resourceCard}>
              <View style={[styles.resourceIcon, { backgroundColor: `${recurso.color}20` }]}>
                <Ionicons name={recurso.icon as any} size={24} color={recurso.color} />
              </View>
              <View style={styles.resourceInfo}>
                <Text style={styles.resourceCategory}>{recurso.category}</Text>
                <Text style={styles.resourceTitle}>{recurso.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
            </TouchableOpacity>
          ))}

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
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesContent: {
    paddingHorizontal: 24,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: 14,
    color: Colors.gray,
    fontWeight: '600',
  },
  categoryChipTextActive: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: '600',
  },
  featuredCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  featuredBadgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  featuredDescription: {
    fontSize: 14,
    color: Colors.gray,
    lineHeight: 20,
    marginBottom: 16,
  },
  featuredButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary,
    marginRight: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceCategory: {
    fontSize: 12,
    color: Colors.gray,
    marginBottom: 2,
  },
  resourceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
});