import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface CustomButtonProps {
    title: string,
    onPress: () => void,
    variant?: 'primary' | 'danger' | 'secondary',
    disabled?: boolean;
}

const CustomButton = ({title, onPress, variant = 'primary', disabled = false}: CustomButtonProps) => {
  
  return (
    <TouchableOpacity style={[styles.button, variant === 'danger' && styles.button, variant === 'secondary' && styles.secondary]} onPress={onPress} disabled={disabled} activeOpacity={0.5}>{/* && als voorwaarde waar is geeft die de stijl terug*/}
        <Text>{title}</Text>
    </TouchableOpacity>
  )

};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#EF4444",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  secondary: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#CBD5E1",
    shadowOpacity: 0,
    elevation: 0,
  },
  text: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryText: {
    color: "#0F172A",
  },
  disabled: {
  opacity: 0.5,
},
});

export default CustomButton;