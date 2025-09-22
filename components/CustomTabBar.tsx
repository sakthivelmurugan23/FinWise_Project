import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons"; // ✅ using Expo vector icons
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function CustomTabBar({
  descriptors,
  navigation,
  state,
}: BottomTabBarProps) {
  // map icons for each route
  const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
    Home: "home-outline",
     Transaction: "swap-horizontal-outline",
    Analysis: "bar-chart-outline",
   
    Categories: "layers-outline",
    Profile: "person-outline",
  };

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            onPress={onPress}
            style={styles.tabButton}
            
          >
            <View style={[styles.iconWrapper, isFocused && styles.activeIcon]}>
              <Ionicons
                name={icons[route.name] || "ellipse-outline"}
                size={25}
                color={isFocused ? "#080000ff" : "#000"}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: Colors.GreenLight, // light greenish background
    borderRadius: 40,
    paddingVertical:20,
    justifyContent: "space-around",
   
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
  },
  iconWrapper: {
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  activeIcon: {
    backgroundColor: "#00D09E", // green circle for active tab
    borderRadius:22
  },
});
