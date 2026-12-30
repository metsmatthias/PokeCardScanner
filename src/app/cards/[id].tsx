import CardBadges from "@/components/CardBadges";
import CardInfoSection from "@/components/CardInfoSection";
import CardmarketSection from "@/components/CardmarketSection";
import CustomButton from "@/components/CustomButton";
import { useCollection } from "@/context/CollectionContext";
import { PokeCard } from "@/types/card";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CardDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { collection, removeCard } = useCollection();

  const [apiCard, setApiCard] = useState<PokeCard | null>(null);
  const [loading, setLoading] = useState(false);

  const card = collection.find((item) => item.id === id);
  if (!card) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Card not found</Text>
        <CustomButton
          variant="secondary"
          title="Go back"
          onPress={router.back}
        />
      </View>
    );
  }
  const handleRemove = async () => {
    await removeCard(card.id);
    router.back();
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <Image
          style={styles.image}
          source={{ uri: card.image_url }}
          resizeMode="contain"
        />
        <Text style={styles.title}>{card.name}</Text>
        <CardBadges
          rarity={card.rarity}
          supertype={card.supertype}
          types={card.types}
        />
        <CardInfoSection
          setName={card.set_name}
          cardNumber={card.card_number}
          hp={card.hp}
          releaseDate={card.releaseDate}
          createdAt={card.created_at}
        />
        <CardmarketSection cardmarket={card.cardmarket} />
        <CustomButton
          onPress={handleRemove}
          title="Remove from collection"
          variant={"danger"}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingTop: 20,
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
  details: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
  content: {
    padding: 20,
    alignItems: "center",
    gap: 16,
    paddingBottom: 40,
  },
  image: {
    width: "82%",
    aspectRatio: 0.72,
    borderRadius: 14,
    backgroundColor: "#E2E8F0",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
  },
  priceRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  deleteContainer: {
    width: "100%",
    marginTop: 8,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 16,
  },
  errorText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0F172A",
  },
  sectionCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0F172A",
  },
  updatedText: {
    fontSize: 12,
    color: "#64748B",
  },
  subHeading: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    marginTop: 6,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  lastRow: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  infoLabel: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 14,
    color: "#0F172A",
    fontWeight: "700",
  },
  priceGrid: {
    flexDirection: "row",
    gap: 8,
  },
  miniPriceBox: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  miniLabel: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "500",
  },
  miniValue: {
    fontSize: 14,
    color: "#16A34A",
    fontWeight: "800",
    marginTop: 2,
  },
  linkButton: {
    marginTop: 6,
  },
});

export default CardDetailScreen;
