import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import Header from '../../components/Header';
import style from '../../styles/style';
import layout from '../../styles/layout';
import FormInput from '../../components/FormInput';
import ActionButton from '../../components/ActionButton';
import { COLORS } from '../../styles/colors';
import { useIsFocused } from '@react-navigation/native';
import { ShimmerForProfile } from '../../components/ShimmerLoader';

const Profile = ({ navigation }:any) => {
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, [isFocused]);

  const pickImage = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: false,
        cropperCircleOverlay: true,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });

      setProfileImage(image.path);
    } catch (error: any) {
      if (error?.code === 'E_PICKER_CANCELLED') return;
      console.log('Image pick error:', error);
    }
  };
 
  return (
    <View style={style.flex1}>
      <Header />

      {loading ? (
        <ShimmerForProfile />
      ) : (
        <ScrollView
          style={style.flex1}
          contentContainerStyle={layout.p30}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={pickImage}
            style={styles.avatarWrapper}
          >
            <Image
              source={
                profileImage
                  ? { uri: profileImage }
                  : require('../../assets/User.png')
              }
              style={styles.avatar}
            />

            <View style={styles.editIcon}>
              <Ionicons name="pencil" size={16} color={COLORS.WHITE} />
            </View>
          </TouchableOpacity>

          <FormInput
            label="First Name"
            value={firstName}
            onChangeText={setFirstName}
          />

          <FormInput
            label="Last Name"
            value={lastName}
            onChangeText={setLastName}
          />

          <FormInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            type="phone"
            maxLength={10}
          />

          <FormInput
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormInput label="Date of Birth" value={dob} onChangeText={setDob} />

          <FormInput label="Gender" value={gender} onChangeText={setGender} />

          <ActionButton
            title="Save Changes"
            type="primary"
            size="medium"
            onPress={() => {
              navigation.navigate('MainTabs');
            }}
            buttonContainerStyle={[style.alignSelfCenter, layout.mT20]}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default Profile;
const styles = StyleSheet.create({
  avatarWrapper: {
    alignSelf: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.PRIMARY_YELLOW,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.WHITE,
    elevation: 4,
  },
});
