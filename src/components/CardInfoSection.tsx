import { StyleSheet, Text, View } from "react-native";
import InfoRow from "./InfoRow";

interface CardInfoSectionProps {
  setName?: string | null;
  cardNumber?: string | null;
  hp?: string | null;
  releaseDate?: string | null;
  createdAt?: string | null;
}

const CardInfoSection = (card: CardInfoSectionProps) => {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Card Info</Text>
      <InfoRow label="Set" value={`${card.setName}` || "-"} />
      <InfoRow label="Number" value={`#${card.cardNumber}` || "-"} />
      {card.hp && <InfoRow label="HP" value={card.hp} />}
      {card.releaseDate && (
        <InfoRow label="Release Date" value={card.releaseDate} />
      )}
      {card.createdAt && (
        <InfoRow
          label="Added to collection"
          value={new Date(card.createdAt).toLocaleDateString()}
        />
      )}
    </View>
  );
};

export default CardInfoSection;

const styles = StyleSheet.create({
  sectionCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0F172A",
  },
});
