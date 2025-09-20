import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function ElleCard() {
  return (
    <View style={styles.card} accessibilityLabel="Tarjeta Elle Woods">
      <Image
        source={require("../assets/elle.jpg")}
        style={styles.image}
        accessible
        accessibilityLabel="Elle con atuendo rosa"
      />
      <Text style={styles.title}>Elle Woods</Text>
      <Text style={styles.quote}>“¿Qué? ¿Difícil? ¡Para nada!”</Text>
      <Text style={styles.tag}>#Confianza #Rosa #LeyConEstilo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF6FB",
    borderRadius: 14,
    padding: 14,
    borderLeftWidth: 6,
    borderLeftColor: "#FF4DA6",
  },
  image: { width: "100%", height: 180, borderRadius: 12 },
  title: { marginTop: 10, fontSize: 18, fontWeight: "800", color: "#C2185B" },
  quote: { marginTop: 6, fontSize: 14, lineHeight: 20, color: "#5B2240" },
  tag: {
    marginTop: 8,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#C2185B",
  },
});
