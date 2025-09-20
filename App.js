import React from "react";
import { SafeAreaView, ScrollView, StatusBar } from "react-native";
import BlairCard from "./components/BlairCard";
import ElleCard from "./components/ElleCard";
import WednesdayCard from "./components/WednesdayCard";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <BlairCard />
        <ElleCard />
        <WednesdayCard />
      </ScrollView>
    </SafeAreaView>
  );
}
