import React from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import { COLORS } from '../styles/colors';
import style from '../styles/style';
import { SCREEN_WIDTH } from '../utils/variables';
import layout from '../styles/layout';

const LARGE_STYLE = {
  height: SCREEN_WIDTH * 0.13,
  width: SCREEN_WIDTH * 0.9,
};

const MEDIUM_STYLE = {
  height: SCREEN_WIDTH * 0.1,
  width: SCREEN_WIDTH * 0.45,
};

const SMALL_STYLE = {
  height: SCREEN_WIDTH * 0.085,
  width: SCREEN_WIDTH * 0.22,
};
const EXTRASMALL_STYLE = {
  height: SCREEN_WIDTH * 0.065,
  width: SCREEN_WIDTH * 0.15,
  maxWidth: SCREEN_WIDTH * 0.22,
};

interface ButtonProps {
  title?: string;
  type?: 'primary' | 'secondary' | 'tertiary';
  variant?: 'filled' | 'text';
  size?: 'large' | 'medium' | 'small' | 'extraSmall';
  disabled?: boolean;
  isLoading?: boolean;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  buttonContainerStyle?: ViewStyle | ViewStyle[];
  buttonTextStyle?: TextStyle | TextStyle[];
  onPress?: () => void;
}

const ActionButton: React.FC<ButtonProps> = ({
  title,
  type = 'secondary',
  variant = 'filled',
  size = 'medium',
  disabled = false,
  isLoading = false,
  prefixIcon,
  suffixIcon,
  buttonContainerStyle,
  buttonTextStyle,
  onPress,
}) => {
  const isPrimary = type === 'primary';
  const isTertiary = type === 'tertiary';
  const isTextButton = variant === 'text';
  const isButtonDisabled = disabled || isLoading;

  const spinnerColor = COLORS.BLACK;
  const containerSizeStyles = isTextButton ? undefined : styles[size];
  const containerColorStyles = isTextButton
    ? styles.textButton
    : isButtonDisabled
    ? styles.disabledButton
    : isPrimary
    ? styles.primaryButton
    : isTertiary
    ? styles.tertiaryButton
    : styles.secondaryButton;

  const textSizeStyle = styles[`${size}Text`];
  const textColorStyle = isTextButton
    ? styles.textButtonText
    : isButtonDisabled
    ? styles.disabledText
    : isPrimary
    ? styles.primaryText
    : styles.secondaryText;
  console.log('textSizeStyle', textSizeStyle);

  return (
    <TouchableOpacity
      style={[
        styles.button,
        containerSizeStyles,
        containerColorStyles,
        buttonContainerStyle,
      ]}
      disabled={isButtonDisabled}
      activeOpacity={0.7}
      onPress={onPress}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        <View style={[style.flexRow, layout.gap10]}>
          {prefixIcon && <View>{prefixIcon}</View>}

          <Text
            style={[
              styles.buttonText,
              textSizeStyle,
              textColorStyle,
              buttonTextStyle,
            ]}
          >
            {title}
          </Text>

          {suffixIcon && <View>{suffixIcon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default ActionButton;

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  large: {
    height: LARGE_STYLE.height,
    width: LARGE_STYLE.width,
    borderRadius: 15,
    alignSelf: 'center',
  },
  largeText: {
    fontSize: 18,
  },

  medium: {
    height: MEDIUM_STYLE.height,
    width: MEDIUM_STYLE.width,
    borderRadius: 12,
  },
  mediumText: {
    fontSize: 16,
  },

  small: {
    height: SMALL_STYLE.height,
    width: SMALL_STYLE.width,
    borderRadius: 10,
  },
  smallText: {
    fontSize: 12,
  },
  extraSmall: {
    height: EXTRASMALL_STYLE.height,
    minWidth: EXTRASMALL_STYLE.width,
    width: EXTRASMALL_STYLE.maxWidth,
    borderRadius: 10,
  },
  extraSmallText: {
    fontSize: 10,
  },
  primaryButton: {
    backgroundColor: COLORS.PRIMARY_YELLOW,
  },

  secondaryButton: {
    backgroundColor: COLORS.WHITE,
  },
  tertiaryButton: {
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  disabledButton: {
    backgroundColor: COLORS.LIGHT_GRAY,
  },

  textButton: {
    backgroundColor: 'transparent',
    paddingVertical: 4,
    paddingHorizontal: 0,
    alignSelf: 'flex-start',
  },

  textButtonText: {
    color: COLORS.PRIMARY_YELLOW,
    ...style.poppinsMedium,
  },

  buttonText: {
    ...style.poppinsMedium,
  },

  primaryText: {
    color: COLORS.BLACK,
  },

  secondaryText: {
    color: COLORS.BLACK,
  },

  disabledText: {
    color: COLORS.WHITE,
  },
});
