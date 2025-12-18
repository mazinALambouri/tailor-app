import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { Fabric } from '../types';
import { formatPrice } from '../utils/helpers';
import { storage } from '../utils/storage';

export const FabricDetailScreen = ({ navigation, route }: any) => {
  const fabric = route.params?.fabric as Fabric;
  const [selectedColor, setSelectedColor] = useState(fabric.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    checkFavorite();
  }, []);

  const checkFavorite = async () => {
    const favorites = await storage.getFavorites();
    setIsFavorite(favorites.includes(fabric.id));
  };

  const handleToggleFavorite = async () => {
    await storage.toggleFavorite(fabric.id);
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = async () => {
    await storage.addToCart({
      fabricId: fabric.id,
      quantity,
      selectedColor,
    });
    Alert.alert('Success', 'Added to cart', [
      { text: 'Continue Shopping', style: 'cancel' },
      { text: 'View Cart', onPress: () => navigation.navigate('Bag') },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: fabric.image }} style={styles.image} />
      
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={handleToggleFavorite}
      >
        <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.name}>{fabric.name}</Text>
        <Text style={styles.type}>{fabric.type}</Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(fabric.price)}</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.rating}>{fabric.rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{fabric.description}</Text>

        <Text style={styles.sectionTitle}>Material</Text>
        <Text style={styles.material}>{fabric.material}</Text>

        <Text style={styles.sectionTitle}>Available Colors</Text>
        <View style={styles.colorsContainer}>
          {fabric.colors.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.colorSwatch,
                { backgroundColor: color },
                selectedColor === color && styles.colorSwatchActive,
              ]}
              onPress={() => setSelectedColor(color)}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Quantity</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.stockText}>
          {fabric.stock > 0 ? `${fabric.stock} meters in stock` : 'Out of stock'}
        </Text>

        <TouchableOpacity
          style={[styles.addButton, fabric.stock === 0 && styles.addButtonDisabled]}
          onPress={handleAddToCart}
          disabled={fabric.stock === 0}
        >
          <Text style={styles.addButtonText}>
            {fabric.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: 60,
    right: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    fontSize: 24,
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  type: {
    fontSize: typography.fontSizes.lg,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  price: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: '700',
    color: colors.primary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 20,
    marginRight: 4,
  },
  rating: {
    fontSize: typography.fontSizes.lg,
    fontWeight: '600',
    color: colors.text,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.lg,
    fontWeight: '700',
    color: colors.text,
    marginTop: 24,
    marginBottom: 12,
  },
  description: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  material: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
  colorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorSwatch: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: colors.border,
  },
  colorSwatchActive: {
    borderColor: colors.primary,
    borderWidth: 3,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: typography.fontSizes.xl,
    color: colors.text,
    fontWeight: '700',
  },
  quantityText: {
    fontSize: typography.fontSizes.xl,
    color: colors.text,
    fontWeight: '600',
    marginHorizontal: 24,
  },
  stockText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginTop: 16,
    marginBottom: 24,
  },
  addButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  addButtonDisabled: {
    backgroundColor: colors.cardBackground,
  },
  addButtonText: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.black,
  },
});
