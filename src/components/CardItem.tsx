import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PriceBox from "./PriceBox";


interface CardItemProps {
    name: string;
    imageUrl: string;
    priceEur? : number;
    priceDollar? : number;
    subtitle?: string; //zeldzaam bv
    onPress: () => void;
}

const CardItem = ({name, imageUrl, priceEur, priceDollar, subtitle, onPress}: CardItemProps) => {
  
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
        <Image style={styles.image} source={{uri: imageUrl}} resizeMode="contain"></Image>
        <View style={styles.info}>
            <Text numberOfLines={1} style={styles.name}>
                {name}
            </Text>
            {
                subtitle && 
                <Text style={styles.subtitle}>
                    {subtitle}
                </Text>
            }
            <PriceBox priceDollar={priceDollar} priceEur={priceEur}></PriceBox>
        </View>
    </TouchableOpacity>
  )

};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    gap: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 60,
    height: 84,
    borderRadius: 6,
    backgroundColor: "#F1F5F9",
  },
  info: {
    flex: 1,
    justifyContent: "center",
    gap: 6,
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0F172A",
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
    color: "#16A34A",
  },
  subtitle: {
  fontSize: 13,
  color: "#64748B",
  fontWeight: "500",
},
});

export default CardItem;