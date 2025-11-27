import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
const logo = require("../assets/images/logo2.png");

import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SplashScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/Splash.png")}
      resizeMode="cover"
      style={styles.bg}
    >
      <View style={styles.overlay} />

      <View style={styles.centerContent}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.title}>RideLanka</Text>
        <Text style={styles.subtitle}>Plan your next Ride in Sri Lanka</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/(tabs)/home")}
      >
        <Ionicons name="paper-plane-outline" size={22} color="#000" />
        <Text style={styles.buttonText}>Explore Now</Text>
        <Ionicons name="arrow-forward-outline" size={22} color="#000" />
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: "space-between",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    marginBottom: -18,
  },

  centerContent: {
    marginTop: 120,
    alignItems: "center",
  },
  title: {
    fontSize: 42,
    fontWeight: "700",
    color: "#fff",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginTop: 8,
  },
  line: {
    width: 130,
    height: 1,
    backgroundColor: "#fff",
    marginTop: 6,
  },
  button: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.7)",
    marginBottom: 50,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 40,
    alignItems: "center",
    alignSelf: "center",
    gap: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
  },
});
