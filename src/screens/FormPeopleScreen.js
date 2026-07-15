import React, { useState } from "react";
import { View, TextInput, Button, Alert, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import API from "../api/Api";

export default function AddPeopleScreen({ navigation }) {
  const [nama, setNama] = useState("");
  const [jenis, setJenis] = useState("");
  const [hubungan, setHubungan] = useState("");
  const [foto, setFoto] = useState(null);
  const ambilFoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (permission.status !== "granted") {
      Alert.alert("izin kamera ditolak");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
    });
    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const uploadFoto = async () => {
    let formData = new FormData();
    formData.append("file", {
      uri: foto,
      type: "image/jpeg",
      name: "foto.jpg",
    });

    try {
      const res = await API.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        transformRequest: (data, headers) => {
          return data;
        },
      });
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const save = async () => {
    let namaFile = "default.jpg";
    if (foto) {
      namaFile = await uploadFoto();
    }
    await API.post("/people", {
      namaUser: nama,
      jenisUser: jenis,
      hubunganUser: hubungan,
      fotoUser: namaFile,
    });
    Alert.alert("Berhasil", "Data tersimpan");
    navigation.goBack();
  };

  return (
    <View>
      <TextInput placeholder="Nama" onChangeText={setNama} />
      <TextInput placeholder="Jenis User" onChangeText={setJenis} />
      <TextInput placeholder="Hubungan" onChangeText={setHubungan} />
      {foto && (
        <Image
          source={{
            uri: foto,
          }}
          style={{
            width: 100,
            height: 100,
          }}
        />
      )}
      <Button title="Ambil Foto" onPress={ambilFoto} />
      <Button title="Simpan" onPress={save} />
    </View>
  );
}
