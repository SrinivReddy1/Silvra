import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Image,
  Text,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { COLORS } from '../styles/colors';

import Home from '../screens/Main/Home';
import Jewellery from '../screens/Main/Jewellery';
import Save from '../screens/Main/Save';
import Transactions from '../screens/Main/Transactions';
import Pay from '../screens/Main/Pay';

const Tab = createBottomTabNavigator();


const CenterTabButton = ({ children, onPress }: any) => (
  <TouchableOpacity
    activeOpacity={0.9}
    onPress={onPress}
    style={styles.centerButtonWrapper}
  >
    <View style={styles.centerButton}>{children}</View>
  </TouchableOpacity>
);


const TAB_CONFIG = [
  {
    name: 'Home',
    component: Home,
    image: {
      active: require('../assets/Home.png'),
      inactive: require('../assets/Home.png'),
    },
  },
  {
    name: 'Jewellery',
    component: Jewellery,
    image: {
      active: require('../assets/Jewellery.png'),
      inactive: require('../assets/Jewellery.png'),
    },
  },
  {
    name: 'Save',
    component: Save,
    isCenter: true,
    image: require('../assets/Save.png'),
  },
  {
    name: 'Transactions',
    component: Transactions,
    image: {
      active: require('../assets/Transactions.png'),
      inactive: require('../assets/Transactions.png'),
    },
  },
  {
    name: 'Pay',
    component: Pay,
    image: {
      active: require('../assets/Payments.png'),
      inactive: require('../assets/Payments.png'),
    },
  },
];


const renderTabLabel =
  (tab: any) =>
  ({ focused }: { focused: boolean }) => {
    const color = tab.isCenter
      ? focused
        ? COLORS.WHITE
        : COLORS.DARK_GRAY
      : focused
      ? COLORS.PRIMARY_YELLOW
      : COLORS.DARK_GRAY;

    return (
      <Text style={[styles.label, { color }]}>
        {tab.name}
      </Text>
    );
  };

const renderTabIcon =
  (tab: any) =>
  ({ focused }: { focused: boolean }) => {
    if (tab.isCenter) {
      return (
        <Image
          source={tab.image}
          style={[
            styles.centerIcon,
            { tintColor: focused ? COLORS.WHITE : COLORS.DARK_GRAY },
          ]}
          resizeMode="contain"
        />
      );
    }

    return (
      <Image
        source={focused ? tab.image.active : tab.image.inactive}
        style={[
          styles.tabIcon,
          {
            tintColor: focused
              ? COLORS.PRIMARY_YELLOW
              : COLORS.DARK_GRAY,
          },
        ]}
        resizeMode="contain"
      />
    );
  };


const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: COLORS.PRIMARY_YELLOW,
        tabBarInactiveTintColor: COLORS.DARK_GRAY,
        tabBarLabelStyle: styles.label,
        tabBarStyle: styles.tabBar,
      }}
    >
      {TAB_CONFIG.map(tab => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarLabel: renderTabLabel(tab),
            tabBarIcon: renderTabIcon(tab),

            ...(tab.isCenter && {
              tabBarButton: CenterTabButton,
            }),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

export default BottomTabs;

/* ---------------------------------- */
/* Styles */
/* ---------------------------------- */

const styles = StyleSheet.create({
  tabIcon: {
    width: 22,
    height: 22,
  },

  centerIcon: {
    width: 28,
    height: 28,
  },

  tabBar: {
    height: Platform.OS === 'ios' ? 78 : 70,
    paddingBottom: Platform.OS === 'ios' ? 18 : 10,
    paddingTop: 8,
    elevation: 12,
    backgroundColor: COLORS.WHITE,
  },

  label: {
    fontSize: 11,
    marginTop: 2,
  },

  centerButtonWrapper: {
    top: -28,
    justifyContent: 'center',
    alignItems: 'center',
  },

  centerButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.PRIMARY_YELLOW,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.WHITE,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
});
