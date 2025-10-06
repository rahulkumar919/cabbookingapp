import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StatusBar,
  ImageBackground,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
  Dimensions,
} from 'react-native';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import { scaleWidth } from '@/theme/scaling.constant';
import loginpage from '@/assets/images/loginpage.jpeg';

import HeaderBar from './Home/components/Headerbar';
import MainTabs from './Home/components/Maintab';
import OutstationTabs from './Home/components/outstation/Outstation';
import LocalAirportTabs from './Home/components/localairport/LocalAirportab';
import LocalRentalForm from './Home/components/localairport/LocalRentalForm';
import AirportTransferForm from './Home/components/localairport/Airporttransferform';
import DrawerMenu from './Home/components/Sidebar';
import RoundTripForm from './Home/components/outstation/Roundtripform';
import OneWayForm from './Home/components/outstation/Onewayform';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mainTab, setMainTab] = useState<'Outstation' | 'Local/Airport'>('Outstation');
  const [outstationSubTab, setOutstationSubTab] = useState<'RoundTrip' | 'OneWay'>('RoundTrip');
  const [localSubTab, setLocalSubTab] = useState<'LocalRental' | 'AirportTransfer'>('LocalRental');

const slideAnim = useRef(new Animated.Value(-width * 0.8 - 10)).current;


  useEffect(() => {
  Animated.timing(slideAnim, {
  toValue: drawerOpen ? 0 : -width * 0.8 - 10,
  duration: 300,
  useNativeDriver: false,
}).start();

  }, [drawerOpen]);

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ImageBackground source={loginpage} style={styles.background} resizeMode="cover">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            {/* Header Bar */}
            <HeaderBar onMenuPress={() => setDrawerOpen(true)} />

            {/* Main Tab (Outstation / Local-Airport) */}
            <MainTabs activeTab={mainTab} setActiveTab={setMainTab} />

            {/* Conditional rendering based on Main Tab */}
            {mainTab === 'Outstation' ? (
              <>
                <OutstationTabs
                  activeSubTab={outstationSubTab}
                  setActiveSubTab={setOutstationSubTab}
                />
                {outstationSubTab === 'RoundTrip' ? <RoundTripForm /> : <OneWayForm />}
              </>
            ) : (
              <>
                <LocalAirportTabs
                  activeSubTab={localSubTab}
                  setActiveSubTab={setLocalSubTab}
                />
                {localSubTab === 'LocalRental' ? (
                  <LocalRentalForm />
                ) : (
                  <AirportTransferForm />
                )}
              </>
            )}

            {/* Drawer overlay (closes when tapped) */}
            {drawerOpen && (
              <TouchableWithoutFeedback onPress={() => setDrawerOpen(false)}>
                <View style={styles.overlay} />
              </TouchableWithoutFeedback>
            )}

            {/* Animated Drawer */}
            <Animated.View style={[styles.drawer, { left: slideAnim }]}>
              <DrawerMenu onClose={() => setDrawerOpen(false)} />
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      </ImageBackground>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  position: 'relative',
  paddingHorizontal: scaleWidth(16), // padding inside, not margin
},

  background: {
    flex: 1,
    width: '100%',
    height: '100%',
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
