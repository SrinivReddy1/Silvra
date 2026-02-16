import { Dimensions, PixelRatio, Platform } from "react-native";

export const device = {
  designHeight: 932,
  designWidth: 430,
  isAndroid: Platform.OS === 'android',
  isIos: Platform.OS === 'ios',
  ...Dimensions.get('window'),
};

export const widthBaseScale = device.width / device.designWidth;
export const heightBaseScale = device.height / device.designHeight;

//for width  pixel
export const widthPixel = (size: number) => {
  return Math.round(PixelRatio.roundToNearestPixel(size * widthBaseScale));
};

//for height  pixel
export const heightPixel = (size: number) => {
  return Math.round(PixelRatio.roundToNearestPixel(size * heightBaseScale));
};

export const getFontSize = (size: number) => {
  return size * heightBaseScale;
};