import React from 'react';
import {
  TouchableOpacity,
  Image,
  StyleSheet,
  ImageSourcePropType,
} from 'react-native';
import { COLORS } from '../styles/colors';

interface SocialButtonProps {
  source: ImageSourcePropType;
  onPress?: () => void;
}

const SocialButton: React.FC<SocialButtonProps> = ({ source, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.socialButton}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Image
        source={source}
        resizeMode="contain"
        style={styles.socialButtonIcon}
      />
    </TouchableOpacity>
  );
};

export default SocialButton;

const styles = StyleSheet.create({
  socialButton: {
    width: 70,
    height: 50,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  socialButtonIcon: {
    width: 25,
    height: 25,
  },
});
