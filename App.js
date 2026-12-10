import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { SavedProvider, useSaved } from './src/context/SavedContext';
import ListScreen from './src/screens/ListScreen';
import SavedScreen from './src/screens/SavedScreen';
import DetailScreen from './src/screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  const { savedCoins } = useSaved();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === 'Liste' ? 'list' : 'bookmark';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0f172a',
        tabBarInactiveTintColor: '#64748b',
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ title: 'Kripto Listesi' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          title: 'Kaydedilenler',
          tabBarBadge: savedCoins.length > 0 ? savedCoins.length : undefined,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SavedProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="AnaSayfa"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Detay"
            component={DetailScreen}
            options={{ title: 'Coin Detayı' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SavedProvider>
  );
}
