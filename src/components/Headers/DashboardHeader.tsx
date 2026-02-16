import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { memo } from 'react';
import { getFontSize, heightPixel, widthPixel } from '@/global/helpers';
import { fonts } from '@/assets';
import { NotificationsIcon } from '@/assets/icons';

type SProps = Readonly<{
  onPress(): void;
}>;

const DashboardHeader = ({ onPress }: SProps) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.userstyle}>
        <TouchableOpacity
          style={styles.profilestyle}
          activeOpacity={1}
          onPress={onPress}
        >
          <Image
            source={require('@/assets/User.png')}
            style={styles.imageStyle}
          />
        </TouchableOpacity>
        <View>
          <Text style={styles.hollowText}>Hello</Text>
          <Text style={styles.name}>Kumar</Text>
        </View>
      </View>
      <View style={styles.priceViewStyle}>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.priseText}>Live Gold Price</Text>
          <Text style={styles.priseText}>280.45/gm</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.priseText}>Live Silver Price</Text>
          <Text style={styles.priseText}>280.45/gm</Text>
        </View>
      </View>
      <NotificationsIcon
        fill={'white'}
        height={heightPixel(24)}
        width={widthPixel(24)}
      />
    </View>
  );
};

export default memo(DashboardHeader);

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: widthPixel(16),
    marginTop: heightPixel(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: widthPixel(10),
  },
  profilestyle: {
    justifyContent: 'center',
    alignItems: 'center',
    height: widthPixel(46),
    width: widthPixel(46),
    borderRadius: widthPixel(23),
    borderWidth: 1,
    overflow: 'hidden',
    marginEnd: widthPixel(8),
  },
  hollowText: {
    fontFamily: fonts.regular,
    color: 'white',
    fontSize: getFontSize(12),
  },
  name: {
    fontFamily: fonts.semiBold,
    color: 'white',
    fontSize: getFontSize(12),
  },
  userstyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageStyle: {
    height: widthPixel(46),
    width: widthPixel(46),
  },
  priceViewStyle: {
    backgroundColor: 'white',
    width: widthPixel(151),
    height: heightPixel(36),
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  priseText: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: getFontSize(6),
  },
});
