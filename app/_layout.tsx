import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { MobileAds } from "react-native-google-mobile-ads";
import "expo-dev-client"; // Add this line

export default function RootLayout() {
  useEffect(() => {
    MobileAds().initialize();
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </>
  );
}
