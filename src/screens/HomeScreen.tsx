import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { FabricCard } from '../components/FabricCard';
import { TailorCard } from '../components/TailorCard';
import { sampleFabrics, sampleTailors } from '../data/sampleData';
import { storage } from '../utils/storage';

export const HomeScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'for-you' | 'sale'>('for-you');
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    loadFavorites();
    const unsubscribe = navigation.addListener('focus', loadFavorites);
    return unsubscribe;
  }, [navigation]);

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
      navigation.navigate('Bag');
    }
  };

  const forYouFabrics = sampleFabrics.slice(0, 8);
  const saleFabrics = sampleFabrics.filter((_, index) => index % 2 === 0);
  const displayedFabrics = activeTab === 'for-you' ? forYouFabrics : saleFabrics;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.location}>📍 Muscat, Oman</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'for-you' && styles.tabActive]}
          onPress={() => setActiveTab('for-you')}
        >
          <Text
            style={[styles.tabText, activeTab === 'for-you' && styles.tabTextActive]}
          >
            For you
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'sale' && styles.tabActive]}
          onPress={() => setActiveTab('sale')}
        >
          <Text
            style={[styles.tabText, activeTab === 'sale' && styles.tabTextActive]}
          >
            Sale
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.fabricsGrid}>
        {displayedFabrics.map((fabric) => (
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

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>New Shops</Text>
        {sampleTailors.slice(0, 3).map(tailor => (
          <TailorCard
            key={tailor.id}
            tailor={tailor}
            onPress={() => navigation.navigate('TailorDetail', { tailor })}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 16,
    paddingTop: 60,
  },
  location: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 16,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  fabricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  section: {
    padding: 16,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  fabricCard: {
    width: '48%',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  fabricImage: {
    width: '100%',
    height: 120,
  },
  fabricContent: {
    padding: 12,
  },
  fabricName: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  fabricPrice: {
    fontSize: typography.fontSizes.md,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 14,
    marginRight: 4,
  },
  rating: {
    fontSize: typography.fontSizes.sm,
    color: colors.text,
  },
  tailorCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  tailorImage: {
    width: '100%',
    height: 150,
  },
  tailorContent: {
    padding: 16,
  },
  tailorName: {
    fontSize: typography.fontSizes.lg,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  tailorAddress: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginBottom: 8,
  },
});
