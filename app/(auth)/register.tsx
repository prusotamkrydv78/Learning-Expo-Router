import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function Register() {
    return (
        <View style={styles.container}>
            <Text>Register</Text>
            <Link href="/(auth)/login">Login</Link>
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