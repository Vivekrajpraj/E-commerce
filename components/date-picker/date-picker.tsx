import { horizontalScale, verticalScale } from "@/utils/metrices";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface DatePickerProps {
  label: string;
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
  errorMessage?: string;
  value?: Date | null;
  onChange?: (event: any, selectedDate?: Date) => void;
  placeholder?: string;
  showDefaultDate?: boolean;
  minimumDate?: Date;
  maximumDate?: Date;
}

const DatePicker: React.FC<DatePickerProps> = ({
  label,
  containerStyle,
  labelStyle,
  errorMessage,
  value,
  onChange,
  placeholder = "Select a date",
  showDefaultDate = false,
  minimumDate,
  maximumDate,
}) => {
  const [show, setShow] = useState(false);
  const [date, setDate] = useState(value || new Date());
  const [dateSelected, setDateSelected] = useState(!!value);

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === "ios");
    setDate(currentDate);
    setDateSelected(true);
    if (onChange) {
      onChange(event, currentDate);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
      <TouchableOpacity style={[styles.input]} onPress={() => setShow(true)}>
        <Text style={{ color: dateSelected ? "#000" : "#999" }}>
          {dateSelected ? date.toLocaleDateString() : placeholder}
        </Text>
        <Ionicons
          name="calendar-outline"
          size={25}
          color="gray"
          style={styles.icon}
        />
      </TouchableOpacity>
      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChangeDate}
          minimumDate={minimumDate || new Date()}
          maximumDate={maximumDate}
        />
      )}
      {errorMessage ? (
        <Text style={styles.errorText}>{errorMessage}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(10),
  },
  label: {
    color: "#308e87",
    letterSpacing: 0.5,
    fontSize: 15,
    marginBottom: verticalScale(1),
    fontFamily: "Quicksand_SemiBold",
    fontWeight: "600",
  },
  input: {
    paddingHorizontal: horizontalScale(10),
    fontSize: 18,
    color: "#000000",
    borderRadius: 4,
    marginBottom: verticalScale(10),
    borderWidth: 1,
    borderColor: "#DBDBDB",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(15),
  },
  icon: {
    width: 25,
    height: 25,
    tintColor: "gray",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: verticalScale(5),
  },
});

export default DatePicker;
