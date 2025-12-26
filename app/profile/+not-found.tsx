import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function ProfileNotFound() {
    return (
        <View style={styles.container}>
            <Text>ProfileNotFound</Text>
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