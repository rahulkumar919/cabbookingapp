import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';

interface ReferralCodeBoxProps {
  code: string; // dynamic referral code
}
export default function ReferScreen({ code }: ReferralCodeBoxProps) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}


      {/* REWARD & VOUCHER ROW */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wallet</Text>
      </View>
      <View style={styles.optionRow}>
        <TouchableOpacity style={styles.optionOuter}>
          <View style={styles.optionInnerRow}>
            <Text style={styles.optionText}>Reward</Text>
            <Text style={styles.optionValue}>200</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionOuter}>
          <View style={styles.optionInnerRow}>
            <Text style={styles.optionText}>Voucher</Text>
            <Text style={styles.optionValue}>0</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* GREY REFERRAL SECTION */}
      <View style={styles.greySection}>
        <Text style={styles.greyHeading}>
          Refer and get Rs 100 voucher. Your friend also gets Rs 150!
        </Text>
        <Text style={styles.noteText}>
          * This is applicable only when the person you refer places a booking
          with us.
        </Text>

        <View style={styles.codeBox}>
          <Text style={styles.codeText}>{code}</Text>
        </View>

        <TouchableOpacity style={styles.buttonPrimary}>
          <Text style={styles.buttonText}>Refer & Earn </Text>
        </TouchableOpacity>
      </View>
 
      {/* USE FRIEND'S REFERRAL CODE SECTION */}
      <View style={styles.whiteSection}>
        <Text style={styles.subHeading}>
          Use your friend’s referral code and get a voucher worth Rs 150
        </Text>
        <Text style={styles.smallText}>Referral Code (Optional)</Text>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder=""
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        <TouchableOpacity style={styles.buttonPrimary}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      {/* GREY SHARE SECTION */}
      <View style={styles.greySectionBottom}>
        <Text style={styles.greyHeading}>Share now and earn up to Rs 200</Text>
        <Text style={styles.noteText}>
          * Share rewards will be credited once per week.
        </Text>

        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/4712/4712106.png',
          }}
          style={styles.image}
        />

        <TouchableOpacity style={styles.buttonPrimary}>
          <Text style={styles.buttonText}>Share Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.white,
    borderTopLeftRadius: scaleWidth(70),
    borderTopRightRadius: scaleWidth(70),
  },
  header: {
    backgroundColor: customColors.white,
    alignItems: 'center',
    marginTop: scaleHeight(46),
  },
  headerTitle: {
    fontSize: scaleFont(20),
    fontWeight: 'bold',
    color: '#000',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    margin: scaleHeight(26),
    padding: scaleWidth(30),
    alignItems: 'center',
  },
  optionOuter: {
    // borderRadius: 30,
    // padding: 4,
  },
  optionInner: {
    backgroundColor: customColors.white,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    backgroundColor: customColors.white,
    padding: scaleWidth(6),
    borderRadius: scaleWidth(16),
    fontSize: scaleFont(16),
    fontWeight: '600',
    color: '#000',
  },
  greySection: {
    backgroundColor: '#f2f2f2',
    borderRadius: scaleWidth(10),
    padding: scaleWidth(30),
    alignItems: 'center',
  },
  greyHeading: {
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
  },
  noteText: {
    fontSize: scaleFont(13),
    color: '#555',
    textAlign: 'center',
    marginVertical: scaleHeight(6),
  },
  codeBox: {
    // backgroundColor: customColors.white,
    borderRadius: scaleWidth(10),
    paddingVertical: scaleHeight(40),
    paddingHorizontal: scaleWidth(80),
    marginVertical: scaleHeight(10),
    borderWidth: 1,
    borderColor: '#000000',
  },
  codeText: {
    fontSize: scaleFont(18),
    fontWeight: 'bold',
    color: '#000',
  },
  buttonPrimary: {
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(40),
    alignItems: 'center',
    marginTop: scaleHeight(13),
  },
  buttonText: {
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    color: '#000',
  },
  whiteSection: {
    backgroundColor: customColors.white,
    padding: scaleWidth(30),
    marginTop: scaleHeight(20),
    alignItems: 'center',
  },
  subHeading: {
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
  },
  smallText: {
    fontSize: scaleFont(13),
    color: '#555',
    marginTop: scaleHeight(8),
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    width: '90%',
    marginTop: scaleHeight(8),
  },
  input: {
    fontSize: scaleFont(15),
    paddingVertical: scaleHeight(12),
    color: '#000',
  },
  greySectionBottom: {
    backgroundColor: '#f2f2f2',
    borderRadius: scaleWidth(10),
    marginHorizontal: scaleWidth(16),
    padding: scaleWidth(16),
    alignItems: 'center',
    marginVertical: scaleHeight(20),
  },
  image: {
    width: scaleWidth(100),
    height: scaleHeight(100),
    resizeMode: 'contain',
    marginVertical: scaleHeight(10),
  },
  optionInnerRow: {
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(10),
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    width: scaleWidth(120),
  },
  optionValue: {
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    color: '#000',
  },
});
