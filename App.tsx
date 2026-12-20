import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { MainScreen } from "./src/screens/MainScreen";
import { styles } from "./src/ui/components";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="dark" />
        <MainScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
