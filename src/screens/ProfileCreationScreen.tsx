import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { Profile, Gender, Unit } from '../types';
import { storage } from '../utils/storage';
import { generateId } from '../utils/helpers';

export const ProfileCreationScreen = ({ navigation, route }: any) => {
  const existingProfile = route.params?.profile as Profile | undefined;
  
  const [name, setName] = useState(existingProfile?.name || '');
  const [gender, setGender] = useState<Gender>(existingProfile?.gender || 'male');
  const [skinTone, setSkinTone] = useState(existingProfile?.skinTone || colors.skinTones[0]);
  const [unit, setUnit] = useState<Unit>(existingProfile?.unit || 'CM');

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }

    const profile: Profile = {
      id: existingProfile?.id || generateId(),
      name: name.trim(),
      gender,
      skinTone,
      unit,
      measurements: existingProfile?.measurements || {
        head: 0,
        neck: 0,
        chest: 0,
        waist: 0,
        hip: 0,
        thigh: 0,
        knee: 0,
        ankle: 0,
      },
      createdAt: existingProfile?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    await storage.saveProfile(profile);
    navigation.navigate('MeasurementInput', { profile });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          {existingProfile ? 'Edit Profile' : 'Create Profile'}
        </Text>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter name"
          placeholderTextColor={colors.textSecondary}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              gender === 'male' && styles.genderButtonActive,
            ]}
            onPress={() => setGender('male')}
          >
            <Text style={styles.genderIcon}>👨</Text>
            <Text
              style={[
                styles.genderText,
                gender === 'male' && styles.genderTextActive,
              ]}
            >
              Male
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.genderButton,
              gender === 'female' && styles.genderButtonActive,
            ]}
            onPress={() => setGender('female')}
          >
            <Text style={styles.genderIcon}>👩</Text>
            <Text
              style={[
                styles.genderText,
                gender === 'female' && styles.genderTextActive,
              ]}
            >
              Female
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Skin Tone</Text>
        <View style={styles.skinToneContainer}>
          {colors.skinTones.map((tone, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.skinToneButton,
                { backgroundColor: tone },
                skinTone === tone && styles.skinToneButtonActive,
              ]}
              onPress={() => setSkinTone(tone)}
            />
          ))}
        </View>

        <Text style={styles.label}>Unit</Text>
        <View style={styles.unitContainer}>
          <TouchableOpacity
            style={[
              styles.unitButton,
              unit === 'CM' && styles.unitButtonActive,
            ]}
            onPress={() => setUnit('CM')}
          >
            <Text
              style={[
                styles.unitText,
                unit === 'CM' && styles.unitTextActive,
              ]}
            >
              CM
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.unitButton,
              unit === 'INCHES' && styles.unitButtonActive,
            ]}
            onPress={() => setUnit('INCHES')}
          >
            <Text
              style={[
                styles.unitText,
                unit === 'INCHES' && styles.unitTextActive,
              ]}
            >
              Inches
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {existingProfile ? 'Update & Continue' : 'Save & Continue'}
          </Text>
        </TouchableOpacity>

        {existingProfile && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 24,
  },
  label: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    marginTop: 16,
  },
  input: {
    backgroundColor: colors.cardBackground,
    padding: 16,
    borderRadius: 8,
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  genderButton: {
    flex: 1,
    backgroundColor: colors.cardBackground,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.cardBackground,
  },
  genderButtonActive: {
    borderColor: colors.primary,
  },
  genderIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  genderText: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
  },
  genderTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  skinToneContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  skinToneButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: colors.border,
  },
  skinToneButtonActive: {
    borderColor: colors.primary,
    borderWidth: 3,
  },
  unitContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  unitButton: {
    flex: 1,
    backgroundColor: colors.cardBackground,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  unitButtonActive: {
    backgroundColor: colors.primary,
  },
  unitText: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
  },
  unitTextActive: {
    color: colors.black,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 32,
  },
  saveButtonText: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.black,
  },
  cancelButton: {
    backgroundColor: colors.cardBackground,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
});
