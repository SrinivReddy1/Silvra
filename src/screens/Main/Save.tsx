import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import style from '../../styles/style';
import Header from '../../components/Header';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';
import ActionButton from '../../components/ActionButton';
import FormInput from '../../components/FormInput';
import { COLORS } from '../../styles/colors';
import { useIsFocused } from '@react-navigation/native';
import { ShimmerForSave } from '../../components/ShimmerLoader';

const SAVE_TABS = ['Once', 'Repeat', 'Daily'];

const Save = () => {
  const [amount, setAmount] = useState('1000');
  const [activeTab, setActiveTab] = useState('Once');
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, [isFocused]);

  return (
    <View style={[style.flex1]}>
      <Header showActionButton isNotification />
      {loading ? (
        <ShimmerForSave />
      ) : (
        <View style={[style.flex1, layout.pH20, style.justifyBetween]}>
          <View style={[layout.gap20]}>
            <View
              style={[
                style.backgroundWhite,
                layout.pV10,
                layout.pH20,
                layout.bR10,
                style.flexRow,
                style.justifyBetween,
                layout.mT15,
              ]}
            >
              <View>
                <Text
                  style={[
                    textStyle.font14_BLACK,
                    style.poppinsMedium,
                    layout.mT15,
                  ]}
                >
                  Reach Your Goal
                </Text>
                <Text
                  style={[
                    textStyle.font18_BLACK,
                    style.poppinsSemiBold,
                    layout.mT10,
                  ]}
                >
                  3X Faster by Saving Daily
                </Text>
              </View>
              <Image
                source={require('../../assets/Rocket.png')}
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
              ]}
            >
              <Text style={[textStyle.font14_BLACK, style.poppinsMedium]}>
                Enter amount you Want to save
              </Text>

              <FlatList
                data={SAVE_TABS}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item}
                contentContainerStyle={styles.tabsList}
                renderItem={({ item }) => {
                  const isActive = activeTab === item;

                  return (
                    <TouchableOpacity
                      style={[styles.tabChip, isActive && styles.activeTabChip]}
                      onPress={() => setActiveTab(item)}
                    >
                      <Text
                        style={[
                          textStyle.font12_BLACK,
                          style.poppinsMedium,
                          isActive && styles.activeTabText,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />

              <FormInput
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
                buttonContainerStyle={[style.alignSelfEnd]}
              />
            </View>
          </View>
          <ActionButton
            title="Start Investing Now"
            type="primary"
            size="large"
            buttonContainerStyle={[style.alignSelfCenter, layout.mB40]}
          />
        </View>
      )}
    </View>
  );
};

export default Save;
const styles = StyleSheet.create({
  coverImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },

  tabsList: {
    marginVertical: 15,
    gap: 10,
  },

  tabChip: {
    borderWidth: 1,
    borderColor: COLORS.PRIMARY_YELLOW,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },

  activeTabChip: {
    backgroundColor: COLORS.PRIMARY_YELLOW,
  },

  activeTabText: {
    color: COLORS.BLACK,
  },
});
