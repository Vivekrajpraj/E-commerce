import { horizontalScale, verticalScale } from "@/utils/metrices";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  DimensionValue,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CommonHeaderProps {
  leftComponentType?: "image" | "text" | "logo" | "back";
  leftImage?: any;
  leftImageStyle?: any;
  onLeftPress?: () => void;
  title?: string;
  mainTitle?: string;
  titleColor?: string;
  app1?: string;
  app2?: string;
  width?: DimensionValue;
  backgroundColor?: string;
  rightImageStyle?: any;
  showHamburgerMenu?: boolean;
  onHamburgerPress?: () => void;
  showBackArrow?: boolean;
  onBackPress?: () => void;
  rightImages?: {
    image: any;
    text?: string;
    backgroundColor: string;
    borderRadius: number;
    onPress?: () => void;
    imageStyle?: any;
  }[];
}

const CommonHeader: React.FC<CommonHeaderProps> = ({
  leftComponentType = "text",
  leftImage,
  leftImageStyle,
  rightImageStyle,
  onLeftPress,
  width = "100%",
  title,
  mainTitle,
  titleColor = "#000000",
  app1,
  app2,
  showHamburgerMenu = false,
  onHamburgerPress,
  showBackArrow = false,
  onBackPress,
  rightImages = [],
  backgroundColor = "transparant",
}) => {
  const router = useRouter();

  return (
    <View style={[styles.headerContainer, { backgroundColor, width }]}>
      {/* Left Section */}
      <View style={styles.leftContainer}>
        {showBackArrow ? (
          <TouchableOpacity
            onPress={onBackPress || (() => router.back())}
            style={styles.backArrowContainer}
          >
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
        ) : leftComponentType === "image" && leftImage ? (
          <TouchableOpacity
            onPress={onLeftPress ? onLeftPress : () => router.push("/(tabs)")}
            style={styles.leftImageContainer}
          >
            <Image
              source={leftImage}
              style={[styles.leftImage, leftImageStyle]}
            />
          </TouchableOpacity>
        ) : leftComponentType === "logo" && leftImage ? (
          <View style={styles.logoWithTextContainer}>
            <TouchableOpacity
              onPress={onLeftPress}
              style={styles.logoContainer}
            >
              <Image
                source={leftImage}
                style={[styles.logoImage, leftImageStyle]}
              />
            </TouchableOpacity>
            <Text
              style={[
                styles.logoText,
                {
                  color: "#0a7ea4",
                  fontWeight: "bold",
                  fontSize: 24,
                  fontFamily: "Quicksand_Bold",
                },
              ]}
            >
              {mainTitle}
            </Text>
          </View>
        ) : (
          <View style={styles.textContainer}>
            <Text style={styles.drawerTitleBlack}>{app1}</Text>
            <Text style={styles.drawerTitle}>{app2}</Text>
          </View>
        )}
      </View>

      {/* Centered Title */}
      {title && (
        <View style={styles.titleContainer}>
          <Text style={[styles.headerTitle, { color: titleColor }]}>
            {title}
          </Text>
        </View>
      )}

      {/* Right Images */}
      <View style={styles.rightImagesContainer}>
        {showHamburgerMenu ? (
          <TouchableOpacity
            onPress={onHamburgerPress}
            style={styles.hamburgerContainer}
          >
            <Ionicons name="menu" size={30} color="#000" />
          </TouchableOpacity>
        ) : (
          rightImages.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={
                item.onPress || (() => console.log("Right image pressed"))
              }
              style={[
                styles.rightImageWrapper,
                rightImageStyle,
                {
                  backgroundColor: item.backgroundColor,
                  borderRadius: item.borderRadius,
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: item.text ? horizontalScale(2) : 0,
                },
              ]}
            >
              <View style={{ flexDirection: "row" }}>
                <Image source={item.image} style={[styles.rightImage]} />
                {item.text && (
                  <Text style={styles.rightImageText}>{item.text}</Text>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(10),
    paddingHorizontal: horizontalScale(16),
    backgroundColor: "transparant",
    // marginTop: verticalScale(20),
    width: "100%",
  },
  leftContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  textContainer: {
    flexDirection: "row",
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#E61C18",
    marginLeft: horizontalScale(2),
    fontFamily: "Quicksand_SemiBold",
  },
  drawerTitleBlack: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000000",
    fontFamily: "Quicksand_SemiBold",
  },
  leftImageContainer: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  leftImage: {
    width: 35,
    height: 35,
    objectFit: "contain",
  },
  backArrowContainer: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  logoImage: {
    width: 40,
    height: 40,
    objectFit: "contain",
  },
  logoWithTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    // width: "100%", // Removed to fix hamburger menu position
  },
  logoText: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000000",
    marginLeft: horizontalScale(8),
    fontFamily: "Quicksand_SemiBold",
  },
  titleContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: "none",
    marginRight: horizontalScale(25),
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: "Quicksand_SemiBold",
    textAlign: "center",
    fontWeight: "700",
  },
  rightImagesContainer: {
    flexDirection: "row",
  },
  hamburgerContainer: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: horizontalScale(10),
  },
  rightImageWrapper: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: horizontalScale(10),
  },
  rightImage: {
    width: 24,
    height: 24,
    objectFit: "contain",
  },
  rightImageText: {
    fontSize: 14,
    color: "#19B90E",
    marginLeft: horizontalScale(0),
    fontFamily: "Quicksand_SemiBold",
  },
});

export default CommonHeader;
