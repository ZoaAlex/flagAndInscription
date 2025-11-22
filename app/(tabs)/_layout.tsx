import { IconSymbol } from '@/components/ui/icon-symbol.ios';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'dark'].tint,
        headerShown: false,
        tabBarStyle :{ backgroundColor: "gray" },
      }}>
      <Tabs.Screen
        name="countrieFlag"
        options={{
          title: 'Pays et drapeaux',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="flag" color={color} />,
        }}
      />
      <Tabs.Screen
        name="formulaireInscription"
        options={{
          title: 'Inscription',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="building" color={color} />,
        }}
      />
    </Tabs>
  );
}
