import CardItem from "@/components/CardItem";
import SearchFilterBar, { SortOption } from "@/components/SearchFilterBar";
import { useCollection } from "@/context/CollectionContext";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  const { collection, currency } = useCollection();
  const [query, setQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const isEur = currency === "EUR";
  const symbol = isEur ? "€" : "$";
  const totalValue = collection.reduce((sum, item) => {
    const price = isEur ? item.price_eur : item.price_usd;
    return sum + (price ?? 0);
  }, 0);

  const filteredCollection = collection
    .filter((item) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.set_name?.toLowerCase().includes(q) ||
        item.rarity?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "price_desc") {
        const priceA = (isEur ? a.price_eur : a.price_usd) ?? 0;
        const priceB = (isEur ? b.price_eur : b.price_usd) ?? 0;
        return priceB - priceA;
      }
      if (sortBy === "price_asc") {
        const priceA = (isEur ? a.price_eur : a.price_usd) ?? 0;
        const priceB = (isEur ? b.price_eur : b.price_usd) ?? 0;
        return priceA - priceB;
      }
      // "newest"
      return (
        new Date(b.created_at ?? 0).getTime() -
        new Date(a.created_at ?? 0).getTime()
      );
    });
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>My Collection</Text>

      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryLabel}>Total cards</Text>
          <Text style={styles.summaryValue}>{collection.length}</Text>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <Text style={styles.summaryLabel}>Totale worth</Text>
          <Text style={styles.summaryValue}>
            {symbol} {totalValue.toFixed(2)}
          </Text>
        </View>
      </View>
      <SearchFilterBar
        query={query}
        onQueryChange={setQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        placeholder="Search collection..."
      />

      <FlatList
        data={filteredCollection}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const details = [
            item.set_name,
            item.card_number ? `#${item.card_number}` : null,
            item.rarity,
          ]
            .filter(Boolean)
            .join(" • ");
          return (
            <CardItem
              name={item.name}
              subtitle={details || undefined}
              imageUrl={item.image_url}
              onPress={() => router.push(`/cards/${item.id}`)}
              priceEur={item.price_eur}
              priceDollar={item.price_usd}
            />
          );
        }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Je collectie is nog leeg. Zoek of scan een kaart om te beginnen!
          </Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 8,
    marginBottom: 14,
  },
  summaryCard: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "600",
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 2,
  },
  listContent: {
    gap: 10,
    paddingBottom: 100,
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 15,
    marginTop: 48,
    paddingHorizontal: 24,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#0F172A",
  },
  sortRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
    marginBottom: 12,
  },
  chip: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  activeChip: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
  },
  activeChipText: {
    color: "#FFFFFF",
  },
});

export default Index;
