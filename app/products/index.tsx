import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function ProductsList() {
    return (
        <View style={styles.container}>
            <Text>ProductsList</Text>
            <Link href="/products/1">Product 1</Link>
            <Link href="/products/2">Product 2</Link>
            <Link href="/products/3">Product 3</Link>
            <Link href="/products/best-sellers/playstation-5">PlayStation 5</Link>
            <Link href="/products/deals/xbox-series-x">Xbox Series X</Link>
            <Link href="/products/search/switch">Switch</Link>
            <Link href="/products/second-details">Second Details</Link>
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