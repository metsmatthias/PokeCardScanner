import CardItem from "@/components/CardItem";
import { useCollection } from "@/context/CollectionContext";
import { router } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";

const Index = () => {
  const { collection } = useCollection()
  return (
    <View style={styles.container}>
      <FlatList data={collection} keyExtractor={item => item.id} renderItem={({item}) => (
          <CardItem name={item.name} imageUrl={item.image_url} onPress={() => router.push(`/cards/${item.id}`)} priceEur={item.price_eur} priceDollar={item.price_usd} />
      )}>
      </FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});

export default Index;