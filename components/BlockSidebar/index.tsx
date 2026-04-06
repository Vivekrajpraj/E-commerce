import { addUser } from "@/redux/slices/userSlice";
import asyncStorageConstants from "@/utils/asyncStorageConstants";
import colors from "@/utils/colors";
import { horizontalScale, verticalScale } from "@/utils/metrices";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Alert,
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

interface SidebarProps {
  isVisible: boolean;
  onClose: () => void;
  onMenuItemPress?: (menuItem: string) => void;
}

export interface MenuItem {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  route?: string;
}

const menuItems: MenuItem[] = [
  {
    id: "register-teacher",
    title: "Register Teacher",
    icon: "library-outline",
    route: "Block-Panel-Pages/teacher-registration/teacher-registration-part1",
  },
  {
    id: "teacher-list",
    title: "Teacher List",
    icon: "school-outline",
    route: "Block-Panel/teacher-list",
  },
  {
    id: "training-management",
    title: "Training Management",
    icon: "briefcase-outline",
    route: "Block-Panel-Pages/trainer-management/list-trainer-management",
  },
  {
    id: "notice",
    title: "Notice",
    icon: "notifications-outline",
    route: "Block-Panel/notice",
  },
  {
    id: "reports",
    title: "Reports",
    icon: "document-text-outline",
    route: "Block-Panel/block-reports",
  },
  {
    id: "change-password",
    title: "Change Password",
    icon: "person-outline",
    route: "Block-Panel-Pages/change-password",
  },
  {
    id: "logout",
    title: "Logout",
    icon: "log-out-outline",
    route: "/",
  },
];

const Sidebar: React.FC<SidebarProps> = ({
  isVisible,
  onClose,
  onMenuItemPress,
}) => {
  const router = useRouter();
  const navigation = useNavigation();
  const slideAnim = useRef(new Animated.Value(280)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const backdropOpacityAnim = useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();

  useEffect(() => {
    if (isVisible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 250,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacityAnim, {
          toValue: 1,
          duration: 250,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 280,
          duration: 200,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 200,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacityAnim, {
          toValue: 0,
          duration: 200,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isVisible, slideAnim, opacityAnim, backdropOpacityAnim]);

  const handleLogout = async () => {
    try {
      // Show confirmation alert (optional but recommended)
      Alert.alert(
        "Logout",
        "Are you sure you want to logout?",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Logout",
            style: "destructive",
            onPress: async () => {
              // Clear Redux state
              dispatch(addUser({ user: null, token: "" }));

              // Clear AsyncStorage
              await AsyncStorage.multiRemove([
                asyncStorageConstants.accessToken,
                asyncStorageConstants.userType,
              ]);
              await AsyncStorage.clear();

              // Close sidebar
              onClose();

              // Clear navigation and redirect to login
              setTimeout(() => {
                // Method 1: Dismiss all and replace
                router.dismissAll();
                router.replace("/loginScreen");

                // Method 2: Alternative approach if above doesn't work
                // if (navigation && navigation.dispatch) {
                //   navigation.dispatch(
                //     CommonActions.reset({
                //       index: 0,
                //       routes: [{ name: "loginScreen" }],
                //     })
                //   );
                // }
              }, 260);
            },
          },
        ],
        { cancelable: false },
      );
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleMenuItemPress = async (item: MenuItem) => {
    if (onMenuItemPress) {
      onMenuItemPress(item.id);
    }

    if (item.title === "Logout") {
      await handleLogout();
    } else if (item.route) {
      onClose();

      setTimeout(() => {
        router.push(item.route as any);
      }, 250);
    }
  };

  return (
    <Animated.View
      style={[styles.overlay, { opacity: opacityAnim }]}
      pointerEvents={isVisible ? "auto" : "none"}
    >
      {/* Backdrop */}
      <Animated.View
        style={[styles.backdrop, { opacity: backdropOpacityAnim }]}
      >
        <TouchableOpacity
          style={StyleSheet.absoluteFillObject}
          onPress={onClose}
          activeOpacity={1}
        />
      </Animated.View>

      {/* Sidebar */}
      <Animated.View
        style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}
      >
        <StatusBar backgroundColor={colors.appTheme} />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Menu</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={colors.appWhite} />
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={item.id === "logout" ? styles.logoutItem : styles.menuItem}
              onPress={() => handleMenuItemPress(item)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={item.icon}
                size={20}
                color={item.id === "logout" ? "#E61C18" : colors.appTheme}
                style={styles.menuIcon}
              />
              <Text
                style={
                  item.id === "logout" ? styles.logoutText : styles.menuText
                }
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  sidebar: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: horizontalScale(280),
    backgroundColor: colors.appWhite,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.appTheme,
  },
  container: {
    flex: 1,
    backgroundColor: colors.appTheme,
    marginTop: verticalScale(50),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(15),
    backgroundColor: colors.appTheme,
    paddingTop: verticalScale(55),
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.appWhite,
    fontFamily: "Quicksand_SemiBold",
  },
  closeButton: {
    padding: horizontalScale(5),
  },
  menuContainer: {
    flex: 1,
    backgroundColor: colors.appWhite,
    paddingTop: verticalScale(10),
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(15),
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    backgroundColor: colors.appWhite,
  },
  logoutItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(15),
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    backgroundColor: "#FFF5F5",
  },
  menuIcon: {
    marginRight: horizontalScale(15),
    width: 20,
  },
  menuText: {
    fontSize: 16,
    color: "#333",
    fontFamily: "Quicksand_Medium",
    flex: 1,
  },
  logoutText: {
    fontSize: 16,
    color: "#E61C18",
    fontFamily: "Quicksand_SemiBold",
    flex: 1,
  },
});

export default Sidebar;
