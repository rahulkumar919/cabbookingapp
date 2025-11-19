import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  ImageBackground,
  Keyboard,
  StatusBar,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import loginpage from "@/assets/images/newbackgroundimage.jpeg";
// import loginpage from "@/assets/images/joincablogin.jpeg";
import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import { scaleWidth } from "@/shared/theme/scaling.constant";
import DrawerMenu from "../../sidebar/screen/Sidebar";
import HeaderBar from "../components/Headerbar";
import AirportTransferForm from "../components/localairport/Airporttransferform";
import LocalAirportTabs from "../components/localairport/LocalAirportab";
import LocalRentalForm from "../components/localairport/LocalRentalForm";
import MainTabs from "../components/Maintab";
import OneWayForm from "../components/outstation/OneWayTripForm";
import OutstationTabs from "../components/outstation/OutstationTab";
import RoundTripForm from "../components/outstation/RoundTripForm";
import { useAuthStore } from "@/shared/store/useAuthStore";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mainTab, setMainTab] = useState<"Outstation" | "Local/Airport">("Outstation");
  const [outstationSubTab, setOutstationSubTab] = useState<"RoundTrip" | "OneWay">("RoundTrip");
  const [localSubTab, setLocalSubTab] = useState<"LocalRental" | "AirportTransfer">("LocalRental");
  const slideAnim = useRef(new Animated.Value(-width * 0.8 - 10)).current;

  const { refreshUser } = useAuthStore();

  // ✅ Refresh user when Home screen becomes active
  useFocusEffect(
    useCallback(() => {
      refreshUser();
    }, [])
  );

  // ✅ Refresh user again when drawer closes (after profile update)
  useEffect(() => {
    if (!drawerOpen) refreshUser();
  }, [drawerOpen]);

  // Drawer animation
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
        <View style={styles.overlayBackground} />   
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <HeaderBar onMenuPress={() => setDrawerOpen(true)} />
            <MainTabs activeTab={mainTab} setActiveTab={setMainTab} />

            {mainTab === "Outstation" ? (
              <>
                <OutstationTabs
                  activeSubTab={outstationSubTab}
                  setActiveSubTab={setOutstationSubTab}
                />
                {outstationSubTab === "RoundTrip" ? <RoundTripForm /> : <OneWayForm />}
              </>
            ) : (
              <>
                <LocalAirportTabs activeSubTab={localSubTab} setActiveSubTab={setLocalSubTab} />
                {localSubTab === "LocalRental" ? <LocalRentalForm /> : <AirportTransferForm />}
              </>
            )}

            {drawerOpen && (
              <TouchableWithoutFeedback onPress={() => setDrawerOpen(false)}>
                <View style={styles.overlay} />
              </TouchableWithoutFeedback>
            )}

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
  container: { flex: 1, position: "relative", paddingHorizontal: scaleWidth(16) },
  overlayBackground: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: "rgba(255,255,255,0.50)", // adjust opacity 0.1 - 0.5
},

  background: { flex: 1, width: "100%", height: "100%" },
  drawer: { 
    position: "absolute", 
    top: 0, 
    left: 0, 
    bottom: 0, 
    width: scaleWidth(width * 0.8), 
    zIndex: 20 
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: scaleWidth(width * 0.8),
    width: scaleWidth(width * 0.2),
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 15,
  },
});
