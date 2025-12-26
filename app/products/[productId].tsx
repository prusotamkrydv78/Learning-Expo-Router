import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const ProductDetails = () => {
    const { productId } = useLocalSearchParams();
    return (
        <View style={styles.container}>
            <Text>ProductDetails</Text>
            <Text>{productId}</Text>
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

export default ProductDetails