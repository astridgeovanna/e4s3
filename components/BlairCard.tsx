import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function BlairCard() {
  return (
    <View style={styles.card} accessibilityLabel="Tarjeta Blair Waldorf">
      <Image
        source={require("../assets/blair.jpg")}
        style={styles.image}
        accessible
        accessibilityLabel="Blair con look elegante"
      />
      <Text style={styles.title}>Blair Waldorf</Text>
      <Text style={styles.quote}>
        “Quien dijo que el dinero no compra la felicidad no sabía dónde comprar.”
      </Text>
      <Text style={styles.tag}>#Glamour #Estrategia #UpperEastSide</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F8F4F8",
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    borderWidth: 1,
    borderColor: "#E8DDEA",
  },
  image: { width: "100%", height: 180, borderRadius: 12 },
  title: { marginTop: 10, fontSize: 18, fontWeight: "800", color: "#4A1D45" },
  quote: { marginTop: 6, fontSize: 14, lineHeight: 20, color: "#3F3F46" },
  tag: { marginTop: 8, fontSize: 12, fontStyle: "italic", color: "#7A3C74" },
});
