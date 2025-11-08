import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';


import SafeAreaWrapper from '@/components/SafeAreaWrapper';

import BuyHeaderSection from '@/components/BuyHeader';
import ReferMain from '../component/ReferEarnComponent/ReferMain';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';






export default function ReferAndEarnScreen() {
  return (
      <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
    <ThemedView style={styles.container}>
   <BuyHeaderSection
              screen="ReferAndEarn"
          cars=''
                  // subtitle="FAQ"
                />
  <ReferMain/>
    </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.main,
  },
});