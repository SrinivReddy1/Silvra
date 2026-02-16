import React, { useRef } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TextInputKeyPressEvent,
} from 'react-native';
import { COLORS } from '../styles/colors';
import style from '../styles/style';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (otp: string) => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ length = 6, value, onChange }) => {
  const inputs = useRef<TextInput[]>([]);

  const handleChange = (text: string, index: number) => {
    const otp = value.split('');
    otp[index] = text;
    onChange(otp.join(''));

    if (text && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: TextInputKeyPressEvent, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {Array.from({ length }).map((_, index) => (
        <TextInput
          key={index}
          ref={ref => {
            inputs.current[index] = ref!;
          }}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          value={value[index] || ''}
          onChangeText={text => handleChange(text, index)}
          onKeyPress={e => handleKeyPress(e, index)}
          textAlign="center"
        />
      ))}
    </View>
  );
};

export default OTPInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  input: {
    width: 48,
    height: 56,
    borderRadius: 12,
    backgroundColor: COLORS.WHITE,
    fontSize: 18,
    ...style.poppinsMedium,
    color: COLORS.BLACK,
  },
});
