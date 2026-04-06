import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

interface DropdownOption {
  label: string;
  value: string;
}

interface CustomDropdownProps {
  label?: string;
  placeholder?: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  modalTitle?: string;
  disabled?: boolean;
}

const CustomDropdown = ({
  label,
  placeholder = "Select Option",
  options,
  value,
  onChange,
  error,
  modalTitle = "Select an Option",
  disabled = false,
}: CustomDropdownProps) => {
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const selectedOption = options.find((option) => option.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;

  return (
    <View style={styles.container}>
      {label && <Text style={styles.labelText}>{label}</Text>}
      <TouchableOpacity
        style={[
          styles.dropdownButton,
          disabled && { backgroundColor: "#f2f2f2" },
        ]}
        onPress={() => {
          if (!disabled) {
            setDropdownVisible(true);
          }
        }}
        activeOpacity={disabled ? 1 : 0.7}
      >
        <Text
          style={[
            styles.dropdownButtonText,
            { fontFamily: "Quicksand_SemiBold" },
          ]}
        >
          {displayText}
        </Text>
        <Feather name="chevron-down" size={20} color="#666" />
      </TouchableOpacity>

      <Modal
        visible={dropdownVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setDropdownVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{modalTitle}</Text>
              <TouchableOpacity onPress={() => setDropdownVisible(false)}>
                <Feather name="x" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.optionsList}>
              {options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.optionItem}
                  onPress={() => {
                    onChange(option.value);
                    setDropdownVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.optionText,
                      value === option.value && styles.selectedOptionText,
                      { fontFamily: "Quicksand_SemiBold" },
                    ]}
                  >
                    {option.label}
                  </Text>
                  {value === option.value && (
                    <Feather name="check" size={20} color="#0a7ea4" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  labelText: {
    color: "#308e87",
    letterSpacing: 0.5,
    fontSize: 15,
    marginBottom: 4,
    fontFamily: "Quicksand_SemiBold",
  },
  dropdownButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  dropdownButtonText: {
    fontSize: 16,
    color: "#333",
    flexShrink: 1,
    flexWrap: "wrap",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.7,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    fontFamily: "Quicksand_SemiBold",
  },
  optionsList: {
    maxHeight: height * 0.8,
    paddingHorizontal: 10,
    paddingBottom: 45,
  },
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
    flexShrink: 1,
    flexWrap: "wrap",
  },
  selectedOptionText: {
    color: "#0a7ea4",
    fontWeight: "bold",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    fontFamily: "Quicksand_SemiBold",
    marginTop: 4,
  },
});

export default CustomDropdown;
