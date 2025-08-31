import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';

const ExampleUI = () => {
  const [inputValue, setInputValue] = useState('');
  const [listData, setListData] = useState(
    Array.from({ length: 50 }, (_, i) => ({ id: i.toString(), title: `Item ${i + 1}` }))
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>React Native Component Showcase</Text>
      </View>

      {/* Text and Image */}
      <View style={styles.section}>
        <Text style={styles.label}>📷 Remote Image:</Text>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.image}
        />
      </View>

      {/* TextInput */}
      <View style={styles.section}>
        <Text style={styles.label}>✍️ Enter Your Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Type here"
          value={inputValue}
          onChangeText={setInputValue}
        />
        <Text style={{ marginTop: 5 }}>You typed: {inputValue}</Text>
      </View>

      {/* TouchableOpacity */}
      <View style={styles.section}>
        <Text style={styles.label}>🚀 TouchableOpacity:</Text>
        <TouchableOpacity
          style={styles.touchableButton}
          activeOpacity={0.7}
          onPress={() => Alert.alert('TouchableOpacity Pressed')}
        >
          <Text style={styles.buttonText}>Tap Me</Text>
        </TouchableOpacity>
      </View>

      {/* Pressable */}
      <View style={styles.section}>
        <Text style={styles.label}>✨ Pressable:</Text>
        <Pressable
          onPress={() => Alert.alert('Pressable Pressed')}
          style={({ pressed }) => [
            styles.pressableButton,
            { backgroundColor: pressed ? '#0066cc' : '#3399ff' },
          ]}
        >
          <Text style={styles.buttonText}>Press Me</Text>
        </Pressable>
      </View>

      {/* FlatList */}
      <View style={styles.section}>
        <Text style={styles.label}>📋 FlatList (Virtualized):</Text>
        <FlatList
          data={listData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Text>{item.title}</Text>
            </View>
          )}
          scrollEnabled={false} // Prevent scroll conflict with ScrollView
          ListFooterComponent={<Text style={{ textAlign: 'center', marginTop: 10 }}>End of List</Text>}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f2f2f2',
  },
  header: {
    backgroundColor: '#4B7BE5',
    padding: 20,
    borderRadius: 10,
    marginBottom: 16,
  },
  headerText: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 16,
    borderRadius: 8,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'white',
  },
  touchableButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 6,
  },
  pressableButton: {
    padding: 12,
    borderRadius: 6,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: '600',
  },
  listItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default ExampleUI;
