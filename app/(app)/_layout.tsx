import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function RootLayout() {
  return (
    <View style={styles.container}>
      {/* <View style={styles.header}>
        <Text>Header</Text>
      </View> */}

      {/* <Slot /> */}
      <Stack />

      {/* <View style={styles.footer}>
        <Text>Footer</Text>
      </View> */}
    </View>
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