import CustomHeader from "@/components/CustemHeader";
import CustomTabBar from "@/components/CustomTabBar";
import HomeHeader from "@/components/HomeHeader";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import React from "react";

const TabLayouts = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "red"
        }
      }}
      tabBar={(props: BottomTabBarProps) => <CustomTabBar{...props} />} // ✅ use your custom tab
    >
         <Tabs.Screen
        name="Home"
        options={{
          header: () => <HomeHeader title=""/>
        }}></Tabs.Screen>

            <Tabs.Screen
        name="Transaction"
        options={{
          header: () => <CustomHeader title="Transaction" />,
        }}
      />
      <Tabs.Screen
        name="Analysis"
        options={{
          header: () => <CustomHeader title="Quickly Analysis" />,
        }}
      />
    <Tabs.Screen
        name="Categories"
        options={{
          header: () => <CustomHeader title="Categories" />,
        }}
      />
         <Tabs.Screen
        name="Profile"
        options={{
          header: () => <CustomHeader title="Profile" />,
        }}
      />
    </Tabs>

  )
}
export default TabLayouts