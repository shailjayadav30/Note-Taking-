import Editor from "@/components/Editor";
import { useTheme } from "@/theme/ThemeProvider";
import React from "react";
import { ImageBackground, StatusBar, StyleSheet, View } from "react-native";
const EditorContainer = () => {
  const { currentTheme } = useTheme();
  console.log("isdark", currentTheme);
  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      {currentTheme === "light" && (
        <>
          <ImageBackground
            resizeMode="cover"
            style={styles.bgImage}
            source={require("../../assets/images/editorLightBg.png")}
          >
            <View style={styles.content}>
              <Editor />
            </View>
          </ImageBackground>
        </>
      )}
      {currentTheme === "dark" && (
        <>
          <ImageBackground
            resizeMode="cover"
            style={styles.bgImage}
            source={require("../../assets/images/editorDarkBg.png")}
          >
            <View style={styles.content}>
              <Editor />
            </View>
          </ImageBackground>
        </>
      )}
    </View>
  );
};

export default EditorContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgImage: {
    height: "100%",
    width: "100%",
  },
  image: {
    height: 200,
    width: "100%",
    justifyContent: "flex-end",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 160,
  },
  headerBtnContainer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerBtn: {
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderWidth: 1,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderColor: "rgba(255,255,255,0.35)",
  },
  btnText: {
    fontSize: 12,
    letterSpacing: 1,
    color: "#2B2B2B",
  },
  content: {
    flex: 1,
    marginTop: -10,
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 40,
    fontWeight: "300",
    color: "#2B2B2B",
  },
});
