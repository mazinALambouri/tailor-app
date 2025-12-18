import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { FabricCard } from '../components/FabricCard';
import { sampleFabrics } from '../data/sampleData';
import { storage } from '../utils/storage';

export const FavoritesScreen = ({ navigation }: any) => {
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
    }
  };

  const favoriteFabrics = sampleFabrics.filter(f => favorites.includes(f.id));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorites</Text>
      </View>

      {favoriteFabrics.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateTitle}>No Favorites Yet</Text>
          <Text style={styles.emptyStateText}>
            Start adding fabrics to your favorites
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoriteFabrics}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <FabricCard
                fabric={item}
                onPress={() => navigation.navigate('FabricDetail', { fabric: item })}
                onFavoritePress={() => handleToggleFavorite(item.id)}
                isFavorite={true}
                onAddToCart={() => handleAddToCart(item.id)}
              />
            </View>
          )}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
        />
      )}
    </View>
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
  title: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
  },
  listContent: {
    padding: 16,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '48%',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyStateTitle: {
    fontSize: typography.fontSizes.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
