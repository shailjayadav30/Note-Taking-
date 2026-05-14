import React, {
  createContext,
  useContext,
  useState,
} from "react";

import { useColorScheme } from "react-native";

import {
  lightTheme,
  darkTheme,
} from "./colors";

const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({
  children,
}: any) => {
  const systemTheme = useColorScheme();

  const [manualTheme, setManualTheme] =
    useState<"light" | "dark" | null>(null);

  const currentTheme =
    manualTheme || systemTheme || "light";

  const theme =
    currentTheme === "dark"
      ? darkTheme
      : lightTheme;

  const toggleTheme = () => {
    setManualTheme((prev) =>
      prev === "dark" ? "light" : "dark"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        currentTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () =>
  useContext(ThemeContext);