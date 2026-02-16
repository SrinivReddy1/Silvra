import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../../styles/colors';
import style from '../../styles/style';
import ActionButton from '../../components/ActionButton';
import FormInput from '../../components/FormInput';
import Header from '../../components/Header';
import CheckOption from '../../components/CheckOption';
import SectionDivider from '../../components/SectionDivider';
import SocialButton from '../../components/SocialButton';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';

const LoginScreen = ({ navigation }: any) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(false);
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
          Hi there, welcome Silvra
        </Text>

        <FormInput
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          type="phone"
          maxLength={10}
        />

        <FormInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          type="password"
          autoCapitalize="none"
        />
        <CheckOption
          label="Keep me signed in"
          checked={keepSignedIn}
          onToggle={() => setKeepSignedIn(prev => !prev)}
          containerStyle={[layout.mV15]}
        />

        <ActionButton
          title="Login"
          type="primary"
          size="large"
          onPress={() => {navigation?.navigate('MainTabs')}}
        />

        <SectionDivider />

        <View style={[style.flexRow, style.justifyBetween]}>
          <SocialButton source={require('../../assets/FACEBOOK.png')} />
          <SocialButton source={require('../../assets/GOOGLE.png')} />
          <SocialButton source={require('../../assets/TWITTER.png')} />
          <SocialButton source={require('../../assets/LINKEDIN.png')} />
        </View>
        <ActionButton
          title="Sign up if you don’t have an account"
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
            navigation?.navigate('RegisterPhone');
          }}
          buttonContainerStyle={[style.alignSelfCenter, layout.mT30]}
        />
      </ScrollView>
    </View>
  );
};

export default LoginScreen;
const styles = StyleSheet.create({
  infoText: {
    fontSize: 12,
    color: COLORS.LIGHT_GRAY,
    ...style.poppinsRegular,
  },

  container: {
    ...style.flex1,
    ...style.backgroundDarkGrey,
  },

  form: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 50,
  },
});
