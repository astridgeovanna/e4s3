import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function WednesdayCard() {
  return (
    <View style={styles.card} accessibilityLabel="Tarjeta Wednesday Addams">
      <Image
        source={require("../assets/wednesday.jpg")}
        style={styles.image}
        accessible
        accessibilityLabel="Wednesday con trenzas y vestido negro"
      />
      <Text style={styles.title}>Wednesday Addams</Text>
      <Text style={styles.quote}>
        “Actúo como si no me importara si no les caigo bien. En el fondo, me encanta.”
      </Text>
      <Text style={styles.tag}>#Oscura #Irónica #Auténtica</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0B0B0C",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2A2A2E",
  },
  image: { width: "100%", height: 180, borderRadius: 12, opacity: 0.95 },
  title: { marginTop: 10, fontSize: 18, fontWeight: "800", color: "#FFFFFF" },
  quote: { marginTop: 6, fontSize: 14, lineHeight: 20, color: "#D1D5DB" },
  tag: { marginTop: 8, fontSize: 12, color: "#A5B4FC" },
});
