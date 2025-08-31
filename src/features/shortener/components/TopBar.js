import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

function TopBar() {
  return (
    <View style={styles.bar}>
      <View style={styles.titleContainer}>
        {/* <FontAwesome name="list" size={18} color="white" style={styles.icon} />
        <Text style={styles.title}>All URLs</Text> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 36,
    justifyContent: 'flex-end',
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: 'red',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  icon: {
    marginRight: 8,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    color: 'white',
  },
});

export default TopBar;
