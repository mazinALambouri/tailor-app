import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { Tailor, Profile, Booking } from '../types';
import { storage } from '../utils/storage';
import { generateId } from '../utils/helpers';

export const BookingScreen = ({ navigation, route }: any) => {
  const tailor = route.params?.tailor as Tailor;
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [notes, setNotes] = useState('');

  const timeSlots = [
    '9:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    const data = await storage.getProfiles();
    setProfiles(data);
    if (data.length > 0) {
      setSelectedProfile(data[0].id);
    }
  };

  const handleBooking = async () => {
    if (!selectedProfile) {
      Alert.alert('Error', 'Please select a profile');
      return;
    }

    const booking: Booking = {
      id: generateId(),
      tailorId: tailor.id,
      profileId: selectedProfile,
      date: selectedDate,
      time: selectedTime,
      status: 'pending',
      notes,
    };

    await storage.saveBooking(booking);
    Alert.alert('Success', 'Booking created successfully', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Book Appointment</Text>
        <Text style={styles.subtitle}>{tailor.name}</Text>

        <Text style={styles.label}>Select Profile</Text>
        {profiles.length === 0 ? (
          <TouchableOpacity
            style={styles.createProfileButton}
            onPress={() => navigation.navigate('Service')}
          >
            <Text style={styles.createProfileText}>Create a profile first</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.profilesContainer}>
            {profiles.map(profile => (
              <TouchableOpacity
                key={profile.id}
                style={[
                  styles.profileButton,
                  selectedProfile === profile.id && styles.profileButtonActive,
                ]}
                onPress={() => setSelectedProfile(profile.id)}
              >
                <Text
                  style={[
                    styles.profileButtonText,
                    selectedProfile === profile.id && styles.profileButtonTextActive,
                  ]}
                >
                  {profile.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.label}>Select Time</Text>
        <View style={styles.timeSlotsContainer}>
          {timeSlots.map(time => (
            <TouchableOpacity
              key={time}
              style={[
                styles.timeSlot,
                selectedTime === time && styles.timeSlotActive,
              ]}
              onPress={() => setSelectedTime(time)}
            >
              <Text
                style={[
                  styles.timeSlotText,
                  selectedTime === time && styles.timeSlotTextActive,
                ]}
              >
                {time}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Notes (Optional)</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="Add any special requests or notes..."
          placeholderTextColor={colors.textSecondary}
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />

        <TouchableOpacity
          style={[styles.bookButton, profiles.length === 0 && styles.bookButtonDisabled]}
          onPress={handleBooking}
          disabled={profiles.length === 0}
        >
          <Text style={styles.bookButtonText}>Confirm Booking</Text>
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
  label: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
    marginBottom: 12,
  },
  createProfileButton: {
    backgroundColor: colors.cardBackground,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  createProfileText: {
    fontSize: typography.fontSizes.md,
    color: colors.primary,
  },
  profilesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  profileButton: {
    backgroundColor: colors.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.cardBackground,
  },
  profileButtonActive: {
    borderColor: colors.primary,
  },
  profileButtonText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
  },
  profileButtonTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  timeSlotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlot: {
    backgroundColor: colors.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  timeSlotActive: {
    backgroundColor: colors.primary,
  },
  timeSlotText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
  },
  timeSlotTextActive: {
    color: colors.black,
    fontWeight: '600',
  },
  notesInput: {
    backgroundColor: colors.cardBackground,
    padding: 12,
    borderRadius: 8,
    fontSize: typography.fontSizes.md,
    color: colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  bookButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 32,
  },
  bookButtonDisabled: {
    backgroundColor: colors.cardBackground,
  },
  bookButtonText: {
    fontSize: typography.fontSizes.md,
    fontWeight: '600',
    color: colors.black,
  },
});
