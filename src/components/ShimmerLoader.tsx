import React, { useRef, useEffect } from 'react';
import { View, Animated, StyleSheet, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import layout from '../styles/layout';

export const ShimmerPlaceholder = ({ style }: { style?: any }) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [shimmerAnim]);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <View style={[styles.container, style]}>
      <Animated.View style={[styles.shimmer, { transform: [{ translateX }] }]}>
        <LinearGradient
          colors={['#1A1A1A', '#2E2E2E', '#1A1A1A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        />
      </Animated.View>
    </View>
  );
};

export const ShimmerRow = () => (
  <View style={styles.row}>
    <ShimmerPlaceholder style={styles.boxHalf} />
    <ShimmerPlaceholder style={styles.boxHalf} />
  </View>
);

export const ShimmerCard = () => <ShimmerPlaceholder style={styles.card} />;

export const ShimmerForHome = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder style={styles.hero} />
      <ShimmerPlaceholder style={styles.hero} />
      <ShimmerPlaceholder style={styles.hero} />
      <ShimmerRow />
      <ShimmerRow />
      <ShimmerCard />
      <ShimmerPlaceholder style={styles.banner} />
    </ScrollView>
  );
};
export const ShimmerForProfile = ({ count = 6 }: { count?: number }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder style={[styles.profileImage,layout.mB10]} />
      {Array.from({ length: count }).map((_, i) => (
        <View style={[layout.gap5, layout.mH15, layout.mV10]} key={i}>
          <ShimmerPlaceholder style={styles.formLabel} />
          <ShimmerPlaceholder style={styles.formInput} />
        </View>
      ))}
    </ScrollView>
  );
};
export const ShimmerForSave = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder style={styles.hero} />

      <ShimmerCard />
    </ScrollView>
  );
};

export const ShimmerForJewellery = ({ count = 4 }: { count?: number }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder style={styles.hero} />
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={styles.row}>
          <ShimmerPlaceholder style={styles.product} />
          <ShimmerPlaceholder style={styles.product} />
        </View>
      ))}
    </ScrollView>
  );
};

export const ShimmerForTransactions = ({ count = 5 }: { count?: number }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder style={styles.hero} />
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={styles.transactionRow}>
          <ShimmerPlaceholder style={styles.avatar} />
          <View style={styles.flex}>
            <ShimmerPlaceholder style={styles.line} />
            <ShimmerPlaceholder style={styles.lineShort} />
          </View>
          <ShimmerPlaceholder style={styles.amount} />
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A1A1A',
    overflow: 'hidden',
  },

  shimmer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  gradient: {
    width: '200%',
    height: '100%',
  },

  /* Home */
  hero: {
    height: 180,
    borderRadius: 14,
    margin: 16,
  },
  profileImage: {
    height: 120,
    width: 120,
    borderRadius: 90,
    alignSelf: 'center',
  },
  formInput: {
    height: 45,
    borderRadius: 14,
  },
  formLabel: {
    height: 20,
    borderRadius: 14,
    width: '50%',
  },

  banner: {
    height: 120,
    borderRadius: 14,
    margin: 16,
  },

  card: {
    height: 150,
    borderRadius: 14,
    margin: 16,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginVertical: 10,
  },

  boxHalf: {
    height: 120,
    width: '48%',
    borderRadius: 14,
  },

  /* Jewellery */
  product: {
    height: 180,
    width: '48%',
    borderRadius: 14,
  },

  /* Transactions */
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },

  avatar: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },

  flex: {
    flex: 1,
    marginHorizontal: 12,
  },

  line: {
    height: 12,
    borderRadius: 6,
    width: '60%',
    marginBottom: 6,
  },

  lineShort: {
    height: 10,
    borderRadius: 6,
    width: '40%',
  },

  amount: {
    height: 12,
    width: 50,
    borderRadius: 6,
  },
});
