import React, { useState } from "react";
import { View, Text, FlatList } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import API from "../api/Api";

export default function TrackerScreen() {
  const [data, setData] = useState([]);
  const loadData = async () => {
    const res = await API.get("/tracker");
    setData(res.data);
  };
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, []),
  );

  return (
    <View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.idTrs.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 20,
            }}
          >
            <Text>ID Tracker : {item.idTrs}</Text>
            <Text>ID User : {item.people.idUser}</Text>
            <Text>Latitude : {item.latLoc}</Text>
            <Text>Longitude : {item.lngLoc}</Text>
          </View>
        )}
      />
    </View>
  );
}
