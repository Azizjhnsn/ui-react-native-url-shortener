import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Users from '../../utils/User';

function TestComponentsScreen() {
  const [search, setSearch] = useState('');
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await Users();
        setUserData(res);
      } catch (e) {
        console.log(`Exception found: ${e}`);
      }
    }

    fetchUsers();
  }, []);

  const filteredUser = () => {
    return userData.filter((u) =>
      search.toLocaleLowerCase().trim() === ''
        ? true
        : u.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TextInput
        style={styles.input}
        placeholder="Type to search"
        value={search}
        onChangeText={setSearch}
      />
      <ScrollView>
        {filteredUser().map((user) => (
          <View key={user.id} style={styles.userBox}>
            <Text>{`User: ${user.name}`}</Text>
            <Text>Photo: </Text>
            <Image
              source={{ uri: user.avatar }}
              style={styles.userImage}
            />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  input: {
    padding: 10,
    height: 40,
    backgroundColor: "white",
    marginBottom: 3,
    borderColor: "black",
    borderWidth: 2,
    borderStyle: "solid",
  },
  userBox: {
    borderColor: 'red',
    borderWidth: 1,
    borderStyle: 'solid',
    padding: 10,
    marginBottom: 10,
  },
  userImage: {
    width: 100,
    height: 100,
  },
});

export default TestComponentsScreen;
