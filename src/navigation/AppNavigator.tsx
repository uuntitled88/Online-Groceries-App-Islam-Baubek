import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import AboutScreen from '../screens/AboutScreen';
import CategoryProductsScreen from '../screens/CategoryProductsScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import DeliveryAddressScreen from '../screens/DeliveryAddressScreen';
import FiltersScreen from '../screens/FiltersScreen';
import HelpScreen from '../screens/HelpScreen';
import MyDetailsScreen from '../screens/MyDetailsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import OrderAcceptedScreen from '../screens/OrderAcceptedScreen';
import OrdersScreen from '../screens/OrdersScreen';
import PaymentMethodScreen from '../screens/PaymentMethodScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import PromoCodeScreen from '../screens/PromoCodeScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';

export type RootStackParamList = {
  MainTabs: undefined;
  About: undefined;
  CategoryProducts: { category: string } | undefined;
  Checkout: undefined;
  DeliveryAddress: undefined;
  Filters: undefined;
  Help: undefined;
  MyDetails: undefined;
  Notifications: undefined;
  OrderAccepted: undefined;
  Orders: undefined;
  PaymentMethod: undefined;
  ProductDetails: { productId: string } | undefined;
  PromoCode: undefined;
  SignIn: undefined;
  SignUp: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="CategoryProducts" component={CategoryProductsScreen} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="Filters" component={FiltersScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderAccepted" component={OrderAcceptedScreen} />
      <Stack.Screen name="Orders" component={OrdersScreen} />
      <Stack.Screen name="MyDetails" component={MyDetailsScreen} />
      <Stack.Screen name="DeliveryAddress" component={DeliveryAddressScreen} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
      <Stack.Screen name="PromoCode" component={PromoCodeScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Help" component={HelpScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
    </Stack.Navigator>
  );
}