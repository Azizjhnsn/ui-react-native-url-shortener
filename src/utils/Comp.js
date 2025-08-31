import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  SafeAreaView,
  StyleSheet,
} from "react-native-web";
import Users from "../../utils/User";

function TestComponentsScreen() {
  const [search, setSearch] = useState("");

  // Filter users based on search
  const filteredUsers = Users.filter((u) =>
    search.trim() === ""
      ? true
      : u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View>
      <TextInput
        style={{
          padding: 10,
          height: 40,
          backgroundColor: "white",
          marginBottom: 3,
          borderColor: "black",
          borderWidth: 2,
          borderStyle: "solid",
        }}
        placeholder="Type to search"
        value={search}
        onChangeText={setSearch}
      />

      {filteredUsers.map((u) => (
        <View key={u.id} style={styles.userBox}>
          <Text>{`User: ${u.name}`}</Text>
          <SafeAreaView style={styles.safeArea}>
            <Text>Photo:</Text>
            <Image
              source={{ uri: u.avatar }}
              style={{ width: 100, height: 100 }}
            />
          </SafeAreaView>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff", padding: 10 },
  userBox: { borderColor: "red", borderWidth: 1, borderStyle: "solid" },
});

export default TestComponentsScreen;
