import CommonHeader from "@/components/common-header";
import Sidebar from "@/components/Sidebar";
import { useSidebar } from "@/hooks/useSidebar";
import colors from "@/utils/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DIETReportsScreen() {
  const { isVisible, toggleSidebar, closeSidebar } = useSidebar();
  const router = useRouter();

  const handleHamburgerPress = () => {
    toggleSidebar();
  };

  const handleBackPress = () => {
    router.back();
  };

  const handleMenuItemPress = (menuItem: string) => {
    // console.log("Menu item pressed:", menuItem);
  };

  const handleReportPress = (report: any) => {
    // console.log("Report pressed:", report.title);
    router.push(report.route);
  };

  const reportdata = [
    {
      id: 1,
      title: "Upcoming Training",
      route: "User-Panel-Pages/training-management/upcoming-training",
    },
    {
      id: 2,
      title: "Ongoing Training",
      route: "User-Panel-Pages/training-management/ongoing-training",
    },
    {
      id: 3,
      title: "Completed Training",
      route: "User-Panel-Pages/training-management/completed-training",
    },
    {
      id: 5,
      title: "All Training",
      route: "User-Panel-Pages/training-management/all-training",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <CommonHeader
        title="Trainer Management"
        onLeftPress={handleHamburgerPress}
        showBackArrow={true}
        onBackPress={handleBackPress}
      />

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Analytics Overview</Text>
          <Text style={styles.subtitle}>View and analyze your Trainers</Text>

          {/* Reports List */}
          {reportdata.map((report) => (
            <TouchableOpacity
              key={report.id}
              style={styles.reportCard}
              onPress={() => handleReportPress(report)}
            >
              <View style={styles.cardContent}>
                <Text style={styles.reportTitle}>{report.title}</Text>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={colors.placeholderText}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Sidebar */}
      <Sidebar
        isVisible={isVisible}
        onClose={closeSidebar}
        onMenuItemPress={handleMenuItemPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.appTheme,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.placeholderText,
    marginBottom: 30,
  },
  reportCard: {
    backgroundColor: colors.appWhite,
    padding: 20,
    borderRadius: 12,
    marginBottom: 10,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: "400",
    color: colors.appBlack,
    flex: 1,
  },
  reportSubtitle: {
    fontSize: 14,
    color: colors.placeholderText,
  },
});
