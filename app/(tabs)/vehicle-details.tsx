import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function DetailsScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#F3F7FF" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={require("../../assets/images/car1.jpg")}
            style={styles.mainImage}
          />

          {/* Back Button */}
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#333" />
          </Pressable>

          {/* Favorite */}
          <Pressable style={styles.favBtn}>
            <Ionicons name="heart-outline" size={28} color="#333" />
          </Pressable>

          {/* Price Tag */}
          <View style={styles.priceTag}>
            <Text style={styles.priceText}>Rs. 7,500/day</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.rowBetween}>
            <Text style={styles.title}>Toyota Aqua 2017</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={16} color="#f1c40f" />
              <Text style={styles.ratingText}>4.6</Text>
            </View>
          </View>

          {/* Location */}
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color="#EE4E4E" />
            <Text style={styles.locationText}>Colombo 07</Text>
          </View>

          {/* Features */}
          <View style={styles.featuresRow}>
            {[
              { icon: "snow-outline", label: "Aircon" },
              { icon: "settings-outline", label: "Automatic" },
              { icon: "car-outline", label: "5 Seats" },
              { icon: "flash-outline", label: "Hybrid" },
            ].map((item, i) => (
              <View key={i} style={styles.featureBox}>
                <Ionicons name={item.icon as any} size={26} color="#1E90FF" />
                <Text style={styles.featureLabel}>{item.label}</Text>
              </View>
            ))}
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>Description</Text>

          <View style={styles.descriptionBox}>
            <Text style={styles.descriptionText}>
              Comfortable and fuel-efficient hybrid car ideal for long trips
              around Sri Lanka. Well maintained with clean interior and smooth
              driving experience.
            </Text>
          </View>

          {/* Contact Button */}
          <Pressable
            style={styles.contactBtn}
            onPress={() => {
              // navigate to the contact owner screen in tabs
              router.push("/(tabs)/contact-owner");
            }}
          >
            <Text style={styles.contactText}>View Contact Details</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  imageWrapper: {
    width: "100%",
    height: 280,
    position: "relative",
  },
  mainImage: {
    width: "100%",
    height: "110%",
  },
  backBtn: {
    position: "absolute",
    top: 40,
    left: 20,
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 30,
    elevation: 5,
  },
  favBtn: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 30,
    elevation: 5,
  },
  priceTag: {
    position: "absolute",
    bottom: -40,
    right: 20,
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 14,
    elevation: 6,
  },
  priceText: {
    color: "#1E90FF",
    fontSize: 16,
    fontWeight: "700",
  },
  content: {
    padding: 20,
    paddingTop: 55,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#f1c40f",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
  },
  locationText: {
    color: "#555",
    fontSize: 15,
  },
  featuresRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
  featureBox: {
    backgroundColor: "#fff",
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featureLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },
  sectionTitle: {
    marginTop: 26,
    fontSize: 18,
    fontWeight: "700",
  },
  descriptionBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.001,
    shadowRadius: 4,
  },
  descriptionText: {
    color: "#444",
    fontSize: 14,
    lineHeight: 20,
  },
  contactBtn: {
    backgroundColor: "#1E90FF",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 26,
  },
  contactText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 17,
    fontWeight: "700",
  },
});
