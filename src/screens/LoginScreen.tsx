import {
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  ImageBackground,
  TouchableWithoutFeedback,
  Keyboard,
  StyleSheet,
} from 'react-native';
import SafeAreaWrapper from '../components/SafeAreaWrapper';
import { ThemedText, ThemedView } from '../components/themed';
import MobileNumberInput from './Login/components/MobileNumberInput';
import CaptchaInput from './Login/components/CaptchaInput';
import StartButton from './Login/components/StartButton';
import loginpage from '../assets/images/loginpage.jpeg';
import {
  scaleHeight,
  scaleWidth,
  scaleFont,
} from '../theme/scaling.constant';

export default function LoginScreen() {
  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      <ImageBackground
        source={loginpage}
        style={styles.background}
        resizeMode="cover"
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.container}
          keyboardVerticalOffset={scaleHeight(40)}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {/* Header */}
              <ThemedView style={styles.headerContainer}>
                <ThemedText style={styles.title}>For a one-way</ThemedText>
                <ThemedText style={styles.title}>outstation trip</ThemedText>
                <ThemedText style={styles.title}>pay for</ThemedText>
                <ThemedText style={styles.title}>one way only.</ThemedText>
              </ThemedView>

              {/* Form */}
              <ThemedView style={styles.formContainer}>
                <MobileNumberInput />
                <ThemedView style={styles.centeredSection}>
                  <CaptchaInput />
                  <StartButton navigateTo="Otp" />
                </ThemedView>
              </ThemedView>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </ImageBackground>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: scaleWidth(16),
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(40),
  },
  headerContainer: {
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: scaleHeight(30),
    backgroundColor: 'transparent',
  },
  title: {
    color: '#595353',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(38),
    fontWeight: '500',
    textAlign: 'left',
    width: '100%',
  },
  formContainer: {
    width: '100%',
    alignItems: 'flex-start',
    gap: scaleHeight(28),
    backgroundColor: 'transparent',
  },
  centeredSection: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
});

