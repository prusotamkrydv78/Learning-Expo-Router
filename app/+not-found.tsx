import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function GlobalNotFound() {
    return (
        <View style={styles.container}>
            <Text>Global 404 - Page Not Found</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})