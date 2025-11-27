import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ContactOwnerScreen() {
  const router = useRouter();

  const phoneNumber = "0712345678";

  const handleCall = () => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleWhatsApp = () => {
    Linking.openURL(`https://wa.me/94${phoneNumber.slice(1)}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="#000" />
        </TouchableOpacity>

        <Text style={styles.title}>Contact Owner</Text>
      </View>

      <Text style={styles.subTitle}>Connect with the vehicle owner</Text>

      {/* Owner Card */}
      <View style={styles.ownerCard}>
        <Image
          source={require("../../assets/images/user.png")}
          style={styles.ownerImg}
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.ownerName}>John Fernandaz</Text>
          <Text style={styles.ownerPhone}>071 234 5678</Text>
          <Text style={styles.verified}>Verified Owner</Text>
        </View>

        <View style={styles.onlineDot} />
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.callBtn} onPress={handleCall}>
          <Ionicons name="call" size={18} color="#fff" />
          <Text style={styles.callText}>Call Now</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.waBtn} onPress={handleWhatsApp}>
          <Ionicons name="logo-whatsapp" size={22} color="#25D366" />
          <Text style={styles.waText}>WhatsApp</Text>
        </TouchableOpacity>
      </View>

      {/* Pickup Location */}
      <Text style={styles.sectionTitle}>Pickup Location</Text>

      <Image
        source={require("../../assets/images/map.png")}
        style={styles.mapImg}
      />

      {/* Notes */}
      <Text style={styles.sectionTitle}>Owner Notes</Text>

      <View style={styles.notesBox}>
        <Text style={styles.notesText}>
          Vehicle available from 8AM–8PM. Please call before arrival.
        </Text>
      </View>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#F6F8FB",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
    marginTop: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
  },

  subTitle: {
    fontSize: 14,
    color: "#6A6A6A",
    marginBottom: 18,
  },

  ownerCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    marginBottom: 15,
  },

  ownerImg: {
    width: 55,
    height: 55,
    borderRadius: 27,
  },

  ownerName: {
    fontSize: 17,
    fontWeight: "700",
  },

  ownerPhone: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },

  verified: {
    fontSize: 13,
    marginTop: 4,
    color: "#27B458",
    fontWeight: "600",
  },

  onlineDot: {
    width: 10,
    height: 10,
    backgroundColor: "#27B458",
    borderRadius: 12,
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 25,
  },

  callBtn: {
    flex: 1,
    backgroundColor: "#2D6CE5",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },

  callText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },

  waBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: "#25D366",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },

  waText: {
    color: "#25D366",
    fontSize: 15,
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 10,
  },

  mapImg: {
    width: "100%",
    height: 280,
    borderRadius: 15,
    marginBottom: 20,
  },

  notesBox: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },

  notesText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
});
