import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Layout({children, TopBar, BottomTabs}) {
    return (
        <View style={styles.container}>
            {TopBar && <TopBar/>}
            <View style={styles.content}>{children}</View>
            {BottomTabs && <BottomTabs/>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex:1},
    content: {flex:1},
});