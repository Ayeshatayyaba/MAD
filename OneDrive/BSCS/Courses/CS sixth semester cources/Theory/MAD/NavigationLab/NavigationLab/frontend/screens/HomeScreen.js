import React from "react";
import { View, Text, Button } from "react-native";
import styles from "../styling/GlobalStyle";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home Screen</Text>

      <Button
        title="Go to Profile"
        onPress={() => navigation.navigate("Profile")}
      />

      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("Details")}
      />

      <Button
        title="Go to Settings"
        onPress={() => navigation.navigate("Settings")}
      />
    </View>
  );
}