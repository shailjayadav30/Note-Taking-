import Cards from "@/components/Cards";
import InputBox from "@/components/InputBox";
import { useTheme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { FlatList, Pressable, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  const { theme, currentTheme } = useTheme();
  const notes = [
    {
      id: "1",
      type: "Personal",
      title: "Morning Thoughts",
      desc: "Today I want to focus on building cleaner UI...",
      time: "2 hours ago",
    },
    {
      id: "2",
      type: "Work",
      title: "React Native Ideas",
      desc: "Need to improve reusable component structure...",
      time: "3 hours ago",
    },
    {
      id: "3",
      type: "Work",
      title: "Design Inspiration",
      desc: "Japanese minimal UI feels calm and premium...",
      time: "4 hours ago",
    },
    {
      id: "4",
      type: "Personal",
      title: "Morning Thoughts",
      desc: "Today I want to focus on building cleaner UI...",
      time: "2 hours ago",
    },
    {
      id: "5",
      type: "Work",
      title: "React Native Ideas",
      desc: "Need to improve reusable component structure...",
      time: "3 hours ago",
    },
    {
      id: "6",
      type: "Work",
      title: "Design Inspiration",
      desc: "Japanese minimal UI feels calm and premium...",
      time: "4 hours ago",
    },
  ];
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <StatusBar hidden={true} />
      {currentTheme === "light" && (
        <>
          <LinearGradient
            colors={["#F7DCE3", "#EABABB", "#DFA4B7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.blobTop} />
          <View style={styles.blobBottom} />
        </>
      )}

      <View style={styles.searchContainer}>
        <InputBox placeholder="Search through your thoughts..." />
      </View>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Cards
            title={item.title}
            desc={item.desc}
            time={item.time}
            type={item.type}
          />
        )}
      />
      <Pressable style={[styles.fab, { backgroundColor: theme.text }]}>
        <Ionicons name="add-outline" size={26} color="white" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  blobTop: {
    position: "absolute",

    top: -120,
    right: -80,

    width: 280,
    height: 280,

    borderRadius: 999,

    backgroundColor: "rgba(255,255,255,0.18)",

    transform: [{ scale: 1.2 }],
  },

  blobBottom: {
    position: "absolute",

    bottom: -140,
    left: -100,

    width: 300,
    height: 300,

    borderRadius: 999,

    backgroundColor: "rgba(255,255,255,0.10)",
  },
  searchContainer: {
    paddingBottom: 16,
  },
  list: {
    paddingTop: 10,
    gap: 20,
  },
  fab: {
    position: "absolute",

    bottom: 2,
    right: 20,
    backgroundColor: "#86CC1B",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    height: 52,
    width: 52,
    shadowColor: "#86CC1B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    backgroundColor: "#86CC1B",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    height: 40,
    width: 40,
  },
});
