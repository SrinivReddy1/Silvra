import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import style from '../../styles/style';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';
import { COLORS } from '../../styles/colors';

import ProfileHeader from '../../components/ProfileHeader';
import ActionButton from '../../components/ActionButton';
import SectionDivider from '../../components/SectionDivider';
import FormInput from '../../components/FormInput';
import Footer from '../../components/Footer';
import { ShimmerForHome } from '../../components/ShimmerLoader';
import { useIsFocused } from '@react-navigation/native';

const PRODUCTS = [
  {
    id: 'gold',
    name: 'Gold Chain',
    price: '₹ 100000',
    image: require('../../assets/GoldChain.png'),
  },
  {
    id: 'silver',
    name: 'Silver Chain',
    price: '₹ 100000',
    image: require('../../assets/SilverChain.png'),
  },
];

const SAVINGS = [
  {
    id: 'silver',
    title: 'First 100 gm Silver',
    savingLabel: 'Your Silver Saving',
    amount: '₹ 0',
    weight: '0 gm of Pure Silver',
    image: require('../../assets/SilverBars.png'),
    saveTitle: 'Save in silver',
  },
  {
    id: 'gold',
    title: 'First 100 gm Gold',
    savingLabel: 'Your Gold Saving',
    amount: '₹ 0',
    weight: '0 gm of Pure Gold',
    image: require('../../assets/GoldBars.png'),
    saveTitle: 'Save in gold',
  },
];

const Home = ({ navigation }: any) => {
  const isFocused = useIsFocused();
  const [amount, setAmount] = useState('1000');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, [isFocused]);

  return (
    <View style={style.flex1}>
      <ProfileHeader />

      {loading ? (
        <ShimmerForHome />
      ) : (
        <KeyboardAwareScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={20}
          showsVerticalScrollIndicator={false}
        >
          <Image
            source={require('../../assets/HomeCard.png')}
            resizeMode="cover"
            style={styles.bannerImage}
          />

          <View style={styles.cardContainer}>
            {SAVINGS.map((item, index) => (
              <React.Fragment key={item.id}>
                <View style={styles.savingRow}>
                  <View>
                    <Text style={[textStyle.font12_BLACK, style.poppinsMedium]}>
                      {item.title}
                    </Text>

                    <Text style={[style.poppinsMedium, textStyle.font14_BLACK]}>
                      {item.savingLabel}
                    </Text>

                    <Text style={[style.poppinsMedium, textStyle.font14_BLACK]}>
                      {item.amount}
                    </Text>

                    <Text style={[style.poppinsMedium, textStyle.font14_BLACK]}>
                      {item.weight}
                    </Text>

                    <View style={styles.actionRow}>
                      <ActionButton
                        type="tertiary"
                        title="Withdraw"
                        size="extraSmall"
                      />
                      <ActionButton
                        type="tertiary"
                        title={item.saveTitle}
                        size="extraSmall"
                      />
                    </View>
                  </View>

                  <Image
                    source={item.image}
                    resizeMode="contain"
                    style={styles.savingImage}
                  />
                </View>

                {index < SAVINGS.length - 1 && <SectionDivider dashed />}
              </React.Fragment>
            ))}
          </View>
          <View
            style={[
              style.backgroundWhite,
              layout.pV10,
              layout.pH20,
              layout.bR10,
            ]}
          >
            <FormInput
              label="Small Saving in Silver  or Gold Gives You 11% returns"
              value={amount}
              onChangeText={setAmount}
              variant="outlined"
              labelColor={COLORS.BLACK}
              placeholder="amount"
              type="number"
            />
            <ActionButton
              title="Invest Now"
              type="primary"
              size="small"
              buttonContainerStyle={[style.alignSelfCenter]}
              onPress={() =>
                navigation.navigate('MainTabs', {
                  screen: 'Save',
                })
              }
            />
          </View>
          <View style={styles.productRow}>
            {PRODUCTS.map(item => (
              <View key={item.id} style={styles.productCard}>
                <Image
                  source={item.image}
                  resizeMode="contain"
                  style={styles.productImage}
                />

                <Text style={[textStyle.font14_BLACK, style.poppinsMedium]}>
                  {item.name}
                </Text>

                <Text style={[textStyle.font14_BLACK, style.poppinsSemiBold]}>
                  {item.price}
                </Text>
              </View>
            ))}
          </View>
          <View
            style={[
              style.backgroundWhite,
              layout.pV10,
              layout.pH20,
              layout.bR10,
              style.flexRow,
              style.justifyBetween,
            ]}
          >
            <View>
              <Text style={[textStyle.font14_BLACK, style.poppinsSemiBold]}>
                Why Save in Silvra
              </Text>
              <ActionButton
                title="Read More"
                type="primary"
                size="small"
                buttonContainerStyle={[layout.mT10]}
              />
            </View>
            <Image
              source={require('../../assets/flowervase.png')}
              resizeMode="contain"
              style={[styles.coverImage]}
            />
          </View>
          <View
            style={[
              style.backgroundWhite,
              layout.pV10,
              layout.pH20,
              layout.bR10,
              style.flexRowReverse,
              style.justifyBetween,
            ]}
          >
            <View>
              <Text style={[textStyle.font14_BLACK, style.poppinsSemiBold]}>
                Why Save on Digital Gold or Silver
              </Text>
              <ActionButton
                title="Read More"
                type="primary"
                size="small"
                buttonContainerStyle={[layout.mT10]}
              />
            </View>
            <Image
              source={require('../../assets/piggy.png')}
              resizeMode="contain"
              style={[styles.coverImage]}
            />
          </View>
          <View
            style={[
              style.backgroundWhite,
              layout.pV10,
              layout.pH20,
              layout.bR10,
              style.flexRow,
              style.justifyBetween,
              style.alignCenter,
            ]}
          >
            <View style={[style.width75]}>
              <Text style={[textStyle.font14_BLACK, style.poppinsSemiBold]}>
                Praveen, Hyderabad
              </Text>
              <Text style={[textStyle.font14_BLACK, style.poppinsMedium]}>
                I was always interested in Digital Silver and Gold Investments,
                but found it complicated. Silvra made it simple and Secure.
              </Text>
            </View>
            <Image
              source={require('../../assets/User.png')}
              resizeMode="contain"
              style={[styles.smallImage]}
            />
          </View>
          <Footer />
        </KeyboardAwareScrollView>
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    ...layout.pT20,
    ...layout.pH20,
    ...layout.gap20,
    ...layout.pB60,
  },

  bannerImage: {
    width: '100%',
    height: 200,
    ...layout.mT10,
  },

  cardContainer: {
    backgroundColor: COLORS.WHITE,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  savingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  savingImage: {
    width: 80,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },

  productRow: {
    flexDirection: 'row',
    gap: 15,
  },

  productCard: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
  },

  productImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 8,
  },
  coverImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginBottom: 8,
  },
  smallImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginBottom: 8,
  },
});
