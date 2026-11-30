import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import CategoryProductsScreen from '../screens/CategoryProductsScreen';

export type RootStackParamList = {
  MainTabs: undefined;
  CategoryProducts: { category: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen
        name="CategoryProducts"
        component={CategoryProductsScreen}
      />
    </Stack.Navigator>
  );
}