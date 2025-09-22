import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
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
      <View>
        <Text style={styles.title}>
            Hi,Welcome Back
        </Text>
        <Text style={styles.goodMorningText}>
            Good Morning
        </Text>
      </View>

   

      {/* Title */}

      {/* Notification Icon */}
      {showNotification ? (
        <TouchableOpacity style={styles.icon}>
          <Ionicons name="notifications-outline" size={22} color="#fff" />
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
  goodMorningText:{
    fontWeight:"400",fontSize:14
  }
});
