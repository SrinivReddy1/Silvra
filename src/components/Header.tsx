import { View, Image, TouchableOpacity, Text } from 'react-native';
import React from 'react';
import style from '../styles/style';
import layout from '../styles/layout';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../styles/colors';
import { useNavigation } from '@react-navigation/native';
import { textStyle } from '../styles/textStyles';

const Header = ({
  showActionButton = false,
  isBack = false,
  isSearch = false,
  isFav = false,
  isCart = false,
  isNotification = false,
}) => {
  const navigation = useNavigation();
  return (
    <View
      style={[
        style.backgroundBlack,
        layout.pH20,
        layout.pB15,
        layout.pT20,
        style.flexRow,
        style.justifyBetween,
        style.alignCenter,
      ]}
    >
      {isBack ? (
        <View style={[style.flexRow, layout.gap10]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={COLORS.WHITE} />
          </TouchableOpacity>

          <Text style={[textStyle.font16_WHITE, style.poppinsSemiBold]}>
            Rounded Earrings
          </Text>
        </View>
      ) : (
        <Image
          source={require('../assets/SILVRA.png')}
          style={[style.logoStyles]}
          resizeMode="contain"
        />
      )}
      {showActionButton && (
        <View style={[style.flexRow, layout.gap15]}>
          {isSearch && (
            <Ionicons name="search-outline" size={20} color={COLORS.WHITE} />
          )}

          {isFav && (
            <Ionicons name="heart-outline" size={20} color={COLORS.WHITE} />
          )}

          {isCart && (
            <Ionicons name="cart-outline" size={20} color={COLORS.WHITE} />
          )}
          {isNotification && (
            <Ionicons
              name="notifications-outline"
              size={20}
              color={COLORS.WHITE}
            />
          )}
        </View>
      )}
    </View>
  );
};

export default Header;
