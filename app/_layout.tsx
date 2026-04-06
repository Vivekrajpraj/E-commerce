import { useColorScheme } from "@/hooks/useColorScheme";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack, usePathname, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Alert, BackHandler } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../redux/store";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    Quicksand_Bold: require("../assets/fonts/Quicksand-Bold.ttf"),
    Quicksand_Light: require("../assets/fonts/Quicksand-Light.ttf"),
    Quicksand_Medium: require("../assets/fonts/Quicksand-Medium.ttf"),
    Quicksand_Regular: require("../assets/fonts/Quicksand-Regular.ttf"),
    Quicksand_SemiBold: require("../assets/fonts/Quicksand-SemiBold.ttf"),
  });

  const router = useRouter();
  const segments = useSegments();
  const pathname = usePathname();

  const toastConfig = {
    success: (props: any) => (
      <BaseToast
        {...props}
        style={{ borderLeftColor: "green", backgroundColor: "#ecfff1" }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{ color: "green", fontWeight: "bold" }}
        text2Style={{ color: "#2f6a2f" }}
      />
    ),
    error: (props: any) => (
      <ErrorToast
        {...props}
        style={{ borderLeftColor: "#ff5a5f" }}
        text1Style={{ color: "#d32f2f", fontWeight: "bold" }}
        text2Style={{ color: "#7a1b1b" }}
      />
    ),
  };

  const showExitDialog = () => {
    Alert.alert("Exit App", "Do you want to exit the app?", [
      {
        text: "Cancel",
        onPress: () => null,
        style: "cancel",
      },
      {
        text: "Exit",
        onPress: () => BackHandler.exitApp(),
      },
    ]);
    return true;
  };

  useEffect(() => {
    if (loaded) {
      // SplashScreen.hideAsync();

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          const currentRoute = segments.join("/");

          // Root level screens - show exit dialog
          // Check loginScreen by pathname
          if (pathname === "/loginScreen" || pathname.includes("loginScreen")) {
            return showExitDialog();
          }

          // Check for tabs/admin dashboard - also show exit dialog
          if (
            currentRoute === "" ||
            currentRoute === "(tabs)" ||
            currentRoute.startsWith("(tabs)")
          ) {
            return showExitDialog();
          }

          // Screens where we prevent back navigation completely
          const preventBackScreens = [
            "payment-summary",
            "payment-success-screen",
          ];

          if (
            preventBackScreens.some((screen) => currentRoute.includes(screen))
          ) {
            return true;
          }

          // For DIET, Block, BSA, User, Incharge dashboards - show exit dialog
          const dashboardScreens = [
            "DIET-Panel",
            "Block-Panel",
            "Bsa-Panel",
            "User-Panel",
            "Incharge-Panel",
          ];

          if (
            dashboardScreens.some(
              (screen) =>
                pathname.includes(screen) && pathname.includes("dashboard"),
            )
          ) {
            return showExitDialog();
          }

          // Special handling for nested routes
          if (currentRoute.includes("masters/")) {
            // For master screens, allow normal back navigation
            if (router.canGoBack()) {
              router.back();
              return true;
            }
            // If can't go back, go to tabs
            router.replace("/(tabs)");
            return true;
          }

          if (currentRoute.includes("participant-registration/")) {
            // For registration screens, allow normal back navigation
            if (router.canGoBack()) {
              router.back();
              return true;
            }
            router.replace("/(tabs)");
            return true;
          }

          if (
            currentRoute.includes("trainer-management/") ||
            currentRoute.includes("reports-section/") ||
            currentRoute.includes("DIET-Panel-Pages/") ||
            currentRoute.includes("User-Panel-Pages/") ||
            currentRoute.includes("other-trainers/") ||
            currentRoute.includes("master-trainers/")
          ) {
            // For all other nested screens, allow normal back navigation
            if (router.canGoBack()) {
              router.back();
              return true;
            }
            router.replace("/(tabs)");
            return true;
          }

          // For standalone screens like view-notice, diet-registration
          if (
            currentRoute === "view-notice" ||
            currentRoute === "diet-registration"
          ) {
            if (router.canGoBack()) {
              router.back();
              return true;
            }
            router.replace("/(tabs)");
            return true;
          }

          // Default behavior - try to go back, otherwise go to tabs
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/(tabs)");
          }
          return true;
        },
      );

      return () => backHandler.remove();
    }
  }, [loaded, segments, router, pathname]);

  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <GestureHandlerRootView style={{ flex: 1 }}>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

              <Stack.Screen
                name="loginScreen"
                options={{ headerShown: false }}
              />

              <Stack.Screen name="+not-found" />
            </Stack>
          </GestureHandlerRootView>
          <StatusBar style="auto" />
          <Toast config={toastConfig} />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}
