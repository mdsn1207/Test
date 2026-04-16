import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import PrayerTimesScreen from '../screens/PrayerTimesScreen';
import EventsScreen from '../screens/EventsScreen';
import DonateScreen from '../screens/DonateScreen';
import ContactScreen from '../screens/ContactScreen';
import WebViewScreen from '../screens/WebViewScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Home: focused ? 'home' : 'home-outline',
            'Prayer Times': focused ? 'time' : 'time-outline',
            Events: focused ? 'calendar' : 'calendar-outline',
            Donate: focused ? 'heart' : 'heart-outline',
            More: focused ? 'menu' : 'menu-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: {
          borderTopColor: Colors.border,
          paddingBottom: 4,
          height: 60,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Prayer Times" component={PrayerTimesScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Donate" component={DonateScreen} />
      <Tab.Screen name="More" component={ContactScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen
          name="WebView"
          component={WebViewScreen}
          options={{ headerShown: true, headerTintColor: Colors.white, headerStyle: { backgroundColor: Colors.primary } }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
