import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1366d6",
        tabBarInactiveTintColor: "#999",
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: "#fff",
          borderTopWidth: 0,
          borderTopColor: "transparent",
          elevation: 0,
          shadowColor: "transparent",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0,
          shadowRadius: 0,
          // ensure no clipping artifacts from parent views
          overflow: "hidden",
        },
        tabBarItemStyle: {
          paddingTop: 0,
          marginTop: 0,
          height: 60,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" color={color} size={28} />
          ),
        }}
      />
      <Tabs.Screen
        name="filters"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="search" color={color} size={28} />
          ),
        }}
      />
      <Tabs.Screen
        name="vehicle-details"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="car" color={color} size={28} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="heart" color={color} size={28} />
          ),
        }}
      />
      <Tabs.Screen
        name="contact-owner"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" color={color} size={28} />
          ),
        }}
      />
    </Tabs>
  );
}
