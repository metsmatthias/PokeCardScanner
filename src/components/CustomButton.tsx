import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface CustomButtonProps {
    title: string,
    onPress: () => void,
    variant?: 'primary' | 'danger' | 'secondary',
    disabled?: boolean;
}

const CustomButton = ({title, onPress, variant = 'primary', disabled = false}: CustomButtonProps) => {
  
  return (
    <TouchableOpacity style={[styles.button, variant === 'danger' && styles.danger, variant === 'secondary' && styles.secondary]} onPress={onPress} disabled={disabled} activeOpacity={0.5}>{/* && als voorwaarde waar is geeft die de stijl terug*/}
        <Text>{title}</Text>
    </TouchableOpacity>
  )

};

const styles = StyleSheet.create({
    text: {color: "#FFFFFF", fontWeight: "600", fontSize: 15},
    button: {
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "#E3350D",
        borderWidth: 1,
        borderColor: "black",
        borderRadius: 10},
    danger: {backgroundColor: "#DC2626"},
    secondary: {backgroundColor: "#E2E8F0"}
});

export default CustomButton;