import { ImageSourcePropType } from "react-native";

export type Vehicle = {
  id: string;
  name: string;
  price?: string;
  location?: string;
  image?: ImageSourcePropType;
};

let favorites: Vehicle[] = [];
let subscribers: Array<() => void> = [];

export function getFavorites() {
  return favorites.slice();
}

export function isFavorite(id: string) {
  return favorites.some((f) => f.id === id);
}

// Toggle favorite: returns true if item was added, false if removed
export function toggleFavorite(vehicle: Vehicle) {
  const exists = isFavorite(vehicle.id);
  if (exists) {
    favorites = favorites.filter((f) => f.id !== vehicle.id);
  } else {
    favorites = [vehicle, ...favorites];
  }
  subscribers.forEach((s) => s());
  return !exists;
}

export function subscribe(cb: () => void) {
  subscribers.push(cb);
  return () => {
    subscribers = subscribers.filter((s) => s !== cb);
  };
}
