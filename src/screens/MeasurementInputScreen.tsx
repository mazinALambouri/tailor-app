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
import { Profile, Measurements } from '../types';
import { storage } from '../utils/storage';
import { BodyDiagram } from '../components/BodyDiagram';
import { convertUnit } from '../utils/helpers';

export const MeasurementInputScreen = ({ navigation, route }: any) => {
  const profile = route.params?.profile as Profile;
  const [measurements, setMeasurements] = useState<Measurements>(
    profile.measurements
  );

  const measurementFields: Array<{ key: keyof Measurements; label: string }> = [
    { key: 'head', label: 'Head' },
    { key: 'neck', label: 'Neck' },
    { key: 'chest', label: 'Chest' },
    { key: 'waist', label: 'Waist' },
    { key: 'hip', label: 'Hip' },
    { key: 'thigh', label: 'Thigh' },
    { key: 'knee', label: 'Knee' },
    { key: 'ankle', label: 'Ankle' },
  ];

  const handleSave = async () => {
    const updatedProfile: Profile = {
      ...profile,
      measurements,
      updatedAt: new Date(),
    };

    await storage.saveProfile(updatedProfile);
    Alert.alert('Success', 'Measurements saved successfully', [
      { text: 'OK', onPress: () => navigation.navigate('ProfileList') },
    ]);
  };

  const updateMeasurement = (key: keyof Measurements, value: string) => {
    const numValue = parseFloat(value) || 0;
    setMeasurements(prev => ({ ...prev, [key]: numValue }));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Measurements</Text>
        <Text style={styles.subtitle}>{profile.name}</Text>

        <BodyDiagram
          gender={profile.gender}
          skinTone={profile.skinTone}
        />

        <View style={styles.measurementsContainer}>
          {measurementFields.map(field => (
            <View key={field.key} style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>{field.label}</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.measurementInput}
                  keyboardType="decimal-pad"
                  placeholder="0"
                  placeholderTextColor={colors.textSecondary}
                  value={
                    measurements[field.key] > 0
                      ? measurements[field.key].toString()
                      : ''
                  }
                  onChangeText={value => updateMeasurement(field.key, value)}
                />
                <Text style={styles.unit}>{profile.unit}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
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
  content: {
    padding: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: typography.fontSizes.lg,
    color: colors.textSecondary,
    marginBottom: 24,
  },
  measurementsContainer: {
    marginTop: 24,
  },
  measurementRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  measurementLabel: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  measurementInput: {
    width: 80,
    padding: 12,
    fontSize: typography.fontSizes.md,
    color: colors.text,
    textAlign: 'right',
  },
  unit: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginLeft: 8,
  },
  buttonContainer: {
    marginTop: 32,
    marginBottom: 32,
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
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
  },
  cancelButtonText: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
});
