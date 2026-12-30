import { useCollection } from "@/context/CollectionContext";
import { Cardmarket } from "@/types/card";
import { Linking, StyleSheet, Text, View } from "react-native";
import CustomButton from "./CustomButton";
import InfoRow from "./InfoRow";

interface CardmarketSectionProps {
  cardmarket?: Cardmarket | null;
}

const USD_RATE = 1.1; //api gebruikt standaard EUR voor cardmarket prijzen. dus worden ze hier manueel omgevormd

const CardmarketSection = (card: CardmarketSectionProps) => {
  const { currency } = useCollection();
  if (!card || !card.cardmarket?.prices) return null;

  const formatEur = (value?: number | null) => {
    if (value == null || value === 0) {
      return "-";
    }
    if (currency === "USD") {
      return "$ " + (value * USD_RATE).toFixed(2);
    }
    return "€ " + value.toFixed(2);
  };

  const hasReverseHolo =
    (card.cardmarket?.prices.reverseHoloSell ?? 0) > 0 ||
    (card.cardmarket?.prices.reverseHoloTrend ?? 0) > 0 ||
    (card.cardmarket?.prices.reverseHoloLow ?? 0) > 0;

  return (
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Cardmarket Prices</Text>
        {card.cardmarket.updatedAt && (
          <Text style={styles.updatedText}>
            Updated: {card.cardmarket.updatedAt}
          </Text>
        )}
      </View>
      <View style={styles.priceGrid}>
        <View style={styles.miniPriceBox}>
          <Text style={styles.miniLabel}>Average</Text>
          <Text style={styles.miniValue}>
            {formatEur(card.cardmarket.prices.averageSellPrice)}
          </Text>
        </View>
        <View style={styles.miniPriceBox}>
          <Text style={styles.miniLabel}>Trend</Text>
          <Text style={styles.miniValue}>
            {formatEur(card.cardmarket.prices.trendPrice)}
          </Text>
        </View>
        <View style={styles.miniPriceBox}>
          <Text style={styles.miniLabel}>Low</Text>
          <Text style={styles.miniValue}>
            {formatEur(card.cardmarket.prices.lowPrice)}
          </Text>
        </View>
      </View>
      <Text style={styles.subHeading}>Averages over time</Text>
      <InfoRow label={"1 Day"} value={formatEur(card.cardmarket.prices.avg1)} />
      <InfoRow
        label={"7 Days"}
        value={formatEur(card.cardmarket.prices.avg7)}
      />
      <InfoRow
        label={"30 Days"}
        value={formatEur(card.cardmarket.prices.avg30)}
      />
      {hasReverseHolo && (
        <>
          <Text style={styles.subHeading}>Reverse Holo</Text>
          <InfoRow
            label={"Sell Average"}
            value={formatEur(card.cardmarket.prices.reverseHoloSell)}
          />
          <InfoRow
            label={"Trend"}
            value={formatEur(card.cardmarket.prices.reverseHoloTrend)}
          />
          <InfoRow
            label={"Low"}
            value={formatEur(card.cardmarket.prices.reverseHoloLow)}
          />
        </>
      )}
      {card.cardmarket.url && (
        <View style={styles.linkButton}>
          <CustomButton
            title="View on Cardmarket"
            variant="secondary"
            onPress={() => {
              if (card.cardmarket?.url) {
                Linking.openURL(card.cardmarket.url);
              }
            }}
          />
        </View>
      )}
    </View>
  );
};

export default CardmarketSection;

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
