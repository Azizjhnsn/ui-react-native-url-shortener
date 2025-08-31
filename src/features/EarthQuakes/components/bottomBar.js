import React from "react";
import { View, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { navigate } from "../../../navigation/NavigationService";

// Define your icons and corresponding screen names (route names)
// Add 'stack' property for screens in a different stack
const icons = [
  { name: "user", key: "ExplComp", stack: "EarthQuakes" },
  { name: "chart", key: "products", stack: "EarthQuakes" },
  { name: "bar-chart", key: "history", stack: "EarthQuakes" },
  { name: "pencil", key: "QuakeInfo", stack: "EarthQuakes" },
];

function BottomBar() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={icons}
        horizontal
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              if (item.stack) {
                navigate(item.stack, { screen: item.key });
              } else {
                navigate(item.key);
              }
            }}
          >
            <FontAwesome name={item.name} size={28} color="white" />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.buttonsContainer}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "red",
    paddingVertical: 8,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    flex: 1,
  },
  button: {
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 24,
    backgroundColor: "#444",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default BottomBar;
