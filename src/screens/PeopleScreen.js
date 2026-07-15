import React, { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { View, Text, FlatList, Button, Image, Alert } from "react-native";
import API from "../api/Api";

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState([]);
  const loadData = async () => {
    const res = await API.get("/people");

    setData(res.data);
  };

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, []),
  );

  const hapus = async (id) => {
    try {
      await API.delete(`/people/${id}`);

      loadData();
    } catch (error) {
      Alert.alert("Gagal", "Hapus data gagal");
    }
  };

  return (
    <View>
      <Button
        title="Tambah User"
        onPress={() => navigation.navigate("Tambah")}
      />

      <Button title="Tracker" onPress={() => navigation.navigate("Tracker")} />
      <Button
        title="Tambah Lokasi"
        onPress={() => navigation.navigate("FormTracker")}
      />
      <FlatList
        data={data}
        keyExtractor={(item) => item.idUser.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 20,
            }}
          >
            <Image
              source={{
                uri: "http://10.1.13.14:8080/uploads/" + item.fotoUser,
              }}
              style={{
                width: 80,
                height: 80,
              }}
            />

            <Text>{item.namaUser}</Text>

            <Text>{item.jenisUser}</Text>

            <Text>{item.hubunganUser}</Text>

            <Button
              title="Edit"
              onPress={() =>
                navigation.navigate("EditPeople", {
                  item: item,
                })
              }
            />

            <Button title="Hapus" onPress={() => hapus(item.idUser)} />
          </View>
        )}
      />
    </View>
  );
}
