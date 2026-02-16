import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React, { useState } from 'react';
import style from '../../styles/style';
import { COLORS } from '../../styles/colors';
import FormInput from '../../components/FormInput';
import ActionButton from '../../components/ActionButton';
import Ionicons from '@react-native-vector-icons/ionicons';
import Header from '../../components/Header';
import SectionDivider from '../../components/SectionDivider';
import SocialButton from '../../components/SocialButton';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';

const RegisterDetails = ({ navigation }: any) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        style={style.flex1}
        contentContainerStyle={styles.form}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[textStyle.font20_WHITE, layout.mB20,style.poppinsMedium]}>
          welcome Silvra, Create Account
        </Text>

        <FormInput
          label="First Name"
          value={firstName}
          onChangeText={setFirstName}
        />

        <FormInput
          label="Last Name"
          value={lastName}
          onChangeText={setLastName}
        />

        <FormInput
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          type="phone"
          maxLength={10}
        />

        <FormInput
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <FormInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          type="password"
          autoCapitalize="none"
        />

        <FormInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          type="password"
          autoCapitalize="none"
        />
        <View
          style={[style.flexRow, style.alignCenter, layout.gap10, layout.mV10]}
        >
          <Ionicons
            name="information-circle"
            size={20}
            color={COLORS.PRIMARY_YELLOW}
          />
          <Text style={styles.infoText}>
            You will receive confirmation mail to your email
          </Text>
        </View>

        <ActionButton
          title="Next"
          type="primary"
          size="large"
          onPress={() => {
            navigation?.navigate('MainTabs');
          }}
        />

        <SectionDivider />

        <View style={[style.flexRow, style.justifyBetween]}>
          <SocialButton source={require('../../assets/FACEBOOK.png')} />
          <SocialButton source={require('../../assets/GOOGLE.png')} />
          <SocialButton source={require('../../assets/TWITTER.png')} />
          <SocialButton source={require('../../assets/LINKEDIN.png')} />
        </View>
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
          onPress={() => {
            navigation?.navigate('LoginScreen');
          }}
          buttonContainerStyle={[style.alignSelfCenter, layout.mT30]}
        />
      </ScrollView>
    </View>
  );
};

export default RegisterDetails;

const styles = StyleSheet.create({
  infoText: {
    ...textStyle.font12_LIGHT_GRAY,
     ...style.poppinsMedium
  },

  container: {
    ...style.flex1,
    ...style.backgroundDarkGrey,
  },

  form: {
    ...layout.pH20,
    ...layout.pT20,
    ...layout.pB40,
  },
});
