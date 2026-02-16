import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { COLORS } from '../styles/colors';
import style from '../styles/style';

interface FormInputProps extends TextInputProps {
  label?: string;
  value: any;
  onChangeText: (text: any) => void;
  type?: 'text' | 'number' | 'phone' | 'password';
  containerStyle?: ViewStyle;
  variant?: 'filled' | 'outlined';
  labelColor?: string;
  textColor?: string;
  placeholderColor?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  onChangeText,
  type = 'text',
  containerStyle,
  placeholder,
  variant = 'filled',
  labelColor = COLORS.WHITE,
  textColor = COLORS.BLACK,
  placeholderColor = COLORS.LIGHT_GRAY,

  ...rest
}) => {
  const getKeyboardType = () => {
    if (type === 'number' || type === 'phone') return 'number-pad';
    return 'default';
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      )}

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || (label ? `Enter ${label}` : undefined)}
        placeholderTextColor={placeholderColor}
        keyboardType={getKeyboardType()}
        secureTextEntry={type === 'password'}
        style={[
          styles.input,
          { color: textColor },
          variant === 'outlined' && styles.outlinedInput,
        ]}
        {...rest}
      />
    </View>
  );
};

export default FormInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    marginBottom: 8,
    ...style.poppinsRegular,
  },

  input: {
    height: 45,
    borderRadius: 15,
    paddingHorizontal: 16,
    fontSize: 14,
    backgroundColor: COLORS.WHITE,
    ...style.poppinsMedium,
    textAlignVertical: 'center',
    lineHeight: 20,
  },

  outlinedInput: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.DARK_GRAY,
  },
});
