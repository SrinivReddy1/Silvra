import { View, Text } from 'react-native';
import React from 'react';
import { textStyle } from '../styles/textStyles';
import style from '../styles/style';
import layout from '../styles/layout';

const Footer = () => {
  return (
    <View>
      <Text
        style={[
          textStyle.font20_WHITE,
          style.textTransformUpper,
          style.poppinsMedium,
          style.textCenter,
        ]}
      >
        Truly Indain APP
      </Text>
      <Text
        style={[
          textStyle.font14_WHITE,
          style.textTransformUpper,
          style.poppinsMedium,
          style.textCenter,
        ]}
      >
        APP VERSION 1.0.9
      </Text>
      <Text
        style={[
          textStyle.font14_WHITE,
          style.textTransformUpper,
          style.poppinsMedium,
          style.textCenter,
          layout.mT20,
        ]}
      >
        Copyrights 2025 Silvra Gold Silvra LLP
      </Text>
      <Text
        style={[
          textStyle.font14_WHITE,
          style.textTransformUpper,
          style.poppinsMedium,
          style.textCenter,
        ]}
      >
        All right reserved
      </Text>
    </View>
  );
};

export default Footer;
