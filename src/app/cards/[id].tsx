import CustomButton from "@/components/CustomButton";
import PriceBox from "@/components/PriceBox";
import { useCollection } from "@/context/CollectionContext";
import { router, useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const CardDetailScreen = () => {
  const { id }  = useLocalSearchParams<{id: string}>();
  const { collection, removeCard } = useCollection();

  const card = collection.find((item) => item.id === id)
  if (!card) {
    return (
    <View style={styles.error}>
      <Text>Kaart niet gevonden</Text>
      <CustomButton variant="secondary" title="Ga terug" onPress={router.back}/>
    </View>
  );
  }
  const handleRemove = async () => {
    await removeCard(card.id)
    router.back();
  }
  return (
      <ScrollView>
         <View style={styles.container}>
            <Image style={styles.image} source={{ uri: card.image_url }} resizeMode="contain"/>
            <Text style={styles.name}>{card.name}</Text>
            <PriceBox priceDollar={card.price_usd} priceEur={card.price_eur}/>
            <CustomButton onPress={handleRemove} title="Verwijderen uit collectie" variant={"danger"}/>
         </View>
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    gap: 16
  },
  name: { fontSize: 24, fontWeight: '700', textAlign: 'center' },
  image: { width: '100%', height: 360 },
  error: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12
  }
});


export default CardDetailScreen;
