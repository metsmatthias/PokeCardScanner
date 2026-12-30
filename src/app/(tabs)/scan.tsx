import CameraScanner from "@/components/CameraScanner";
import CardItem from "@/components/CardItem";
import SearchFilterBar, { SortOption } from "@/components/SearchFilterBar";
import { useCollection } from "@/context/CollectionContext";
import { searchCards } from "@/services/pokemonApi";
import { PokeCard } from "@/types/card";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ScanScreen = () => {
  const [query, setQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [results, setResults] = useState<PokeCard[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const { addCard, currency } = useCollection();
  const isEur = currency === "EUR";

  const handleSearch = async () => {
    if (query.trim() === "") {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await searchCards(query.trim());
      setResults(results);
    } catch (error) {
      setError("Something went wrong with searching for card");
    } finally {
      setLoading(false);
    }
  };

  const handleCardScanned = async (cardName: string, cardNumber?: string) => {
    setShowCamera(false);
    setQuery(cardName);
    setLoading(true);
    setError(null);

    try {
      let found: PokeCard[] = [];

      if (cardNumber) {
        try {
          found = await searchCards(cardName, cardNumber);
        } catch {
          // nummer faalt, gwn terug naar naam
          found = [];
        }
      }
      if (found.length === 0) {
        found = await searchCards(cardName);
      }
      setResults(found);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      Alert.alert("Search failed", message);
      setError("Error searching for card");
    } finally {
      setLoading(false);
    }
  };

  const handleAddCard = async (card: PokeCard) => {
    await addCard(card);
    Alert.alert("Added!", `${card.name} is now in your collection`);
  };

  const sortedResults = [...results].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    const getPrice = (card: PokeCard) =>
      isEur
        ? (card.cardmarket?.prices?.averageSellPrice ?? 0)
        : (card.tcgplayer?.prices?.holofoil?.market ??
          card.tcgplayer?.prices?.normal?.market ??
          0);

    if (sortBy === "price_desc") {
      return getPrice(b) - getPrice(a);
    }
    if (sortBy === "price_asc") {
      return getPrice(a) - getPrice(b);
    }
    return 0;
  });

  /* SafeAreaView ipv view voor notch */
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {showCamera ? (
        <View style={{ flex: 1 }}>
          <CameraScanner onCardScanned={handleCardScanned} />
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowCamera(false)}
          >
            <Text style={styles.closeButtonText}>Close camera</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => setShowCamera(true)}
          >
            <Text style={styles.scanButtonText}>Scan card with camera</Text>
          </TouchableOpacity>

          <SearchFilterBar
            query={query}
            onQueryChange={setQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            placeholder="Search for a PokéCard..."
            onSubmit={handleSearch}
          />
          {loading && <ActivityIndicator size="large" />}
          {error && <Text style={styles.error}>{error}</Text>}
          <FlatList
            data={sortedResults}
            renderItem={({ item }) => (
              <CardItem
                name={item.name}
                imageUrl={item.images.small}
                priceEur={item.cardmarket?.prices.averageSellPrice}
                priceDollar={
                  item.tcgplayer?.prices?.holofoil?.market ??
                  item.tcgplayer?.prices?.normal?.market
                }
                onPress={() => handleAddCard(item)}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
          />
        </>
      )}
    </SafeAreaView>
  );
};

export default ScanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    gap: 12,
    backgroundColor: "#F8FAFC",
    paddingBottom: 110,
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
  error: {
    color: "#DC2626",
    textAlign: "center",
  },
  scanButton: {
    backgroundColor: "#0F172A",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 2,
  },
  scanButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  closeButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
