import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../../styles/colors';
import style from '../../styles/style';
import { textStyle } from '../../styles/textStyles';
import layout from '../../styles/layout';
import Header from '../../components/Header';
import ActionButton from '../../components/ActionButton';

const ProductDetails = () => {




  const [qty, setQty] = useState(1);

  return (
    <View style={[style.flex1, layout.pT10]}>
      <Header showActionButton isBack isFav isCart isSearch/>
      <View style={[layout.pH5, style.backgroundBlack, style.flex1]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/ProductDetails.png')}
              style={styles.productImage}
            />

            <View style={styles.badgeLeft}>
              <Text style={styles.badgeText}>10.6 gms</Text>
            </View>

            <View style={styles.badgeRight}>
              <Text style={styles.badgeText}>Silvra Verified</Text>
            </View>
          </View>

          <ActionButton
            title={` 946 KDM Earrings`}
            type="primary"
            size="large"
          />

          <View style={styles.titleRow}>
            <View>
              <Text style={[textStyle.font16_WHITE, style.poppinsMedium]}>
                Rounded Earrings
              </Text>
              <Text style={[textStyle.font14_WHITE, style.poppinsMedium]}>
                ₹ 1,00,000
              </Text>
              <Text style={[textStyle.font12_WHITE, style.poppinsMedium]}>
                <Ionicons name="star" size={10} color={COLORS.WHITE} /> 5.0 (98
                reviews)
              </Text>
            </View>

            <View style={[style.flexRow, layout.gap15]}>
              <TouchableOpacity onPress={() => qty > 1 && setQty(qty - 1)}>
                <Ionicons
                  name="remove-circle-outline"
                  size={24}
                  color={COLORS.WHITE}
                />
              </TouchableOpacity>

              <Text style={[textStyle.font16_WHITE, style.poppinsMedium]}>
                {qty}
              </Text>

              <TouchableOpacity onPress={() => setQty(qty + 1)}>
                <Ionicons
                  name="add-circle-outline"
                  size={24}
                  color={COLORS.WHITE}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[textStyle.font16_WHITE, style.poppinsMedium]}>
              Descriptions
            </Text>
            <Text style={[textStyle.font14_WHITE, style.poppinsMedium]}>
              Embrace effortless sophistication with the Aurora Necklace, a
              masterpiece of delicate design. This necklace captures the essence
              of modern minimalism while delivering a radiant sparkle that Is
              sure to turn heads. Crafted from a collection of fine, intertwined
              chains, the Aurora creates the illusion of multiple perfectly
              layered necklaces. The magic lies in the diamond-cut or sparkle
              texture of each individual strand, which allows it to catch the
              light from every angle, creating a fluid, "liquid silver" shimmer
              that moves with you. This necklace is the ultimate versatile
              accessory. Its understated elegance makes it the perfect finishing
              touch for your professional attire, while its captivating sparkle
              will elevate your
            </Text>
          </View>
        </ScrollView>

        <View style={styles.bottomBar}>
          <View style={[style.flexRow, style.alignCenter, layout.gap10]}>
            <Image
              source={require('../../assets/ProductDetails.png')}
              style={styles.productImageBottom}
            />
            <Text style={[textStyle.font14_WHITE, style.poppinsMedium]}>
              {qty} Item | ₹ 1,00,000
            </Text>
          </View>
          <ActionButton title="Go to Cart" type="primary" size="small" />
        </View>
      </View>
    </View>
  );
};

export default ProductDetails;
const styles = StyleSheet.create({
  imageContainer: {
    ...layout.mH15,
    ...layout.mB20,
    ...layout.bR15,
    overflow: 'hidden',
  },

  productImage: {
    width: '100%',
    height: 260,
  },
  productImageBottom: {
    width: 40,
    height: 40,
    borderRadius: 5,
  },

  badgeLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    backgroundColor: COLORS.PRIMARY_YELLOW,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  badgeRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.PRIMARY_YELLOW,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  badgeText: {
    ...textStyle.font12_BLACK,
    ...style.poppinsSemiBold,
  },

  titleRow: {
    margin: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.SECONDARY,
    padding: 15,
    borderRadius: 5,
  },

  section: {
    marginHorizontal: 16,
    backgroundColor: COLORS.SECONDARY,
    padding: 15,
    marginBottom: 50,
    borderRadius: 5,
  },

  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#222',
  },
});
