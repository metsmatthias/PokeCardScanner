import { useCollection } from "@/context/CollectionContext";
import { StyleSheet, Text, View } from "react-native";

interface PriceProps {
  priceEur?: number;
  priceDollar?: number;
}

const PriceBox = ({ priceEur, priceDollar }: PriceProps) => {
  const { currency } = useCollection();
  const isEur = currency === "EUR";
  const price = isEur ? priceEur : priceDollar;
  const symbol = isEur ? "€" : "$";

  if (price !== undefined) {
    return (
      <View style={styles.container}>
        <Text style={styles.price}>
          {price != null ? `${symbol} ${price.toFixed(2)}` : "N/A"}{" "}
        </Text>
      </View>
    );
  } else {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>Not available</Text>
      </View>
    );
  }
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    gap: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#16A34A",
  },
});

export default PriceBox;
