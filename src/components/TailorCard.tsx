import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { Tailor } from '../types';

interface TailorCardProps {
  tailor: Tailor;
  onPress: () => void;
}

export const TailorCard: React.FC<TailorCardProps> = ({ tailor, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: tailor.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{tailor.name}</Text>
        <Text style={styles.location}>📍 {tailor.address}</Text>
        <View style={styles.footer}>
          <View style={styles.ratingContainer}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.rating}>{tailor.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.distance}>{tailor.distance.toFixed(1)} km</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: typography.fontSizes.lg,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  location: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 16,
    marginRight: 4,
  },
  rating: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.text,
  },
  distance: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
  },
});
