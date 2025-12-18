import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { FabricCard } from '../components/FabricCard';
import { Tailor } from '../types';
import { sampleFabrics } from '../data/sampleData';
import { storage } from '../utils/storage';

export const TailorDetailScreen = ({ navigation, route }: any) => {
  const tailor = route.params?.tailor as Tailor;
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const data = await storage.getFavorites();
    setFavorites(data);
  };

  const handleToggleFavorite = async (fabricId: string) => {
    await storage.toggleFavorite(fabricId);
    loadFavorites();
  };

  const handleAddToCart = async (fabricId: string) => {
    const fabric = sampleFabrics.find(f => f.id === fabricId);
    if (fabric) {
      await storage.addToCart({
        fabricId,
        quantity: 1,
        selectedColor: fabric.colors[0],
      });
    }
  };

  const tailorFabrics = sampleFabrics.filter(f =>
    tailor.fabrics.includes(f.id)
  );

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: tailor.image }} style={styles.headerImage} />
      
      <View style={styles.content}>
        <Text style={styles.name}>{tailor.name}</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📍 Address:</Text>
          <Text style={styles.infoText}>{tailor.address}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📞 Phone:</Text>
          <Text style={styles.infoText}>{tailor.phone}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🕐 Hours:</Text>
          <Text style={styles.infoText}>{tailor.hours}</Text>
        </View>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.statText}>{tailor.rating.toFixed(1)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statText}>{tailor.distance.toFixed(1)} km</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => navigation.navigate('BookAppointment', { tailor })}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Available Fabrics</Text>
        
        <View style={styles.fabricsGrid}>
          {tailorFabrics.map(fabric => (
            <FabricCard
              key={fabric.id}
              fabric={fabric}
              onPress={() => navigation.navigate('FabricDetail', { fabric })}
              onFavoritePress={() => handleToggleFavorite(fabric.id)}
              isFavorite={favorites.includes(fabric.id)}
              onAddToCart={() => handleAddToCart(fabric.id)}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
    width: 100,
  },
  infoText: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  star: {
    fontSize: 18,
    marginRight: 4,
  },
  statText: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.text,
  },
  bookButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  bookButtonText: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.black,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  fabricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
