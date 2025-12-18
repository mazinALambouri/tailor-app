import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { TailorCard } from '../components/TailorCard';
import { sampleTailors, omanCities } from '../data/sampleData';

export const TailorListScreen = ({ navigation }: any) => {
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTailors = sampleTailors.filter(tailor => {
    const matchesCity = selectedCity === 'All' || tailor.city === selectedCity;
    const matchesSearch = tailor.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tailors</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search tailors..."
        placeholderTextColor={colors.textSecondary}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.cityFilter}
        contentContainerStyle={styles.cityFilterContent}
      >
        <TouchableOpacity
          style={[
            styles.cityButton,
            selectedCity === 'All' && styles.cityButtonActive,
          ]}
          onPress={() => setSelectedCity('All')}
        >
          <Text
            style={[
              styles.cityButtonText,
              selectedCity === 'All' && styles.cityButtonTextActive,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
        {omanCities.map(city => (
          <TouchableOpacity
            key={city}
            style={[
              styles.cityButton,
              selectedCity === city && styles.cityButtonActive,
            ]}
            onPress={() => setSelectedCity(city)}
          >
            <Text
              style={[
                styles.cityButtonText,
                selectedCity === city && styles.cityButtonTextActive,
              ]}
            >
              {city}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredTailors}
        renderItem={({ item }) => (
          <TailorCard
            tailor={item}
            onPress={() => navigation.navigate('TailorDetail', { tailor: item })}
          />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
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
  searchInput: {
    backgroundColor: colors.cardBackground,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    borderRadius: 8,
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
  cityFilter: {
    marginBottom: 16,
  },
  cityFilterContent: {
    paddingHorizontal: 16,
  },
  cityButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.cardBackground,
    marginRight: 8,
  },
  cityButtonActive: {
    backgroundColor: colors.primary,
  },
  cityButtonText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
  },
  cityButtonTextActive: {
    color: colors.black,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
});
