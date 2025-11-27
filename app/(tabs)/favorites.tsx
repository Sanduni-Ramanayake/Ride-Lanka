import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getFavorites,
  subscribe,
  toggleFavorite,
} from "../../components/favorites-store";

export default function FavoritesScreen() {
  const router = useRouter();
  const [items, setItems] = useState(getFavorites());

  useEffect(() => {
    const update = () => setItems(getFavorites());
    const unsub = subscribe(update);
    return unsub;
  }, []);

  return (
    <View style={items.length ? styles.container : styles.emptyContainer}>
      {/* ✅ TITLE ALWAYS VISIBLE */}
      <Text style={styles.header}>Favorites</Text>

      {/* ✅ SUBTITLE ONLY WHEN EMPTY */}
      {!items.length && (
        <Text style={styles.emptySubtitle}>
          You haven't saved any vehicles yet.
        </Text>
      )}

      {/* ✅ LIST ONLY WHEN ITEMS EXIST */}
      {items.length > 0 && (
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/vehicle-details?id=${item.id}`)}
            >
              <Image source={item.image} style={styles.image} />

              <View style={styles.infoWrapper}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
                <Text style={styles.location}>{item.location}</Text>
              </View>

              <TouchableOpacity
                onPress={() => toggleFavorite(item)}
                style={{ padding: 8 }}
              >
                <Text style={{ color: "#e63946", fontWeight: "600" }}>
                  Remove
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 30,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    marginTop: 30,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },

  emptySubtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
  },

  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  image: {
    width: 90,
    height: 70,
    borderRadius: 8,
  },

  infoWrapper: {
    flex: 1,
    paddingLeft: 12,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
  },
  price: {
    color: "#1366d6",
    fontWeight: "700",
    marginTop: 6,
  },
  location: {
    color: "#666",
    marginTop: 6,
    fontSize: 12,
  },
});
