import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { COLORS } from '../styles/colors';
import style from '../styles/style';

const SectionDivider = ({ dashed = false }) => {
  if (dashed) {
    return <View style={styles.dashedDivider} />;
  }

  return (
    <View style={styles.dividerRow}>
      <View style={styles.divider} />
      <Text style={styles.orText}>OR</Text>
      <View style={styles.divider} />
    </View>
  );
};

export default SectionDivider;

const styles = StyleSheet.create({
  dashedDivider: {
    width: '100%',         
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.DARK_GRAY,
    marginVertical: 10,
  },

  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.LIGHT_GRAY,
    opacity: 0.4,
  },

  orText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: COLORS.WHITE,
    ...style.poppinsRegular,
  },
});
