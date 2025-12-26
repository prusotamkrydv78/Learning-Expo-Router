import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function Login() {
    return (
        <View style={styles.container}>
            <Text>Login</Text>
            <Link href="/(auth)/register">Register</Link>
            <Link href="/(auth)/forget-password">Forget Password</Link>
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