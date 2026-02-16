import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import Header from '../../components/Header';
import FormInput from '../../components/FormInput';
import OTPInput from '../../components/OTPInput';
import ActionButton from '../../components/ActionButton';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../../styles/colors';
import style from '../../styles/style';
import SectionDivider from '../../components/SectionDivider';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';

const VerifyPhone = ({ navigation }: any) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  return (
    <View style={[styles.container]}>
      <Header />

      <View style={styles.form}>
        <Text
          style={[textStyle.font20_WHITE, layout.mB20, style.poppinsMedium]}
        >
          welcome Silvra, Create Account
        </Text>

        <FormInput
          label="Mobile number"
          value={phone}
          onChangeText={setPhone}
          type="phone"
          maxLength={10}
        />

        <Text
          style={[
            textStyle.font14_WHITE,
            styles.otpLabel,
            style.poppinsRegular,
          ]}
        >
          Verify OTP
        </Text>

        <View style={styles.otpRow}>
          <OTPInput value={otp} onChange={setOtp} />
        </View>

        <View style={styles.resendRow}>
          <ActionButton title="Resend OTP" variant="text" size="small" />
        </View>

        <ActionButton
          title="Send OTP"
          size="large"
          onPress={() => {
            navigation.navigate('RegisterDetails');
          }}
        />

        <SectionDivider />

        <ActionButton
          title="Sign in if you already have an account"
          variant="text"
          size="medium"
          suffixIcon={
            <Ionicons
              name="arrow-forward"
              size={18}
              color={COLORS.PRIMARY_YELLOW}
            />
          }
          buttonContainerStyle={style.alignSelfCenter}
          onPress={() => {
            navigation?.navigate('LoginScreen');
          }}
        />
      </View>
    </View>
  );
};

export default VerifyPhone;

const styles = StyleSheet.create({
  container: {
    ...style.flex1,
    ...style.backgroundDarkGrey,
  },

  form: {
    ...layout.pH20,
    ...layout.pT20,
  },

  otpLabel: {
    ...layout.mT15,
    ...layout.mB10,
  },

  otpRow: {
    ...layout.mB5,
  },

  resendRow: {
    ...layout.mLauto,
    ...layout.mB20,
  },
});
