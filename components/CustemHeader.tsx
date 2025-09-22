import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type CustomHeaderProps = {
  title: string;
  backgroundColor?: string;
  showBack?: boolean;
  showNotification?: boolean;
};

export default function CustomHeader({
  title,
  backgroundColor = "#00D09E", // default green like screenshot
  showBack = true,
  showNotification = true,
}: CustomHeaderProps) {
  const navigation = useNavigation();

  const{top}=useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Back Button */}
      {showBack ? (
      <TouchableOpacity
  onPress={() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // fallback → go to a default screen (instead of always home)
      navigation.navigate("Home" as never);
    }
  }}
  style={styles.icon}
>
  <Ionicons name="arrow-back" size={24} color="#fff" />
</TouchableOpacity>

      ) : (
        <View style={styles.icon} /> // placeholder to keep spacing
      )}

      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Notification Icon */}
      {showNotification ? (
        <TouchableOpacity style={styles.icon} onPress={()=>router.push("/Protected/Notification")} >
          <Ionicons name="notifications-circle-outline" size={25} color="#fff" />
        </TouchableOpacity>
      ) : (
        <View style={styles.icon} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#000",
  },
  icon: {
    width: 40,
    alignItems: "center",
  },
});
