import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { Fabric } from '../types';
import { formatPrice } from '../utils/helpers';

interface FabricCardProps {
  fabric: Fabric;
  onPress: () => void;
  onFavoritePress: () => void;
  isFavorite: boolean;
  onAddToCart?: () => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

export const FabricCard: React.FC<FabricCardProps> = ({
  fabric,
  onPress,
  onFavoritePress,
  isFavorite,
  onAddToCart,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: fabric.image }} style={styles.image} />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={onFavoritePress}
        >
          <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {fabric.name}
        </Text>
        <Text style={styles.type} numberOfLines={1}>
          {fabric.type}
        </Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(fabric.price)}</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.rating}>{fabric.rating.toFixed(1)}</Text>
          </View>
        </View>
        
        <View style={styles.colorsContainer}>
          {fabric.colors.slice(0, 4).map((color, index) => (
            <View
              key={index}
              style={[styles.colorSwatch, { backgroundColor: color }]}
            />
          ))}
          {fabric.colors.length > 4 && (
            <Text style={styles.moreColors}>+{fabric.colors.length - 4}</Text>
          )}
        </View>
        
        {onAddToCart && (
          <TouchableOpacity style={styles.addButton} onPress={onAddToCart}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: cardWidth,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    fontSize: 18,
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  type: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: typography.fontSizes.md,
    fontWeight: '700',
    color: colors.primary,
  },
  ratingContainer: {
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
  colorsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  colorSwatch: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  moreColors: {
    fontSize: typography.fontSizes.xs,
    color: colors.textSecondary,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: typography.fontSizes.sm,
    fontWeight: '600',
    color: colors.black,
  },
});
