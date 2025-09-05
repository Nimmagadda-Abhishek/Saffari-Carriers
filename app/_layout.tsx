import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import AuthProvider from "../components/AuthProvider";
import { AppProvider } from "../hooks/useAppStore";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <>
      <Stack screenOptions={{ headerBackTitle: "Back" }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ title: "Register", headerShown: true }} />
        <Stack.Screen name="document-verification" options={{ title: "Document Verification", headerShown: true }} />
        
        <Stack.Screen name="edit-profile" options={{ title: "Edit Profile", headerShown: true }} />
        <Stack.Screen name="addresses" options={{ title: "My Addresses", headerShown: true }} />
        <Stack.Screen name="add-address" options={{ title: "Add Address", headerShown: true }} />
        <Stack.Screen name="demo" options={{ title: "Demo", headerShown: true }} />
        <Stack.Screen name="service-selection" options={{ headerShown: false }} />
        <Stack.Screen name="send-package" options={{ headerShown: false }} />
        <Stack.Screen name="become-carrier" options={{ headerShown: false }} />
        <Stack.Screen name="search-results" options={{ headerShown: false }} />
        <Stack.Screen name="result-details" options={{ headerShown: false }} />
        <Stack.Screen name="create" options={{ title: "Create Carrier", headerShown: true }} />
        <Stack.Screen name="sender-search" options={{ title: "Search for Senders", headerShown: true }} />
        <Stack.Screen name="carrier-search" options={{ title: "Search for Carriers", headerShown: true }} />
        <Stack.Screen name="modal" options={{ presentation: "modal" }} />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AppProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <RootLayoutNav />
          </GestureHandlerRootView>
        </AppProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}