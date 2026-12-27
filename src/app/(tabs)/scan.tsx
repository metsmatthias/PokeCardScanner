import CardItem from "@/components/CardItem";
import CustomButton from "@/components/CustomButton";
import { useCollection } from "@/context/CollectionContext";
import { searchCards } from "@/services/pokemonApi";
import { PokeCard } from "@/types/card";
import { useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ScanScreen = () => {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<PokeCard[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { addCard } = useCollection();

  const handleSearch = async() => {
    if (query.trim() === "") {
        return;
    }

    setLoading(true);
    setError(null);

    try {
        const results = await searchCards(query.trim())
        setResults(results);
    } catch (error) {
        setError("Fout bij het zoeken van de card")
    } finally {
        setLoading(false);
    }
  }

  const handleAddCard = async(card: PokeCard) => {
    await addCard(card)
    Alert.alert("Toegevoegd!", `${card.name} staat in je collectie`)
  }

  /* SafeAreaView instead of View because apple lowkey sucks */
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
        <TextInput style={styles.input} placeholder="Zoek een Pokémon..." value={query} onChangeText={setQuery} onSubmitEditing={handleSearch}/><CustomButton onPress={handleSearch} title="Zoeken"/>
        {loading && <ActivityIndicator size="large" />}
        {error && <Text style={styles.error}>{error}</Text>}
        <FlatList 
            data={results}
            renderItem={({item}) => 
                <CardItem name={item.name} imageUrl={item.images.small} priceEur={item.cardmarket?.prices.averageSellPrice} priceDollar={item.tcgplayer?.prices?.holofoil?.market ?? item.tcgplayer?.prices?.normal?.market} onPress={() => handleAddCard(item)} />
            }
            keyExtractor={item => item.id.toString()}/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    gap: 12,
    backgroundColor: "#F8FAFC",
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
});

export default ScanScreen;
