import { StyleSheet } from 'react-native';
import { COLORS } from './colors';

export default StyleSheet.create({
  //  TYPOGRAPHY – FONT FAMILIES
  poppinsThin: {
    fontFamily: 'Poppins-Thin',
  },
  poppinsExtraLight: {
    fontFamily: 'Poppins-ExtraLight',
  },
  poppinsLight: {
    fontFamily: 'Poppins-Light',
  },
  poppinsRegular: {
    fontFamily: 'Poppins-Regular',
  },
  poppinsMedium: {
    fontFamily: 'Poppins-Medium',
  },
  poppinsSemiBold: {
    fontFamily: 'Poppins-SemiBold',
  },
  poppinsBold: {
    fontFamily: 'Poppins-Bold',
  },
  poppinsExtraBold: {
    fontFamily: 'Poppins-ExtraBold',
  },
  poppinsBlack: {
    fontFamily: 'Poppins-Black',
  },
  //  LAYOUT / FLEX
  flex1: {
    flex: 1,
  },
  flexRow: {
    flexDirection: 'row',
  },
  flexRowReverse: {
    flexDirection: 'row-reverse',
  },

  alignCenter: {
    alignItems: 'center',
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  alignSelfCenter: {
    alignSelf: 'center',
  },
  alignSelfEnd: { alignSelf: 'flex-end' },

  textCenter: {
    textAlign: 'center',
  },

  textTransformUpper: {
    textTransform: 'uppercase',
  },

  //  COLORS / BACKGROUNDS
  backgroundBlack: {
    backgroundColor: COLORS.BLACK,
  },
  backgroundDarkGrey: {
    backgroundColor: COLORS.DARK_GRAY,
  },
  backgroundWhite: {
    backgroundColor: COLORS.WHITE,
  },

  colorWhite: {
    color: COLORS.WHITE,
  },

  //  Others
  logoStyles: {
    height: 30,
    width: 100,
  },
  profileStyle: {
    width: 40,
    height: 40,
    borderRadius: 25,
  },
  width75: { width: '75%' },
});
