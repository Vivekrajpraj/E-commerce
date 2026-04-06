import { IconSymbol } from "@/components/ui/IconSymbol";
import { horizontalScale, verticalScale } from "@/utils/metrices";
import React, { useState } from "react";
import {
  DimensionValue,
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

interface CommonInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: TextInputProps["keyboardType"];
  width?: DimensionValue;
  height?: number;
  showPasswordToggle?: boolean;
}

const CommonInput: React.FC<CommonInputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = "default",
  width = "100%",
  height = 53,
  showPasswordToggle = false,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const isSecureEntry = showPasswordToggle
    ? !isPasswordVisible
    : secureTextEntry;

  return (
    <View style={[styles.container, { width }]}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.input,
            { width: showPasswordToggle ? "90%" : "100%", height },
          ]}
          placeholder={placeholder}
          value={value || ""}
          onChangeText={onChangeText}
          secureTextEntry={isSecureEntry}
          keyboardType={keyboardType}
          placeholderTextColor="#999"
        />
        {showPasswordToggle && (
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={togglePasswordVisibility}
            activeOpacity={0.7}
          >
            <IconSymbol
              name={isPasswordVisible ? "eye.slash" : "eye"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: verticalScale(5),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#808080",
    borderBottomWidth: 0.99,
  },
  input: {
    paddingHorizontal: horizontalScale(0),
    fontSize: 16,
    color: "#000000",
    flex: 1,
  },
  eyeButton: {
    padding: 5,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default CommonInput;
