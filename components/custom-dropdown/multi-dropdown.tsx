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

interface MultiDropdownProps {
  label?: string;
  placeholder?: string;
  options: DropdownOption[];
  values: string[];
  onChange: (values: string[]) => void;
  error?: string;
  modalTitle?: string;
}

const MultiDropdown = ({
  label,
  placeholder = "Select Option",
  options,
  values,
  onChange,
  error,
  modalTitle = "Select Options",
}: MultiDropdownProps) => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>(values);
  const [hasInteracted, setHasInteracted] = useState(false);

  const displayText =
    selectedValues.length === 0
      ? placeholder
      : options
          .filter((option) => selectedValues.includes(option.value))
          .map((option) => option.label)
          .join(", ");
  const isPlaceholder = selectedValues.length === 0;

  const handleSelect = (value: string) => {
    setSelectedValues((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const handleDone = () => {
    onChange(selectedValues);
    setHasInteracted(true);
    setDropdownVisible(false);
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.labelText}>{label}</Text>}
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => {
          setDropdownVisible(true);
          setHasInteracted(false);
        }}
      >
        <Text
          style={[
            styles.dropdownButtonText,
            isPlaceholder && styles.placeholderText,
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
              {options.map((option, index) => {
                const checked = selectedValues.includes(option.value);
                return (
                  <TouchableOpacity
                    key={index}
                    style={styles.optionItem}
                    onPress={() => handleSelect(option.value)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        checked && hasInteracted && styles.selectedOptionText,
                        { fontFamily: "Quicksand_SemiBold" },
                      ]}
                    >
                      {option.label}
                    </Text>
                    {checked && hasInteracted && (
                      <Feather name="check" size={20} color="#0a7ea4" />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
              <Text style={styles.doneButtonText}>Done</Text>
            </TouchableOpacity>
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
  },
  selectedOptionText: {
    color: "#0a7ea4",
    fontWeight: "bold",
  },
  doneButton: {
    backgroundColor: "#308e87",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    margin: 15,
  },
  doneButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "Quicksand_SemiBold",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    fontFamily: "Quicksand_SemiBold",
    marginTop: 4,
  },
});

export default MultiDropdown;
