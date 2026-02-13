import { router } from "expo-router";
import LottieView from "lottie-react-native";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";

export default function Index() {
  useEffect(() => {
    const t = setTimeout(() => {
      router.replace("/onboarding"); // must match your onboarding route folder
    }, 1800);

    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <LottieView
        source={require("../assets/animations/splash.json")}
        autoPlay
        loop={false}
        style={styles.animation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#05070A",
    alignItems: "center",
    justifyContent: "center",
  },
  animation: {
    width: 220,
    height: 220,
  },
});
