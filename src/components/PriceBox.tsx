import { useCollection } from "@/context/CollectionContext";
import { StyleSheet, Text, View } from "react-native";

interface PriceProps {
    priceEur?: number,
    priceDollar?: number;
}

const PriceBox = ({priceEur, priceDollar}: PriceProps) => {
  const {currency} = useCollection();
  const isEur = currency === 'EUR';
  const price = isEur ? priceEur : priceDollar;
  const symbol = isEur ? '€' : '$';

  if (price !== undefined) {
    return (
        <View style={styles.container}>
            <Text>{symbol} {price.toFixed(2)} </Text>
        </View>
    )
  }
  else {
    return (
        <View style={styles.container}>
            <Text>Not available</Text>
        </View>
    )
  }

};

const styles = StyleSheet.create({
    container: {flexDirection: "column", flex: 1}
});

export default PriceBox;