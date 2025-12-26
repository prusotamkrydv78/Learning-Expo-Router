import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function ForgetPassword() {
    return (
        <View style={styles.container}>
            <Text>Forget Password</Text>
            <Link href="/(auth)/login">Login</Link>
            <Link href="/(auth)/register">Register</Link>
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