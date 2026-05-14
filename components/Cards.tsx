import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";

const Cards = ({ type, time, title, desc }: any) => {
  const { theme } = useTheme();
  return (
    <Pressable
      style={[
        styles.container,
        { backgroundColor: theme.card, borderColor: theme.border },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.type,
            { backgroundColor: theme.buttonSecondary, color: theme.btnSecText },
          ]}
        >
          {type}
        </Text>
        <Text style={styles.time}>{time}</Text>
      </View>
      <Text style={[styles.title, { color: theme.headingText }]}>{title}</Text>
      <Text style={[styles.desc, { color: theme.subText }]}>{desc}</Text>
      <Pressable style={styles.readContainer}>
        <Text style={[styles.continue, { color: theme.text }]}>
          Continue reading{" "}
        </Text>
        <Ionicons
          name="arrow-forward-outline"
          style={{ paddingTop: 4 }}
          color={theme.text}
          size={20}
        />
      </Pressable>
    </Pressable>
  );
};

export default Cards;

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 6,
    borderWidth: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  type: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 15,
    overflow: "hidden",
    fontWeight: "500",
  },
  time: {
    fontSize: 15,
    color: "#6E6E6E",
  },
  typeWork: {
    backgroundColor: "transparent",
    color: "#6E6E6E",
    borderWidth: 1,
    borderColor: "#D6CFC7",
  },
  title: {
    fontSize: 24,
    fontWeight: "500",
    lineHeight: 26,
    color: "#2B2B2B",
  },
  desc: {
    color: "#6E6E6E",
    fontSize: 14,
    lineHeight: 20,
  },
  readContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  continue: {
    fontSize: 14,
    fontWeight: 500,
  },
});
