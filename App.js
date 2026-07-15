import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/PeopleScreen";
import EditPeopleScreen from "./src/screens/EditPeopleScreen";
import AddPeopleScreen from "./src/screens/FormPeopleScreen";
import TrackerScreen from "./src/screens/TrackerScreen";
import FormTrackerScreen from "./src/screens/FormTrackerScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Tambah" component={AddPeopleScreen} />
        <Stack.Screen name="Tracker" component={TrackerScreen} />
        <Stack.Screen name="FormTracker" component={FormTrackerScreen} />
        <Stack.Screen name="EditPeople" component={EditPeopleScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
