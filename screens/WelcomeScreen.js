import { useNavigation } from "@react-navigation/native";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Let's Get Started!</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image source={require("../assets/welcome.png")} style={styles.image} />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("SignUp")}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <View style={styles.authFooterContainer}>
          <Text style={styles.authFooterText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.authFooterLink}> Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB",
    justifyContent: "space-around",
    alignItems: "center",
  },
  titleContainer: {
    flex: 1,
    justifyContent: "center",
  },
  titleText: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 300,
    height: 300,
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#facc15",
    paddingVertical: 12,
    marginHorizontal: 28,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#374151",
  },
  authFooterContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  authFooterText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  authFooterLink: {
    color: "#facc15",
    fontWeight: "600",
  },
});
