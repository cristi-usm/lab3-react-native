import React, { useState } from 'react';
import { TextInput, StyleSheet } from 'react-native';

export default function CustomInput({ value, onChangeText, placeholder, multiline=false, numberOfLines=4 }) {
  const [isFocused, setIsFocused] = useState(false);  
  return (
      <TextInput
        style={[styles.input, isFocused && styles.focus]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        numberOfLines={numberOfLines}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
  );
}

const styles = StyleSheet.create({
  input: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    borderRadius: 10, 
    padding: 10, 
    marginBottom: 10,
    transition: "border-color 0.3s ease-in-out",
  },
  focus: {
    borderColor: "#ff914d",
  }
});
