import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import otppage from '@/assets/images/Loginperfect.png'
import { ThemedText, ThemedView } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import LoginButton from '../component/loginbutton';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';


export default function OtpScreen() {
  const navigation = useNavigation();

  return (
     <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
    <ImageBackground
      source={otppage}
      style={styles.background}
      resizeMode="cover"
    >
      <ThemedView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back Arrow */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Feather
              name="arrow-left-circle"
              size={scaleFont(30)}
              color="#000000"
            />
          </TouchableOpacity>

          {/* Top Center Content */}
          <View style={styles.topContent}>
            <ThemedText style={styles.title}>Dear User</ThemedText>
            <ThemedText style={styles.subtitle}>Enter OTP to login</ThemedText>
          </View>

          {/* OTP Input */}
          <OTPInput />
          <LoginButton navigateTo="Signup" />
        </ScrollView>
      </ThemedView>
    </ImageBackground>
      </SafeAreaWrapper>
  );
}

const OTPInput = () => {
  const [otp, setOtp] = React.useState('');

  return (
    <View style={styles.otpContainer}>
      <ThemedText style={styles.otpLabel}>OTP</ThemedText>
      <TextInput
        style={styles.otpInput}
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
        maxLength={6}
        placeholderTextColor="#999"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: scaleWidth(24),
    paddingTop: scaleHeight(60),
    paddingBottom: scaleHeight(40),
  },
  backButton: {
    position: 'absolute',
    top: scaleHeight(40),
    left: scaleWidth(24),
    zIndex: 10,
  },
  topContent: {
    alignItems: 'center',
    marginBottom: scaleHeight(50),
    marginTop: scaleHeight(40), // extra spacing from top
    backgroundColor: 'transparent',
  },
  title: {
    fontFamily: 'Roboto',
    fontWeight: '300',
    fontSize: scaleFont(42),
    color: '#1F1F1F',
    textAlign: 'center',
    maxWidth: '60%', // title takes less width
  },
  subtitle: {
    fontFamily: 'Roboto',
    fontWeight: '100',
    fontSize: scaleFont(18),
    color: '#595353',
    textAlign: 'center',
    marginTop: scaleHeight(8),
    maxWidth: '90%', // subtitle spans more horizontally
  },
  otpContainer: {
    width: '100%',
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
  },
  otpLabel: {
    fontFamily: 'Roboto',
    fontWeight: '400',
    fontSize: scaleFont(16),
    color: '#1F1F1F',
    marginBottom: scaleHeight(12),
  },
  otpInput: {
    width: '100%',
    borderBottomWidth: 1.5,
    borderBottomColor: '#ccc',
    fontFamily: 'Roboto',
    fontWeight: '300',
    fontSize: scaleFont(18),
    paddingVertical: scaleHeight(10),
    color: '#1F1F1F',
    textAlign: 'left',
  },
});

