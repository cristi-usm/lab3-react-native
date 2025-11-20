// components/ControlledInput.js
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function ControlledInput({ label, value, onChange, multiline = false, style }) {
  return (
    <View style={{ marginBottom: 8 }}>
      {label ? <Text style={{ fontWeight: '700', marginBottom: 4 }}>{label}</Text> : null}
      <TextInput
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        style={[styles.input, style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    backgroundColor: '#fff',
  },
});
