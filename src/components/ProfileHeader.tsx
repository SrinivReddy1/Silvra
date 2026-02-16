import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import style from '../styles/style';
import layout from '../styles/layout';
import ActionButton from './ActionButton';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../styles/colors';
import { textStyle } from '../styles/textStyles';
import { useNavigation } from '@react-navigation/native';

const ProfileHeader = ({ showPrice = true }) => {
  const navigation = useNavigation();
  return (
    <View
      style={[
        style.flexRow,
        style.alignCenter,
        layout.mT20,
        style.justifyBetween,
        layout.pB15,
        layout.pH20,
      ]}
    >
      <TouchableOpacity
        style={[style.flexRow, layout.gap10, style.alignCenter]}
        onPress={() => navigation.navigate('Profile')}
      >
        <Image
          source={require('../assets/User.png')}
          style={style.profileStyle}
        />
        <View>
          <Text style={[textStyle.font14_WHITE, style.poppinsMedium]}>
            Hello
          </Text>
          <Text style={[textStyle.font14_WHITE, style.poppinsBold]}>User</Text>
        </View>
      </TouchableOpacity>
      {showPrice && (
        <View
          style={[
            style.backgroundWhite,
            layout.pH15,
            layout.pV10,
            layout.bR10,
            style.flexRow,
            layout.gap10,
          ]}
        >
          <View>
            <Text style={[textStyle.font10_BLACK, style.poppinsMedium]}>
              Live Gold Price
            </Text>
            <Text style={[textStyle.font10_BLACK, style.poppinsMedium]}>
              280.45/gm
            </Text>
          </View>
          <View>
            <Text style={[textStyle.font10_BLACK, style.poppinsMedium]}>
              Live Silver Price
            </Text>
            <Text style={[textStyle.font10_BLACK, style.poppinsMedium]}>
              280.45/gm
            </Text>
          </View>
        </View>
      )}
      <ActionButton
        variant="text"
        size="medium"
        suffixIcon={
          <Ionicons
            name="notifications-outline"
            size={20}
            color={COLORS.WHITE}
          />
        }
        buttonContainerStyle={style.alignSelfCenter}
      />
    </View>
  );
};

export default ProfileHeader;
