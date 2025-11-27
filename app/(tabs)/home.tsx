import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
const logo = require("../../assets/images/logo.png");

import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getFavorites,
  subscribe,
  toggleFavorite,
} from "../../components/favorites-store";

const CATEGORIES = ["Cars", "Vans", "Bikes", "Tuk Tuk", "SUV"];

const VEHICLES = [
  {
    id: "1",
    name: "Honda Grace 2017",
    price: "Rs. 6,900/day",
    location: "Malabe",
    image: require("../../assets/images/car1.jpg"),
  },
  {
    id: "2",
    name: "Suzuki Swift 2018",
    price: "Rs. 5,500/day",
    location: "Kandy",
    image: require("../../assets/images/car2.png"),
  },
  {
    id: "3",
    name: "Mitsubishi Mirage",
    price: "Rs. 5,800/day",
    location: "Maharagama",
    image: require("../../assets/images/car3.png"),
  },
  {
    id: "4",
    name: "Toyota Prius 2015",
    price: "Rs. 7,500/day",
    location: "Colombo 09",
    image: require("../../assets/images/car4.png"),
  },
  {
    id: "5",
    name: "Perodua Bezza 2020",
    price: "Rs. 6,900/day",
    location: "Homagama",
    image: require("../../assets/images/car5.png"),
  },
  {
    id: "6",
    name: "Toyota Aqua 2017",
    price: "Rs. 6,500/day",
    location: "Negombo",
    image: require("../../assets/images/car6.png"),
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Cars");
  const router = useRouter();

  const [favIds, setFavIds] = useState<string[]>([]);

  useEffect(() => {
    // initialize and subscribe to favorites changes
    const update = () => setFavIds(getFavorites().map((f) => f.id));
    update();
    const unsub = subscribe(update);
    return unsub;
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerRow}>
        <View style={styles.logoRow}>
          <Image source={logo} style={styles.logoImage} />
          <Text style={styles.logoText}>RideLanka</Text>
        </View>

        <TouchableOpacity>
          <Ionicons name="person-circle-outline" size={32} color="#3b3b3b" />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Explore Sri Lanka</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={22} color="#999" />
        <TextInput
          placeholder="Search vehicles..."
          placeholderTextColor="#999"
          style={styles.input}
        />
      </View>

      <View style={styles.categoryRow}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity key={cat} onPress={() => setActiveCategory(cat)}>
            <Text
              style={[
                styles.category,
                activeCategory === cat && styles.activeCategory,
              ]}
            >
              {cat}
            </Text>
            {activeCategory === cat && <View style={styles.activeLine} />}
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={VEHICLES}
        numColumns={2}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => {
          const favorited = favIds.includes(item.id);
          return (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />

              <TouchableOpacity
                style={styles.heartIcon}
                onPress={() => {
                  const added = toggleFavorite(item as any);
                  // if item was added to favorites, navigate to Favorites screen
                  if (added) router.push("/favorites");
                }}
              >
                <Ionicons
                  name={favorited ? "heart" : "heart-outline"}
                  size={22}
                  color={favorited ? "#e63946" : "#515050ff"}
                />
              </TouchableOpacity>

              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>

              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={14} color="#666" />
                <Text style={styles.location}>{item.location}</Text>
              </View>
            </View>
          );
        }}
      />

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f6ff", padding: 20 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 30,
  },
  logoRow: { flexDirection: "row", alignItems: "center" },
  logoText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F2B46",
    marginLeft: 2,
    marginBottom: -6,
  },
  logoImage: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    marginRight: 6,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 15,
    color: "#0c1b36",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    marginBottom: 20,
    elevation: 2,
  },
  input: { marginLeft: 10, fontSize: 16, flex: 1 },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  category: { fontSize: 16, color: "#777" },
  activeCategory: { color: "#1366d6", fontWeight: "700" },
  activeLine: {
    height: 3,
    backgroundColor: "#1366d6",
    marginTop: 3,
    borderRadius: 3,
  },
  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 5,
    borderRadius: 18,
    marginBottom: 20,
    elevation: 3,
  },
  image: { width: "100%", height: 120, borderRadius: 14 },
  heartIcon: {
    position: "absolute",
    right: 15,
    top: 15,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 50,
    elevation: 4,
  },
  name: { fontSize: 15, fontWeight: "600", marginTop: 10 },
  price: { fontSize: 14, color: "#1366d6", fontWeight: "700", marginTop: 4 },
  locationRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  location: { fontSize: 12, color: "#666", marginLeft: 4 },
});
