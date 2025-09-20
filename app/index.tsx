import React from "react";
import { ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BlairCard from "../components/BlairCard";
import ElleCard from "../components/ElleCard";
import WednesdayCard from "../components/WednesdayCard";

export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ padding: 16, rowGap: 16 }}>
        <BlairCard />
        <ElleCard />
        <WednesdayCard />
      </ScrollView>
    </SafeAreaView>
  );
}
