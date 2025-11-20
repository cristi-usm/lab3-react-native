// components/ImagePickerField.js
import React from 'react';
import { View, Button, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function ImagePickerField({ value, onChange }) {
  const pick = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Permisiune refuzată', 'Trebuie să permiți accesul la galerie.');
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!res.canceled) {
      const uri = res.assets?.[0]?.uri || res.uri;
      onChange(uri);
    }
  };

  return (
    <View>
      {value ? <Image source={{ uri: value }} style={{ width: 120, height: 80, borderRadius: 6, marginBottom: 6 }} /> : null}
      <Button title="Alege imagine" onPress={pick} />
    </View>
  );
}
