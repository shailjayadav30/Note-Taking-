import { StyleSheet, TextInput, View } from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme/ThemeProvider";

const InputBox = ({ placeholder }: any) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.inputBg, borderColor: theme.border },
      ]}
    >
      <Ionicons name="search-outline" color={theme.text} size={20} />
      <TextInput
        style={[styles.input, { backgroundColor: theme.inputBg }]}
        placeholder={placeholder}
        placeholderTextColor={theme.placeholder}
      />
    </View>
  );
};

export default InputBox;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 999,
    height: 58,
    paddingHorizontal: 20,
    borderWidth: 1,
    gap: 12,
  },
  input: {
    fontSize: 17,
    flex: 1,
  },
});
