import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Dashboard, Jewellery, Pay, Save, Transactions } from '@/screens';
import { tabNames } from '@/screens/screenNames';
import {
  CurrencyIcon,
  HomeIcon,
  PayIcon,
  SaveIcon,
  TransactionsIcon,
} from '@/assets/icons';
import { COLORS } from '@/styles/colors';
import { getFontSize, heightPixel, widthPixel } from '@/global/helpers';

const Tab = createBottomTabNavigator();

type ITabIconProps = Readonly<{ focused: boolean }>;
const HomeTab = ({ focused }: ITabIconProps) => {
  return (
    <View style={styles.iconWrapper}>
      <HomeIcon fill={focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY} />
      <Text
        style={[
          styles.tabText,
          { color: focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY },
        ]}
      >
        Home
      </Text>
    </View>
  );
};

const JewelleryTab = ({ focused }: ITabIconProps) => {
  return (
    <View style={styles.iconWrapper}>
      <CurrencyIcon fill={focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY} />
      <Text
        style={[
          styles.tabText,
          { color: focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY },
        ]}
      >
        Jewellery
      </Text>
    </View>
  );
};

const SaveTab = ({ focused }: ITabIconProps) => {
  return (
    <View style={styles.saveTabStyle}>
      <SaveIcon fill={focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY} />
      <Text
        style={[
          styles.tabText,
          { color: focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY },
        ]}
      >
        Save
      </Text>
    </View>
  );
};

const TransactionsTab = ({ focused }: ITabIconProps) => {
  return (
    <View style={styles.iconWrapper}>
      <TransactionsIcon
        fill={focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY}
      />
      <Text
        style={[
          styles.tabText,
          { color: focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY },
        ]}
      >
        Transactions
      </Text>
    </View>
  );
};

const PayTab = ({ focused }: ITabIconProps) => {
  return (
    <View style={styles.iconWrapper}>
      <PayIcon fill={focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY} />
      <Text
        style={[
          styles.tabText,
          { color: focused ? COLORS.PRIMARY_YELLOW : COLORS.DARK_GRAY },
        ]}
      >
        Pay
      </Text>
    </View>
  );
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: false,
        tabBarStyle: styles.tabBarStyle,
        tabBarItemStyle: styles.tabItem,
      }}
    >
      <Tab.Screen
        component={Dashboard}
        name={tabNames.home}
        options={{ tabBarLabel: 'Home', tabBarIcon: HomeTab }}
      />
      <Tab.Screen
        component={Jewellery}
        name={tabNames.jewellery}
        options={{ tabBarLabel: 'Jewellery', tabBarIcon: JewelleryTab }}
      />
      <Tab.Screen
        component={Save}
        name={tabNames.save}
        options={{ tabBarLabel: 'Save', tabBarIcon: SaveTab }}
      />
      <Tab.Screen
        component={Transactions}
        name={tabNames.transactions}
        options={{ tabBarLabel: 'Transactions', tabBarIcon: TransactionsTab }}
      />
      <Tab.Screen
        component={Pay}
        name={tabNames.pay}
        options={{ tabBarLabel: 'Pay', tabBarIcon: PayTab }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({
  tabBarStyle: {
    height: 52,
    backgroundColor: 'white',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  iconWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    justifyContent: 'space-between',
    width: widthPixel(60),
    height: heightPixel(38),
  },
  tabText: {
    fontSize: getFontSize(10),
    flexWrap: 'nowrap',
  },
  saveTabStyle: {
    width: widthPixel(52),
    height: widthPixel(52),
    borderRadius: widthPixel(26),
    borderColor: '#D8A335',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent:'center',
    backgroundColor: 'white',
    transform: [{translateY: -getFontSize(18)}],
  },
});
