import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import style from '../../styles/style';
import layout from '../../styles/layout';
import ProfileHeader from '../../components/ProfileHeader';
import ActionButton from '../../components/ActionButton';
import { textStyle } from '../../styles/textStyles';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../../styles/colors';
import { useIsFocused } from '@react-navigation/native';
import { ShimmerForTransactions } from '../../components/ShimmerLoader';

const TRANSACTIONS = [
  {
    id: '1',
    title: 'Instant Saving',
    subTitle: '0.05 gm gold',
    amount: '₹ 10',
  },
  {
    id: '2',
    title: 'Instant Saving',
    subTitle: '0.05 gm silver',
    amount: '₹ 10',
  },
];
const TransactionHeader = () => {
  return (
    <TouchableOpacity style={[styles.dropdownHeader, layout.mT30]}>
      <Text style={[textStyle.font14_WHITE, style.poppinsMedium]}>
        Transaction History
      </Text>
      <Ionicons name="filter-outline" size={18} color="#fff" />
    </TouchableOpacity>
  );
};
const TransactionItem = ({ item }: any) => {
  return (
    <View style={styles.transactionRow}>
      <View style={[style.flexRow, style.alignCenter]}>
        <Image
          source={require('../../assets/transaction_icon.png')}
          style={[{ width: 40, height: 40 }]}
        />
        <View style={layout.mL10}>
          <Text style={[textStyle.font14_WHITE, style.poppinsMedium]}>
            {item.title}
          </Text>
          <Text style={[textStyle.font12_WHITE, style.poppinsMedium]}>
            {item.subTitle}
          </Text>
        </View>
      </View>

      <Text style={[textStyle.font14_WHITE, style.poppinsMedium]}>
        {item.amount}
      </Text>
    </View>
  );
};

const Transactions = () => {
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
      <ProfileHeader showPrice={false} />
      {loading ? (
        <ShimmerForTransactions />
      ) : (
        <View style={[style.flex1, layout.pH20]}>
          <View
            style={[
              style.backgroundWhite,
              layout.pV20,
              layout.pH20,
              layout.bR10,
              style.flexRow,
              style.justifyBetween,
              layout.mT20,
            ]}
          >
            <View>
              <Text style={[textStyle.font16_BLACK, style.poppinsSemiBold]}>
                Start your silver and gold saving today
              </Text>
              <ActionButton
                title="Save One Time"
                type="primary"
                size="medium"
                buttonContainerStyle={[layout.mT25, style.alignSelfCenter]}
              />
            </View>
          </View>

          <TransactionHeader />

          <FlatList
            data={TRANSACTIONS}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <TransactionItem item={item} />}
            contentContainerStyle={layout.pB40}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
    </View>
  );
};

export default Transactions;
const styles = StyleSheet.create({
  dropdownHeader: {
    borderWidth: 1,
    borderColor: COLORS.WHITE,
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1F1F1F',
  },
});
