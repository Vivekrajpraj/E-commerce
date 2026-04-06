import { horizontalScale, verticalScale } from "@/utils/metrices";
import React from "react";
import {
  DimensionValue,
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
} from "react-native";

interface SimpleInputProps {
  placeholder: string;
  value: string | undefined;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: TextInputProps["keyboardType"];
  width?: DimensionValue;
  height?: number;
  style?: TextStyle;
  editable?: boolean;
  maxLength?: number;
}

const SimpleInput: React.FC<SimpleInputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = "default",
  width = "100%",
  height = 53,
  style = {},
  maxLength,
  editable,
}) => {
  return (
    <View style={[styles.container, { width }]}>
      <TextInput
        style={[styles.input, style, { height }]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        placeholderTextColor="#999"
        maxLength={maxLength}
        editable={editable !== undefined ? editable : true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: verticalScale(5),
    width: "100%",
  },
  input: {
    paddingHorizontal: horizontalScale(10),
    borderColor: "#DBDBDB",
    borderWidth: 1,
    fontSize: 16,
    color: "#000000",
    borderRadius: 4,
  },
});

export default SimpleInput;
