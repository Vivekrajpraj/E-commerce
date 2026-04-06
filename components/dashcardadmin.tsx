import { horizontalScale, verticalScale } from "@/utils/metrices";
import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

/**
 * DashCard Component
 * @param {Object} props - Component props
 * @param {any} props.image - Image source for the center image (optional if icon is provided)
 * @param {string} props.icon - Icon name for Ionicons (optional if image is provided)
 * @param {string} props.iconColor - Color for the icon
 * @param {number} props.iconSize - Size for the icon
 * @param {Object} props.imageStyle - Custom styles for the image
 * @param {string} props.title - Title text to display below the count
 * @param {string|number} props.count - Count value to display at the top (large and prominent)
 * @param {string} props.titleColor - Color for the title text
 * @param {string} props.countColor - Color for the count text
 * @param {string} props.backgroundColor - Background color of the card
 * @param {string} props.borderColor - Border color of the card
 * @param {number} props.borderWidth - Border width of the card
 * @param {number} props.borderRadius - Border radius of the card
 * @param {string|number} props.width - Width of the card
 * @param {string|number} props.height - Height of the card
 * @param {Function} props.onPress - Function to call when card is pressed
 * @param {string} props.shadowColor - Shadow color for the card
 * @param {number} props.shadowOpacity - Shadow opacity
 * @param {number} props.shadowRadius - Shadow radius
 * @param {number} props.elevation - Elevation for Android shadow
 */
const DashCard = ({
  image,
  icon,
  iconColor = "#666666",
  iconSize = horizontalScale(40),
  imageStyle,
  title,
  count,
  titleColor = "#000000",
  countColor = "#666666",
  backgroundColor = "#FFFFFF",
  borderColor = "#E0E0E0",
  borderWidth = 0,
  borderRadius = 12,
  width = horizontalScale(150),
  height = verticalScale(140),
  onPress,
  shadowColor = "#000",
  shadowOpacity = 0.1,
  shadowRadius = 4,
  elevation = 3,
}) => {
  const cardStyles = [
    styles.cardContainer,
    {
      backgroundColor,
      borderColor,
      borderWidth,
      borderRadius,
      width,
      height,
      shadowColor,
      shadowOpacity,
      shadowRadius,
      elevation,
      shadowOffset: {
        width: 0,
        height: 2,
      },
    },
  ];

  const user = useSelector((state) => state.auth.user);

  const CardContent = (
    <View style={cardStyles}>
      {/* Center Icon or Image */}
      <View style={styles.imageContainer}>
        {icon ? (
          <Ionicons name={icon} size={iconSize} color={iconColor} />
        ) : image ? (
          <Image
            source={image}
            style={[styles.centerImage, imageStyle]}
            resizeMode="contain"
          />
        ) : null}
      </View>

      {/* Bottom Section with Title and Count */}
      <View style={styles.bottomSection}>
        <Text
          style={[styles.titleText, { color: titleColor }]}
          numberOfLines={2}
        >
          {title}
        </Text>
        <Text
          style={[styles.countText, { color: countColor }]}
          numberOfLines={1}
        >
          {count}
        </Text>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {CardContent}
      </TouchableOpacity>
    );
  }

  return CardContent;
};

const styles = StyleSheet.create({
  cardContainer: {
    alignItems: "center",
    padding: horizontalScale(16),
  },
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: verticalScale(60),
    marginBottom: verticalScale(8),
  },
  centerImage: {
    width: horizontalScale(40),
    height: horizontalScale(40),
    maxWidth: "100%",
    maxHeight: "100%",
  },
  bottomSection: {
    width: "100%",
    alignItems: "center",
    paddingTop: verticalScale(8),
  },
  titleText: {
    fontSize: 12,
    fontWeight: "500",
    fontFamily: "Quicksand_SemiBold",
    textAlign: "center",
    marginTop: verticalScale(6),
    lineHeight: verticalScale(16),
  },
  countText: {
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "Quicksand_Bold",
    textAlign: "center",
  },
});

export default DashCard;
