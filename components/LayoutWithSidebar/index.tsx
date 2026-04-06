import CommonHeader from "@/components/common-header";
import Sidebar from "@/components/Sidebar";
import { useSidebar } from "@/hooks/useSidebar";
import React from "react";
import { StyleSheet, View } from "react-native";

interface LayoutWithSidebarProps {
  children: React.ReactNode;
  headerProps?: any;
}

const LayoutWithSidebar: React.FC<LayoutWithSidebarProps> = ({
  children,
  headerProps = {},
}) => {
  const { isVisible, toggleSidebar, closeSidebar } = useSidebar();

  const handleMenuItemPress = (menuItem: string) => {
    // console.log(`Menu item pressed: ${menuItem}`);
    // Handle navigation or other actions based on the menu item
    // You can implement routing logic here

    switch (menuItem) {
      case "dashboard":
        // Navigate to dashboard
        break;
      case "masters":
        // Navigate to masters
        break;
      case "diet-registration":
        // Navigate to DIET registration
        break;
      case "participant":
        // Navigate to participant
        break;
      case "registration":
        // Navigate to registration
        break;
      case "training-management":
        // Navigate to training management
        break;
      case "master-trainer":
        // Navigate to master trainer
        break;
      case "others-training":
        // Navigate to others training
        break;
      case "notice":
        // Navigate to notice
        break;
      case "reports":
        // Navigate to reports
        break;
      case "logout":
        // Handle logout
        break;
      default:
        break;
    }
  };

  return (
    <View style={styles.container}>
      <CommonHeader
        {...headerProps}
        showHamburgerMenu={true}
        onHamburgerPress={toggleSidebar}
      />

      <View style={styles.content}>{children}</View>

      <Sidebar
        isVisible={isVisible}
        onClose={closeSidebar}
        onMenuItemPress={handleMenuItemPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
  },
});

export default LayoutWithSidebar;
