import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import DashboardHeader from '@/components/Headers/DashboardHeader';
import WhySilvra from './WhySilvra';
import { ScrollView } from 'react-native';
import { heightPixel, widthPixel } from '@/global/helpers';
import WhySaveOn from './WhySaveOn';
import FooterView from './FooterView';
import { useNavigation } from '@react-navigation/native';
import screenNames from '../screenNames';

const Dashboard = () => {

  const navigation = useNavigation()

  const headerOnPress = () => {
     navigation.navigate(screenNames.profile)
  }

  return (
    <View style={styles.wrapper}>
      <DashboardHeader onPress={headerOnPress}/>
      <ScrollView
        contentContainerStyle={styles.contentstyle}
        style={styles.scrollviewStyle}
        showsVerticalScrollIndicator={false}
      >
        <WhySilvra onPress={() => {}} />
        <WhySaveOn onPress={() => {}} />
        <FooterView />
      </ScrollView>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  scrollviewStyle: {
    padding: widthPixel(21),
  },
  contentstyle: { gap: heightPixel(16) },
});
