import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Platform, View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import MessagesScreen from '../screens/MessagesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import PublishScreen from '../screens/PublishScreen';
import SearchScreen from '../screens/SearchScreen';
import { colors, shadow } from '../theme';
import { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const iconFor: Record<keyof TabParamList, { on: keyof typeof Ionicons.glyphMap; off: keyof typeof Ionicons.glyphMap }> = {
  Inicio: { on: 'home', off: 'home-outline' },
  Buscar: { on: 'search', off: 'search-outline' },
  Publicar: { on: 'add-circle', off: 'add-circle-outline' },
  Mensagens: { on: 'chatbubble', off: 'chatbubble-outline' },
  Perfil: { on: 'person', off: 'person-outline' },
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 86 : 64,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          ...shadow.soft,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, focused, size }) => {
          const name = route.name as keyof TabParamList;
          if (name === 'Publicar') {
            return (
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: colors.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: -18,
                  ...shadow.card,
                }}
              >
                <Ionicons name="add" size={28} color={colors.white} />
              </View>
            );
          }
          return (
            <Ionicons name={focused ? iconFor[name].on : iconFor[name].off} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} options={{ title: 'Início' }} />
      <Tab.Screen name="Buscar" component={SearchScreen} />
      <Tab.Screen name="Publicar" component={PublishScreen} options={{ tabBarLabel: () => null }} />
      <Tab.Screen name="Mensagens" component={MessagesScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
