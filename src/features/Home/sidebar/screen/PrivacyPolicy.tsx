import React, { useRef, useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Image,
  ScrollView,
  View,
  Dimensions,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import customColors from '@/shared/theme/style.constant';
import BlackHeaderBar from '@/components/BlackHeader';
import { scaleWidth } from '@/shared/theme/scaling.constant';

import bannerImg from '@/assets/images/joincabhomelogo.png';
import DrawerMenu from '../../sidebar/screen/Sidebar'; // ensure correct path
import PrivacyContent from '../component/PrivacyComponeny/PrivacyContent';
import { policyData, privacyPolicyData } from '@/shared/utils/cities.utils';
import ThemedView from '@/components/themed/ThemedView';

const { width } = Dimensions.get('window');

export default function PrivacyPolicyScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-width * 0.8 - 10)).current;

  // Animate sidebar in/out
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: drawerOpen ? 0 : -width * 0.8 - 10,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [drawerOpen]);

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ThemedView style={styles.container}>
        {/* Header */}
        <BlackHeaderBar title="Privacy Policy" onMenuPress={() => setDrawerOpen(true)} />

        {/* Banner Image */}
<View style={styles.bannerContainer}>
  <Image source={bannerImg} style={styles.bannerImage} resizeMode="cover" />
</View>

        {/* Scrollable content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <PrivacyContent lastUpdated="December 23, 2017" data={privacyPolicyData} />
        </ScrollView>

        {/* Overlay (to close sidebar when tapped) */}
        {drawerOpen && (
          <TouchableWithoutFeedback onPress={() => setDrawerOpen(false)}>
            <View style={styles.overlay} />
          </TouchableWithoutFeedback>
        )}

        {/* Animated Drawer */}
        <Animated.View style={[styles.drawer, { left: slideAnim }]}>
          <DrawerMenu onClose={() => setDrawerOpen(false)} />
        </Animated.View>
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    backgroundColor: customColors.white,
    position: 'relative',
  },
  // bannerImage: {
  //   width: '100%',
  //   height: scaleWidth(100),
  // },
  scrollView: {
    flex: 1,
  },
  bannerContainer: {
  width: '100%',
  height: scaleWidth(100), // adjust height as needed (e.g., 120 or 150 for larger banners)
  backgroundColor: '#EAF4F7', // soft bluish background
  borderRadius: 12,
  overflow: 'hidden', // ensures image respects border radius
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000', // optional: adds subtle shadow
  shadowOpacity: 0.1,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
  elevation: 3, // for Android shadow
},

bannerImage: {
  width: '100%',
  height: '100%',
},
  scrollContent: {
    paddingBottom: scaleWidth(40),
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: width * 0.8,
    height: '100%',
    zIndex: 20,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: width * 0.8,
    width: width * 0.2,
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.3)',
    zIndex: 15,
  },
});
