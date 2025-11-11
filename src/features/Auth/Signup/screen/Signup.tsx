import React from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TouchableWithoutFeedback,

} from 'react-native';
import HeaderSection from '../HeaderSection';
import FormSection from '../FormSection';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import { RouteProp, useRoute } from '@react-navigation/native';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';
import { scaleHeight } from '@/shared/theme/scaling.constant';

export default function SignupScreen() {
  const route = useRoute<RouteProp<{ params: { phoneNumber: string; fcmToken?: string } }, 'params'>>();
  const { phoneNumber, fcmToken } = route.params || {};
  console.log('📱 Phone:', phoneNumber);
  console.log('🔥 FCM Token:', fcmToken);

  return (
    <SafeAreaWrapper>
      <ThemedView style={styles.container}>
        {/* ✅ KeyboardAvoidingView wraps everything */}
        <KeyboardAvoidingView
             behavior="height"
                    // style={styles.container}
            keyboardVerticalOffset={scaleHeight(0)}

        >
          {/* ✅ TouchableWithoutFeedback must wrap ONE child */}
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <HeaderSection />
              <FormSection phoneNumber={phoneNumber} fcmToken={fcmToken} />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.main,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
