import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../styles/colors';
import Splashscreen from '../screens/authScreens/Splashscreen';
import RegisterPhone from '../screens/authScreens/RegisterPhone';
import VerifyPhone from '../screens/authScreens/VerifyPhone';
import RegisterDetails from '../screens/authScreens/RegisterDetails';
import LoginScreen from '../screens/authScreens/LoginScreen';
import BottomTabs from '../components/BottomTabs';
import ProductDetails from '../screens/Main/ProductDetails';
import Profile from '../screens/Main/Profile';
import { RootStackParamList } from '../utils/types';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.BLACK,
  },
};

const Navigation = () => {
  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator initialRouteName="Splashscreen">
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="Splashscreen"
          component={Splashscreen}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="RegisterPhone"
          component={RegisterPhone}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="VerifyPhone"
          component={VerifyPhone}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegisterDetails"
          component={RegisterDetails}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ProductDetails"
          component={ProductDetails}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="Profile"
          component={Profile}
          options={{ headerShown: false, gestureEnabled: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
