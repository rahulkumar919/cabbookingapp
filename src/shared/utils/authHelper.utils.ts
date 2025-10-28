import AsyncStorage from "@react-native-async-storage/async-storage";

// Expo-safe helper to retrieve token anywhere (even before Zustand is ready)
export const getAccessToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem("token");
  } catch (error) {
    console.error("Error reading token from storage:", error);
    return null;
  }
};
