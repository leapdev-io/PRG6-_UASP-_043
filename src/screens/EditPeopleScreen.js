import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import API from "../api/Api";

export default function EditPeopleScreen({ route, navigation }) {
  const { item } = route.params;

  const [nama, setNama] = useState(item.namaUser);
  const [jenis, setJenis] = useState(item.jenisUser);
  const [hubungan, setHubungan] = useState(item.hubunganUser);

  const update = async () => {
    try {
      await API.put("/people", {
        idUser: item.idUser,
        namaUser: nama,
        jenisUser: jenis,
        hubunganUser: hubungan,
        fotoUser: item.fotoUser,
      });

      Alert.alert("Berhasil", "Data user berhasil diperbarui");

      navigation.goBack();
    } catch (error) {
      console.log("UPDATE ERROR :", error.response?.data);
      console.log("STATUS :", error.response?.status);
      console.log("MESSAGE :", error.message);

      Alert.alert(
        "Error",
        JSON.stringify(error.response?.data || error.message),
      );
    }
  };

  return (
    <View>
      <TextInput placeholder="Nama" value={nama} onChangeText={setNama} />

      <TextInput
        placeholder="Jenis User"
        value={jenis}
        onChangeText={setJenis}
      />

      <TextInput
        placeholder="Hubungan"
        value={hubungan}
        onChangeText={setHubungan}
      />

      <Button title="Update" onPress={update} />
    </View>
  );
}
