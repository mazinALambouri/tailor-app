import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '../theme/colors';

import { HomeScreen } from '../screens/HomeScreen';
import { TailorListScreen } from '../screens/TailorListScreen';
import { TailorDetailScreen } from '../screens/TailorDetailScreen';
import { FabricDetailScreen } from '../screens/FabricDetailScreen';
import { ProfileListScreen } from '../screens/ProfileListScreen';
import { ProfileCreationScreen } from '../screens/ProfileCreationScreen';
import { MeasurementInputScreen } from '../screens/MeasurementInputScreen';
import { BookingScreen } from '../screens/BookingScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { BagScreen } from '../screens/BagScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="TailorDetail" component={TailorDetailScreen} />
    <Stack.Screen name="FabricDetail" component={FabricDetailScreen} />
    <Stack.Screen name="BookAppointment" component={BookingScreen} />
  </Stack.Navigator>
);

const ServiceStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProfileList" component={ProfileListScreen} />
    <Stack.Screen name="ProfileCreation" component={ProfileCreationScreen} />
    <Stack.Screen name="MeasurementInput" component={MeasurementInputScreen} />
    <Stack.Screen name="TailorList" component={TailorListScreen} />
    <Stack.Screen name="TailorDetail" component={TailorDetailScreen} />
    <Stack.Screen name="FabricDetail" component={FabricDetailScreen} />
    <Stack.Screen name="BookAppointment" component={BookingScreen} />
  </Stack.Navigator>
);

const BookingStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="TailorList" component={TailorListScreen} />
    <Stack.Screen name="TailorDetail" component={TailorDetailScreen} />
    <Stack.Screen name="FabricDetail" component={FabricDetailScreen} />
    <Stack.Screen name="BookAppointment" component={BookingScreen} />
  </Stack.Navigator>
);

const FavoritesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="FavoritesList" component={FavoritesScreen} />
    <Stack.Screen name="FabricDetail" component={FabricDetailScreen} />
  </Stack.Navigator>
);

const TabIcon = ({ icon }: { icon: string }) => (
  <Text style={styles.tabIcon}>{icon}</Text>
);

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textSecondary,
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeStack}
      options={{
        tabBarIcon: () => <TabIcon icon="🏠" />,
      }}
    />
    <Tab.Screen
      name="Service"
      component={ServiceStack}
      options={{
        tabBarIcon: () => <TabIcon icon="📏" />,
      }}
    />
    <Tab.Screen
      name="Tailors"
      component={BookingStack}
      options={{
        tabBarIcon: () => <TabIcon icon="📅" />,
      }}
    />
    <Tab.Screen
      name="Like"
      component={FavoritesStack}
      options={{
        tabBarIcon: () => <TabIcon icon="❤️" />,
      }}
    />
    <Tab.Screen
      name="Bag"
      component={BagScreen}
      options={{
        tabBarIcon: () => <TabIcon icon="🛍️" />,
      }}
    />
  </Tab.Navigator>
);

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.cardBackground,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabIcon: {
    fontSize: 24,
  },
});

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};
