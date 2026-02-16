import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  SectionList,
} from 'react-native';

import style from '../../styles/style';
import layout from '../../styles/layout';
import { textStyle } from '../../styles/textStyles';
import { COLORS } from '../../styles/colors';
import Ionicons from '@react-native-vector-icons/ionicons';

import ActionButton from '../../components/ActionButton';
import Header from '../../components/Header';
import { useIsFocused } from '@react-navigation/native';
import { ShimmerForJewellery } from '../../components/ShimmerLoader';

const CATEGORIES = ['Mens Bracelets', 'Earrings', 'Chains', 'Anklet'];

const PRODUCTS = [
  {
    title: 'New Arrivals',
    data: [
      {
        id: '1',
        name: 'Gold Chain',
        price: '100000',
        image: require('../../assets/GoldChain.png'),
        isFavourite: false,
      },
      {
        id: '2',
        name: 'Gold Chains',
        price: '100000',
        image: require('../../assets/GoldChain.png'),
        isFavourite: true,
      },
      {
        id: '3',
        name: 'Gold Chain',
        price: '100000',
        image: require('../../assets/GoldChain.png'),
        isFavourite: false,
      },
      {
        id: '4',
        name: 'Gold Chain',
        price: '100000',
        image: require('../../assets/GoldChain.png'),
        isFavourite: false,
      },
    ],
  },
  {
    title: 'Popular',
    data: [
      {
        id: '1',
        name: 'Gold Chain',
        price: '100000',
        image: require('../../assets/GoldChain.png'),
        isFavourite: true,
      },
      {
        id: '2',
        name: 'Gold Chain',
        price: '100000',
        image: require('../../assets/GoldChain.png'),
        isFavourite: false,
      },
      {
        id: '3',
        name: 'Gold Chain',
        price: '100000',
        image: require('../../assets/GoldChain.png'),
        isFavourite: false,
      },
    ],
  },
];

const JewelleryListHeader = ({
  activeCategory,
  setActiveCategory,
}: {
  activeCategory: string;
  setActiveCategory: (v: string) => void;
}) => {
  return (
    <>
      <View style={styles.heroCard}>
        <Image
          source={require('../../assets/JewelleryBanner.png')}
          style={styles.heroImage}
        />
        <View style={styles.heroContent}>
          <Text style={[textStyle.font14_BLACK, style.poppinsMedium]}>
            Lorem ipsum dolor sit amet consectetur. Egestas id orci at sem
            ultrices vel pharetra.
          </Text>
          <ActionButton
            title="Get Now"
            type="primary"
            size="small"
            buttonContainerStyle={layout.mT10}
          />
        </View>
      </View>

      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => {
          const isActive = activeCategory === item;

          return (
            <TouchableOpacity
              style={[styles.categoryChip, isActive && styles.activeChip]}
              onPress={() => setActiveCategory(item)}
            >
              <Text
                style={[
                  textStyle.font12_WHITE,
                  style.poppinsMedium,
                  isActive && styles.activeChipText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </>
  );
};

const Jewellery = ({ navigation }:any) => {
  const [activeCategory, setActiveCategory] = useState('Mens Bracelets');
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
      <Header showActionButton isSearch isCart isFav />
      {loading ? (
        <ShimmerForJewellery />
      ) : (
        <View style={styles.container}>
          <SectionList
            sections={PRODUCTS}
            keyExtractor={(item, index) => item.id + index}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={layout.pB40}
            ListHeaderComponent={
              <JewelleryListHeader
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
              />
            }
            renderSectionHeader={({ section }) => (
              <View style={styles.sectionHeader}>
                <Text style={[textStyle.font14_WHITE, style.poppinsSemiBold]}>
                  {section.title}
                </Text>
                <Text
                  style={[textStyle.font12_PRIMARY_YELLOW, style.poppinsMedium]}
                >
                  See all
                </Text>
              </View>
            )}
            renderItem={({ item, index, section }) => {
              if (index % 2 !== 0) return null;
              const secondItem = section.data[index + 1];

              return (
                <View style={styles.gridRow}>
                  <TouchableOpacity
                    style={styles.productCard}
                    onPress={() => navigation.navigate('ProductDetails')}
                  >
                    <View style={styles.imageWrapper}>
                      <Image source={item.image} style={styles.productImage} />
                      <TouchableOpacity style={styles.favButton}>
                        <Ionicons
                          name={item.isFavourite ? 'heart' : 'heart-outline'}
                          size={18}
                          color={
                            item.isFavourite
                              ? COLORS.PRIMARY_YELLOW
                              : COLORS.WHITE
                          }
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={[textStyle.font12_BLACK, style.poppinsMedium]}>
                      {item.name}
                    </Text>
                    <Text
                      style={[textStyle.font14_BLACK, style.poppinsSemiBold]}
                    >
                      ₹ {item.price}
                    </Text>
                  </TouchableOpacity>
                  {secondItem && (
                    <TouchableOpacity
                      style={styles.productCard}
                      onPress={() => navigation.navigate('ProductDetails')}
                    >
                      <View style={styles.imageWrapper}>
                        <Image
                          source={secondItem.image}
                          style={styles.productImage}
                        />
                        <TouchableOpacity style={styles.favButton}>
                          <Ionicons
                            name={
                              secondItem.isFavourite ? 'heart' : 'heart-outline'
                            }
                            size={18}
                            color={
                              secondItem.isFavourite
                                ? COLORS.PRIMARY_YELLOW
                                : COLORS.WHITE
                            }
                          />
                        </TouchableOpacity>
                      </View>

                      <Text
                        style={[textStyle.font12_BLACK, style.poppinsMedium]}
                      >
                        {secondItem.name}
                      </Text>
                      <Text
                        style={[textStyle.font14_BLACK, style.poppinsSemiBold]}
                      >
                        ₹ {secondItem.price}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            }}
          />
        </View>
      )}
    </View>
  );
};

export default Jewellery;

const styles = StyleSheet.create({
  imageWrapper: {
    position: 'relative',
  },

  favButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 16,
    padding: 6,
  },

  categoryList: {
    ...layout.pB20,
    ...layout.gap10,
  },

  container: {
    ...style.backgroundBlack,
    ...layout.pH15,
    ...layout.pT10,
    ...layout.pB50,
  },

  heroCard: {
    backgroundColor: COLORS.WHITE,
    ...layout.p15,
    ...layout.mB20,
    ...layout.bR15,
    ...style.flexRow,
  },

  heroImage: {
    width: 120,
    height: 120,
    ...layout.bR10,
  },

  heroContent: {
    ...style.flex1,
    ...layout.mL15,
    ...style.justifyBetween,
  },

  categoryRow: {
    ...style.flexRow,
    ...layout.gap10,
    ...layout.mB10,
  },

  categoryChip: {
    borderWidth: 1,
    borderColor: COLORS.PRIMARY_YELLOW,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  activeChip: {
    backgroundColor: COLORS.PRIMARY_YELLOW,
  },

  activeChipText: {
    color: COLORS.BLACK,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },

  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  productCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 12,
    padding: 10,
    width: '48%',
  },

  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },
});
