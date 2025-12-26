import { Slot } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ProductsLayout() {
    return (
        <>
            <View style={styles.header}>
                <Text>Products</Text>
            </View>

            <Slot />

            <View style={styles.footer}>
                <Text>Footer</Text>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    header: {
        height: 50,
        backgroundColor: 'gray'
    },
    footer: {
        height: 50,
        backgroundColor: 'gray'
    }
})