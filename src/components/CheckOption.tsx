import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../styles/colors';
import style from '../styles/style';

interface CheckOptionProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  containerStyle?: ViewStyle | ViewStyle[];
}

const CheckOption: React.FC<CheckOptionProps> = ({
  label,
  checked,
  onToggle,
  containerStyle,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      activeOpacity={0.7}
      onPress={onToggle}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && (
          <Ionicons name="checkmark" size={16} color={COLORS.BLACK} />
        )}
      </View>

      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default CheckOption;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: COLORS.PRIMARY_YELLOW,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  checkboxChecked: {
    backgroundColor: COLORS.PRIMARY_YELLOW,
  },

  label: {
    fontSize: 14,
    color: COLORS.WHITE,
    ...style.poppinsRegular,
  },
});
