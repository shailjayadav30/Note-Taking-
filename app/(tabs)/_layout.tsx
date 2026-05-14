import EditorHeader from "@/components/EditorHeader";
import Header from "@/components/Header";
import { useTheme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { View } from "react-native";
export default function Tabscreen() {
  const { theme } = useTheme();
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: true,
        tabBarActiveTintColor: theme.tabActive,
        tabBarInactiveTintColor: theme.tabInactive,
        tabBarStyle: {
          height: 72,
          borderRadius: 24,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          header: () => <Header />,
          title: "Notes",
          tabBarIcon: ({ color, size }) => (
            <View
              style={{                      
                height:30,
                borderRadius: 20,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons
                name="document-text-outline"
                color={color}
                size={size}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="editor"
        options={{
          header: () => <EditorHeader />,
          title: "Editor",
          tabBarIcon: ({ color, size }) => (
             <View
              style={{                      
                height:30,
                borderRadius: 20,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons
                name="document-text-outline"
                color={color}
                size={size}
              />
          
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
