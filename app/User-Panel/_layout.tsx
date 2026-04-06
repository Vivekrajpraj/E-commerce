import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Platform, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../../utils/colors";
import { horizontalScale, verticalScale } from "../../utils/metrices";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.appTheme,
        tabBarInactiveTintColor: colors.placeholderText,
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            paddingBottom:
              Platform.OS === "android"
                ? verticalScale(10) + insets.bottom
                : insets.bottom,
            height:
              Platform.OS === "android"
                ? verticalScale(80) + insets.bottom
                : verticalScale(55) + insets.bottom,
          },
        ],
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen
        name="user-dashboard"
        options={{
          title: "Home",
          headerShown: false,
          tabBarLabel: ({ focused }) => (
            <Text style={[styles.label, focused && styles.activeLabel]}>
              Home
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={24}
              color={focused ? colors.appTheme : colors.placeholderText}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="trainer-management"
        options={{
          title: "Trainer Mangement",
          tabBarLabel: ({ focused }) => (
            <Text style={[styles.label, focused && styles.activeLabel]}>
              Trainer
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "school" : "school-outline"}
              size={24}
              color={focused ? colors.appTheme : colors.placeholderText}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="user-notice"
        options={{
          title: "Notice",
          tabBarLabel: ({ focused }) => (
            <Text style={[styles.label, focused && styles.activeLabel]}>
              Notice
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "notifications" : "notifications-outline"}
              size={24}
              color={focused ? colors.appTheme : colors.placeholderText}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarLabel: ({ focused }) => (
            <Text style={[styles.label, focused && styles.activeLabel]}>
              Profile
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={24}
              color={focused ? colors.appTheme : colors.placeholderText}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.appWhite,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    shadowColor: colors.appBlack,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
    height: verticalScale(85),
    paddingTop: verticalScale(8),
    paddingHorizontal: horizontalScale(16),
  },
  label: {
    fontSize: 12,
    textAlign: "center",
    marginTop: verticalScale(4),
  },
  activeLabel: {
    color: colors.appTheme,
    fontWeight: "600",
  },
});
