import React, { useEffect, useRef, useState } from "react";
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
import loginpage from "@/assets/images/Loginperfect.png";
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
import { getUser } from "@/services/user/getuser";

// ✅ Import your store & API


const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mainTab, setMainTab] = useState<"Outstation" | "Local/Airport">("Outstation");
  const [outstationSubTab, setOutstationSubTab] = useState<"RoundTrip" | "OneWay">("RoundTrip");
  const [localSubTab, setLocalSubTab] = useState<"LocalRental" | "AirportTransfer">("LocalRental");

  const slideAnim = useRef(new Animated.Value(-width * 0.8 - 10)).current;

  const { setUser } = useAuthStore(); // ✅ from Zustand

  // ✅ Fetch user data once when screen mounts
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const data = await getUser();
        console.log("✅ User profile fetched:", data);
        setUser(data);
      } catch (error) {
        console.error("❌ Failed to fetch user profile:", error);
      }
    };

    fetchUserProfile();
  }, [setUser]);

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
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            {/* Header Bar */}
            <HeaderBar onMenuPress={() => setDrawerOpen(true)} />

            {/* Main Tab (Outstation / Local-Airport) */}
            <MainTabs activeTab={mainTab} setActiveTab={setMainTab} />

            {/* Conditional rendering based on Main Tab */}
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

            {/* Drawer overlay */}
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
    position: "relative",
    paddingHorizontal: scaleWidth(16),
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    width: width * 0.8,
    height: "100%",
    zIndex: 20,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: width * 0.8,
    width: width * 0.2,
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 15,
  },
});
