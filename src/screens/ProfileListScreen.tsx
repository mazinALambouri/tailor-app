import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { Profile } from '../types';
import { storage } from '../utils/storage';
import { formatDate } from '../utils/helpers';

export const ProfileListScreen = ({ navigation }: any) => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date');

  useEffect(() => {
    loadProfiles();
    const unsubscribe = navigation.addListener('focus', loadProfiles);
    return unsubscribe;
  }, [navigation]);

  const loadProfiles = async () => {
    const data = await storage.getProfiles();
    setProfiles(data);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Profile',
      'Are you sure you want to delete this profile?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await storage.deleteProfile(id);
            loadProfiles();
          },
        },
      ]
    );
  };

  const filteredProfiles = profiles
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const renderProfile = ({ item }: { item: Profile }) => (
    <TouchableOpacity
      style={styles.profileCard}
      onPress={() => navigation.navigate('MeasurementInput', { profile: item })}
    >
      <View style={styles.profileHeader}>
        <View>
          <Text style={styles.profileName}>{item.name}</Text>
          <Text style={styles.profileInfo}>
            {item.gender === 'male' ? '👨' : '👩'} • {item.unit}
          </Text>
        </View>
        <View
          style={[styles.skinToneIndicator, { backgroundColor: item.skinTone }]}
        />
      </View>
      <Text style={styles.profileDate}>
        Updated: {formatDate(item.updatedAt)}
      </Text>
      <View style={styles.profileActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('ProfileCreation', { profile: item })}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Measurement Profiles</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('ProfileCreation')}
        >
          <Text style={styles.addButtonText}>+ New</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search profiles..."
        placeholderTextColor={colors.textSecondary}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <View style={styles.sortContainer}>
        <TouchableOpacity
          style={[styles.sortButton, sortBy === 'date' && styles.sortButtonActive]}
          onPress={() => setSortBy('date')}
        >
          <Text
            style={[styles.sortButtonText, sortBy === 'date' && styles.sortButtonTextActive]}
          >
            Date
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.sortButton, sortBy === 'name' && styles.sortButtonActive]}
          onPress={() => setSortBy('name')}
        >
          <Text
            style={[styles.sortButtonText, sortBy === 'name' && styles.sortButtonTextActive]}
          >
            Name
          </Text>
        </TouchableOpacity>
      </View>

      {filteredProfiles.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateTitle}>No Profiles Yet</Text>
          <Text style={styles.emptyStateText}>
            Create your first measurement profile to get started
          </Text>
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => navigation.navigate('ProfileCreation')}
          >
            <Text style={styles.createButtonText}>Create Profile</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredProfiles}
          renderItem={renderProfile}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.black,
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
  sortContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sortButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    backgroundColor: colors.cardBackground,
  },
  sortButtonActive: {
    backgroundColor: colors.primary,
  },
  sortButtonText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
  },
  sortButtonTextActive: {
    color: colors.black,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
  profileCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  profileName: {
    fontSize: typography.fontSizes.lg,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  profileInfo: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
  },
  skinToneIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
  },
  profileDate: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  profileActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: colors.primary,
    marginRight: 8,
  },
  editButtonText: {
    fontSize: typography.fontSizes.sm,
    fontWeight: '600',
    color: colors.black,
  },
  deleteButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: colors.error,
  },
  deleteButtonText: {
    fontSize: typography.fontSizes.sm,
    fontWeight: '600',
    color: colors.white,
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
    marginBottom: 24,
  },
  createButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  createButtonText: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.black,
  },
});
