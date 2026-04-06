import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, View as RNView, StyleSheet, Text } from "react-native";
import { ThemedView as View } from "../components/ThemedView";
import { getItem } from "../utils/asyncStorage";
import asyncStorageConstants from "../utils/asyncStorageConstants";

export default function SplashScreen() {
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuthAndRedirect = async () => {
      try {
        const token = await getItem(asyncStorageConstants.accessToken);
        const userType = await getItem(asyncStorageConstants.userType);

        // Wait minimum 2 seconds for splash screen visibility
        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (token && userType) {
          // User is authenticated, redirect based on role
          if (userType === "admin") {
            router.replace("/(tabs)");
          } else {
            // Unknown user type, go to login
            router.replace("/loginScreen");
          }
        } else {
          // No token or user type, go to login
          router.replace("/loginScreen");
        }
      } catch (error) {
        console.error("Error checking auth:", error);
        router.replace("/loginScreen");
      } finally {
        setIsChecking(false);
      }
    };

    checkAuthAndRedirect();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/logo-dar.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* <Text style={styles.welcomeText}>
        Welcome To <Text style={styles.titleText}>TTMS</Text>
      </Text> */}

      <RNView style={styles.footer}>
        <Text style={styles.footerText}>Developed By </Text>
        <Image
          source={require("../assets/images/macreelLogo.png")}
          style={styles.footerLogo}
          resizeMode="contain"
        />
      </RNView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 17,
    marginBottom: 8,
    color: "#222",
    fontWeight: "500",
  },
  titleText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 40,
  },
  TitleView: {
    position: "absolute",
    bottom: 32,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  footer: {
    position: "absolute",
    bottom: 32,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 14,
    color: "#444",
    marginRight: 6,
    fontWeight: "700",
  },
  footerLogo: {
    width: 44,
    height: 74,
  },
});
