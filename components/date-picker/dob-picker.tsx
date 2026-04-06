import { horizontalScale, verticalScale } from "@/utils/metrices";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useEffect, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface DOBPickerProps {
  label: string;
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
  errorMessage?: string;
  value?: Date | null;
  onChange?: (event: any, selectedDate?: Date) => void;
  placeholder?: string;
  minAge?: number; // Minimum age in years (default 18)
  maxAge?: number; // Maximum age in years (default 100)
}

const DOBPicker: React.FC<DOBPickerProps> = ({
  label,
  containerStyle,
  labelStyle,
  errorMessage,
  value,
  onChange,
  placeholder = "Select date of birth",
  minAge = 18,
  maxAge = 100,
}) => {
  // Helper functions - define before useState
  function getDefaultDate(minAge: number): Date {
    const today = new Date();
    today.setFullYear(today.getFullYear() - minAge);
    return today;
  }

  // Calculate maximum date (minAge years ago from today)
  const getMaximumDate = (): Date => {
    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() - minAge);
    return maxDate;
  };

  // Calculate minimum date (maxAge years ago from today)
  const getMinimumDate = (): Date => {
    const minDate = new Date();
    minDate.setFullYear(minDate.getFullYear() - maxAge);
    return minDate;
  };

  const [show, setShow] = useState(false);
  const [date, setDate] = useState(value || getDefaultDate(minAge));
  const [dateSelected, setDateSelected] = useState(!!value);

  // Update date state when value prop changes (e.g., during autofill)
  useEffect(() => {
    if (value) {
      setDate(value);
      setDateSelected(true);
    }
  }, [value]);

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === "ios");
    setDate(currentDate);
    setDateSelected(true);
    if (onChange) {
      onChange(event, currentDate);
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
      <TouchableOpacity style={[styles.input]} onPress={() => setShow(true)}>
        <Text style={{ color: dateSelected ? "#000" : "#999" }}>
          {dateSelected ? formatDate(date) : placeholder}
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
          maximumDate={getMaximumDate()}
          minimumDate={getMinimumDate()}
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

export default DOBPicker;
