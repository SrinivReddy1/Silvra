import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { getFontSize, heightPixel } from '@/global/helpers';
import { fonts } from '@/assets';

const FooterView = () => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Truly Indain APP</Text>
      <Text style={styles.version}>APP VERSION 1.0</Text>
      <Text style={styles.copyRights}>
        Copyrights 2025 Silvra Gold Silvra LLP
      </Text>
      <Text style={styles.copyRights}>All right reserved</Text>
    </View>
  );
};

export default FooterView;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    rowGap: heightPixel(8),
  },
  heading: {
    fontSize: getFontSize(20),
    fontFamily: fonts.regular,
    color: 'white',
  },
  version: {
    fontSize: getFontSize(12),
    fontFamily: fonts.medium,
    color: '#CCCCCC',
    marginBottom: heightPixel(12),
  },
  copyRights: {
    fontSize: getFontSize(12),
    fontFamily: fonts.medium,
    color: 'white',
  },
});
