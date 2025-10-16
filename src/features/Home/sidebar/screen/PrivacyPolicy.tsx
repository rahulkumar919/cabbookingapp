import React, { useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import customColors from '@/shared/theme/style.constant';
import BlackHeaderBar from '@/components/BlackHeader';






export default function PrivacyPolicyScreen() {
    const [drawerOpen, setDrawerOpen] = useState(false);
  return (
      <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
    <ThemedView style={styles.container}>
<BlackHeaderBar title="Home" onMenuPress={() => setDrawerOpen(true)} />

  
    </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:customColors.white,
  },
});