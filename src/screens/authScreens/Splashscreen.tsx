import { View, Text, Image, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import ActionButton from '../../components/ActionButton';
import style from '../../styles/style';
import { SCREEN_HEIGHT } from '../../utils/variables';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';

const Splashscreen = ({ navigation }: any) => {
  const [step, setStep] = useState(1);

  const nextHandler = () => {
    console.log('step', step);

    if (step < 2) {
      setStep(step + 1);
    } else {
      navigation.navigate('RegisterPhone');
    }
  };

  const images: any = {
    1: require('../../assets/TRADING.png'),
    2: require('../../assets/INVESTING.png'),
  };

  const headerLabel =
    step === 1 ? 'Save Daily, Grow Wealth' : 'Invest In Silver';

  const bodyLabel =
    step === 1
      ? 'Lorem ipsum dolor sit amet consectetur. Viverra neque arcu pellentesque quam euismod sociis sodales in nisl.'
      : 'Lorem ipsum dolor sit amet consectetur. Suspendisse pretium urna orci dolor quisque odio.';

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{headerLabel}</Text>

        <Image
          source={images[step]}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.desc}>{bodyLabel}</Text>
      </View>

      <ActionButton
        title={'Next'}
        size="large"
        type="secondary"
        onPress={nextHandler}
      />
    </View>
  );
};

export default Splashscreen;

const styles = StyleSheet.create({
  container: {
    ...style.flex1,
    ...style.backgroundBlack,
    ...layout.pH20,
    ...layout.pB40,
    ...style.justifyBetween,
  },

  content: {
    ...style.alignCenter,
    marginTop: SCREEN_HEIGHT * 0.1,
  },

  title: {
    ...textStyle.font26_WHITE,
    ...style.textCenter,
    ...layout.mB20,
    ...style.poppinsMedium,
  },

  image: {
    width: '85%',
    height: SCREEN_HEIGHT * 0.35,
    ...layout.mB20,
  },

  desc: {
    ...textStyle.font14_WHITE,
    ...style.textCenter,
    ...style.poppinsRegular,
    width: '80%',
  },
});
