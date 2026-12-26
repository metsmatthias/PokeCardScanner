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
    text: {color: "#FFFFFF", fontWeight: "600", fontSize: 15},
    card: {
        flexDirection: "row",
        padding: 12,
        alignItems: 'center',
        backgroundColor: "#FFFFFF",
        borderColor: "black",
        borderRadius: 12,
        marginBottom: 10
    },
    image: { width: 60, height: 84, marginRight: 14},
    info: {
        flex: 1,
        gap: 6
    },
    name: {color: "#0F172A", fontWeight: "700", fontSize: 16},
    subtitle: {color: "#64748B", fontSize: 13}
});

export default CardItem;