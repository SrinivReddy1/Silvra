import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../../styles/colors';
import style from '../../styles/style';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../utils/variables';
import Ionicons from '@react-native-vector-icons/ionicons';
import ActionButton from '../../components/ActionButton';
import FormInput from '../../components/FormInput';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';

const RegisterPhone = ({ navigation }: any) => {
  const [phone, setPhone] = useState('');
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.WHITE} />
        </TouchableOpacity>

        <Text style={[textStyle.font16_WHITE,style.poppinsMedium]}>Take the first step</Text>
      </View>

      <View style={[layout.mT30]}>
        <FormInput
          label="Mobile number"
          value={phone}
          onChangeText={setPhone}
          type="phone"
          maxLength={10}
        />

        <Text style={[textStyle.font12_WHITE,style.poppinsMedium]}>Have a referral code?</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/KEY_PHONE.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <ActionButton
        title="Get OTP"
        size="large"
        onPress={() => {
          navigation?.navigate('VerifyPhone');
        }}
      />
    </View>
  );
};

export default RegisterPhone;
const styles = StyleSheet.create({
  container: {
    ...style.flex1,
    ...style.backgroundBlack,
    ...layout.pH20,
    ...layout.pB40,
    ...style.justifyBetween,
  },

  header: {
    ...style.flexRow,
    ...style.alignCenter,
    marginTop: SCREEN_HEIGHT * 0.06,
    ...layout.gap20,
  },

  imageContainer: {
    ...style.flex1,
    ...style.alignCenter,
    ...style.justifyCenter,
  },

  image: {
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_HEIGHT * 0.35,
  },
});
