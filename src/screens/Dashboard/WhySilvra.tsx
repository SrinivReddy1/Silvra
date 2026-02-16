import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { memo } from 'react';
import { getFontSize, heightPixel, widthPixel } from '@/global/helpers';
import { fonts } from '@/assets';
import { WhySaveImage } from '@/assets/icons';

type SProps = Readonly<{
  onPress(): void;
}>;

const WhySilvra = ({ onPress }: SProps) => {
  return (
    <View style={styles.wrapper}>
      <View style={{ justifyContent: 'space-between' }}>
        <Text style={styles.label}>Why Save in Silvra</Text>
        <TouchableOpacity
          activeOpacity={1}
          style={styles.button}
          onPress={onPress}
        >
          <Text style={styles.readMore}>Read More...</Text>
        </TouchableOpacity>
      </View>
      <WhySaveImage />
    </View>
  );
};

export default memo(WhySilvra);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: widthPixel(8),
    paddingHorizontal: widthPixel(10),
    paddingVertical: heightPixel(12),
    justifyContent: 'space-between',
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: getFontSize(16),
    color: '#121D28',
  },
  readMore: {
    fontFamily: fonts.light,
    fontSize: getFontSize(10),
    color: 'black',
  },
  button: {
    borderColor: '#FFBF00',
    borderWidth: 1,
    borderRadius: widthPixel(4),
    height: heightPixel(24),
    width: widthPixel(74),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
