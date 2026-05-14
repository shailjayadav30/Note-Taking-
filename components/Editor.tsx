import { useTheme } from "@/theme/ThemeProvider";
import React, { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
  Text,
  StatusBar,
} from "react-native";
import {
  actions,
  RichEditor,
  RichToolbar,
} from "react-native-pell-rich-editor";

const TOOLBAR_ACTIONS = [
  actions.setBold,
  actions.setItalic,
  actions.setUnderline,
  actions.setStrikethrough,
  actions.insertBulletsList,
  actions.insertOrderedList,
  actions.insertLink,
  actions.undo,
  actions.redo,
];

const Editor = () => {
  const { theme } = useTheme();
  const richText = useRef<any>(null);
  const [wordCount, setWordCount] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (html: string) => {
    const plainText = html.replace(/<[^>]*>/g, "").trim();
    const words = plainText ? plainText.split(/\s+/).length : 0;
    setWordCount(words);
    console.log("HTML Content:", html);
  };

  return (
    <View style={[styles.root]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.editorbg} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View
          style={[
            styles.editorCard,
            { backgroundColor: theme.editorBg },
            isFocused && styles.editorCardFocused,
          ]}
        >
          <View style={[styles.toolbarContainer]}>
            <View style={styles.toolbarInner}>
              <RichToolbar
                editor={richText}
                actions={TOOLBAR_ACTIONS}
                style={styles.toolbar}
                flatContainerStyle={styles.toolbarFlat}
                selectedIconTint={theme.text}
                disabledIconTint={theme.tabInactive}
                iconTint={theme.tabActive}
                iconSize={21}
              />
            </View>

            <View style={styles.toolbarSafeArea} />
          </View>
          <RichEditor
            ref={richText}
            placeholder="Begin writing…"
            initialHeight={420}
            style={styles.editor}
            editorStyle={{
              backgroundColor: theme.editorBg,
              color: theme.editorText,
              placeholderColor: "#A26673",
              contentCSSText: `
                font-size: 17px;
                line-height: 32px;
                padding: 24px 22px 24px 22px;
                font-family: 'Georgia', 'Times New Roman', serif;
                letter-spacing: 0.1px;
                caret-color: #A26673;
              `,
            }}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <View
            style={[
              styles.editorFooter,
              { backgroundColor: theme.editorFooter },
            ]}
          >
            <View style={styles.footerLeft}>
              <View
                style={[
                  styles.dotIndicator,
                  { backgroundColor: theme.accent, borderRadius: 999 },
                ]}
              />
              <Text style={styles.footerLabel}>Rich Text</Text>
            </View>
            <Text style={styles.wordCount}>
              {wordCount} {wordCount === 1 ? "word" : "words"}
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Editor;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    marginTop: 30,
  },
  flex: {
    flex: 1,
  },

  editorCard: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#E8DDD3",
    shadowColor: "#7C5C45",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  editorCardFocused: {
    borderColor: "#D8B0B4",
    shadowOpacity: 0.19,
  },

  editor: {
    flex: 1,
  },

  editorFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#EDE4DA",
  },
  footerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dotIndicator: {
    width: 6,
    height: 6,
  },
  footerLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#9B8679",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  wordCount: {
    fontSize: 12,
    color: "#9B8679",
    fontWeight: "400",
    fontStyle: "italic",
  },

  toolbarContainer: {
    marginTop: 20,
  },
  toolbarInner: {
    marginHorizontal: 16,
    backgroundColor: "#FDFAF5",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#FFD9DF",
    overflow: "hidden",
    shadowColor: "#7C5C45",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  toolbar: {
    backgroundColor: "transparent",
    height: 52,
  },
  toolbarFlat: {
    paddingHorizontal: 4,
    gap: 2,
  },
  toolbarSafeArea: {
    height: Platform.OS === "ios" ? 28 : 12,
  },
});
