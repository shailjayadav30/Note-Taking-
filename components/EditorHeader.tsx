import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useTheme } from "@/theme/ThemeProvider";

const EditorHeader = () => {
  const {theme}=useTheme()
  return (
    <View style={[styles.container,{backgroundColor:theme.headerBg}]}>
      <View style={styles.left}>
        <Pressable onPress={()=>router.back()}>

        <Ionicons name="arrow-back-outline" size={26} color={theme.text} />
        </Pressable>
        <Text style={[styles.leftText,{color:theme.text}]}>My Notes</Text>
      </View>
      <View style={styles.right}>
        <Ionicons name="share-social-outline" size={26} color={theme.text} />
        <Text style={[styles.rightText,{backgroundColor:theme.buttonShare,color:theme.shareText}]}>Share</Text>
      </View>
    </View>
  );
};

export default EditorHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal:20,
    paddingVertical:12,
    marginTop:32
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap:10
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap:10
  },
  rightText: {
    fontSize: 16,
    fontWeight: "400",
    color: "white",
    backgroundColor: "#86CC1B",
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 999,
  },
  leftText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#2B2B2B",
  },
});
