import { Pressable, StyleSheet, Text } from "react-native";

export default function CustomButton ({ title, onPress, type="primary" }) {
  return (
    <Pressable style={[styles.button, type === "delete" && styles.delete]} onPress={onPress}>
      <Text style={[styles.buttonText ]}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: { 
    backgroundColor: "#ff914d", 
    padding: 10, 
    borderRadius: 10, 
    alignItems: "center",
    marginBottom: 10
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
  delete: {
    backgroundColor: "#C91F00",
  }
});
