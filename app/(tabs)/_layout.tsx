import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Ejercicios',
          tabBarIcon: () => <Text>Checkmark</Text>,
        }}
      />
    </Tabs>
  );
}