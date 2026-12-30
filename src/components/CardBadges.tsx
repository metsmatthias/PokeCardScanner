import { StyleSheet, Text, View } from "react-native";

interface CardBadgesProps {
  types?: string[] | null;
  supertype?: string | null;
  rarity?: string | null;
}

const CardBadges = (card: CardBadgesProps) => {
  if (!card.types?.length && !card.supertype && !card.rarity) return null;
  return (
    <View style={styles.details}>
      {card.types?.map((type) => (
        <View key={type} style={[styles.badge, styles.typeBadge]}>
          <Text style={styles.typeBadgeText}>{type}</Text>
        </View>
      ))}
      {card.supertype && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{card.supertype}</Text>
        </View>
      )}
      {card.rarity && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{card.rarity}</Text>
        </View>
      )}
    </View>
  );
};

export default CardBadges;

const styles = StyleSheet.create({
  details: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
  badge: {
    backgroundColor: "#E2E8F0",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
  },
  typeBadge: {
    backgroundColor: "#0F172A",
  },
  typeBadgeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
