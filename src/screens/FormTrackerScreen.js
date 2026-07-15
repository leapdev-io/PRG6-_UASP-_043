import React, { useState } from "react";
import { View, Text, Button, Alert, TextInput } from "react-native";
import * as Location from "expo-location";
import API from "../api/Api";

export default function FormTrackerScreen({ navigation }) {
  const [idUser, setIdUser] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const ambilLokasi = async () => {
    let permission = await Location.requestForegroundPermissionsAsync();
    if (permission.status !== "granted") {
      Alert.alert("Izin lokasi ditolak");
      return;
    }
    let location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    setLat(String(location.coords.latitude));
    setLng(String(location.coords.longitude));
  };

  const simpan = async () => {
    await API.post("/tracker", {
      people: {
        idUser: Number(idUser),
      },
      latLoc: lat,
      lngLoc: lng,
    });

    Alert.alert("Berhasil", "Tracker berhasil disimpan");
    navigation.goBack();
  };

  return (
    <View>
      <TextInput
        placeholder="ID User"
        keyboardType="numeric"
        onChangeText={setIdUser}
      />
      <Text>Latitude :{lat}</Text>
      <Text>Longitude :{lng}</Text>
      <Button title="Ambil Lokasi" onPress={ambilLokasi} />
      <Button title="Simpan Tracker" onPress={simpan} />
    </View>
  );
}
