import { addUser } from "@/redux/slices/userSlice";
import asyncStorageConstants from "@/utils/asyncStorageConstants";
import colors from "@/utils/colors";
import { horizontalScale, verticalScale } from "@/utils/metrices";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  ScrollView,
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
    id: "masters",
    title: "Masters",
    icon: "library-outline",
    route: "/masters",
  },
  {
    id: "diet-registration",
    title: "DIET Registration",
    icon: "school-outline",
    route: "/viewAll-diets",
  },
  {
    id: "bsa-registration",
    title: "BSA Registration",
    icon: "school-outline",
    route: "/viewAll-bsa",
  },
  {
    id: "assign-budget",
    title: "Assign Budget",
    icon: "school-outline",
    route: "/assign-budget/view-assignBudgets",
  },
  {
    id: "participant",
    title: "Participant Registration",
    icon: "people-outline",
    route: "participant-registration/registration-part1",
  },
  {
    id: "training-management",
    title: "Training Management",
    icon: "briefcase-outline",
    route: "trainer-management/listOfTrainerManagement",
  },
  {
    id: "master-trainer",
    title: "Master Trainer",
    icon: "star-outline",
    route: "master-trainers/listofmasterTrainer",
  },
  // {
  //   id: "others-training",
  //   title: "Other's Training",
  //   icon: "book-outline",
  //   route: "other-trainers/listingOthers",
  // },
  {
    id: "notice",
    title: "Notice",
    icon: "notifications-outline",
    route: "/view-notice",
  },
  {
    id: "create-notice ",
    title: "Create Notice",
    icon: "pencil",
    route: "/assign-budget/add-notice",
  },
  {
    id: "reports",
    title: "Reports",
    icon: "document-text-outline",
    route: "/reports",
  },
  {
    id: "change-password",
    title: "Change Password",
    icon: "key-outline",
    route: "/change-password",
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
  const dispatch = useDispatch();
  const slideAnim = useRef(new Animated.Value(280)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const backdropOpacityAnim = useRef(new Animated.Value(0)).current;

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

  const handleMenuItemPress = async (item: MenuItem) => {
    if (onMenuItemPress) {
      onMenuItemPress(item.id);
    }

    if (item.title === "Logout") {
      console.log("Logout pressed");
      try {
        // Clear Redux state
        dispatch(addUser({ user: null, token: "", user_type: "" }));

        // Clear AsyncStorage
        await AsyncStorage.removeItem(asyncStorageConstants.accessToken);
        await AsyncStorage.removeItem(asyncStorageConstants.userType);
        await AsyncStorage.clear();

        // Close sidebar first
        onClose();

        // Clear navigation stack and navigate to login
        setTimeout(() => {
          // Dismiss all screens from the stack
          router.dismissAll();

          // Replace current screen with login screen (prevents going back)
          router.replace("/loginScreen");
        }, 260);
        console.log("Logout completed");
      } catch (e) {
        console.error("Error clearing auth state in logout:", e);
      }
    } else if (item.route) {
      // Close sidebar first
      onClose();

      // Navigate after a small delay for smooth animation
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
        <ScrollView
          style={styles.menuContainer}
          showsVerticalScrollIndicator={false}
        >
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
        </ScrollView>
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
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(12),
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
