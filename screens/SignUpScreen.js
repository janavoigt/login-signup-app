import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CaretLeftIcon } from "phosphor-react-native";

export default function SignUpScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <View style={styles.buttonBackContainer}>
          <TouchableOpacity
            style={{
              backgroundColor: "#FACC15",
              padding: 8,
              borderTopRightRadius: 16,
              borderBottomLeftRadius: 16,
              marginLeft: 16,
            }}
            onPress={() => navigation.goBack()}
          >
            <CaretLeftIcon size={20} color="black" />
          </TouchableOpacity>
        </View>

        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/signupscreen.png")}
            style={styles.image}
          />
        </View>
      </SafeAreaView>
      <View
        style={{
          flex: 1,
          backgroundColor: "white",
          paddingHorizontal: 32,
          paddingTop: 32,
          borderTopRightRadius: 50,
          borderTopLeftRadius: 50,
        }}
      >
        <View style={{ flexDirection: "column", gap: 8 }}>
          <Text style={styles.label}>Email Address</Text>

          <TextInput
            style={[styles.input, { marginBottom: 12 }]}
            value="john@gmail.com"
            placeholder="Enter Email"
            placeholderTextColor="#6B7280"
          />

          <Text style={styles.label}>Password</Text>

          <TextInput
            style={styles.input}
            secureTextEntry
            value="test12345"
            placeholder="Enter Password"
            placeholderTextColor="#6B7280"
          />

          <TouchableOpacity>
            <Text>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text>Login</Text>
          </TouchableOpacity>
        </View>

        <Text>Or</Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            columnGap: 48,
          }}
        >
          <TouchableOpacity
            style={{
              padding: 8,
              backgroundColor: "#f3f4f6",
              borderRadius: 16,
            }}
          >
            <Image
              source={require("../assets/google.png")}
              style={{ width: 40, height: 40 }}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 8,
              backgroundColor: "#f3f4f6",
              borderRadius: 16,
            }}
          >
            <Image
              source={require("../assets/apple-logo.png")}
              style={{ width: 40, height: 40 }}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 8,
              backgroundColor: "#f3f4f6",
              borderRadius: 16,
            }}
          >
            <Image
              source={require("../assets/communication.png")}
              style={{ width: 40, height: 40 }}
            />
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 28, // mt-7 (7 * 4 = 28)
          }}
        >
          <Text
            style={{
              color: "#6b7280", // gray-500
              fontWeight: "600",
            }}
          >
            Don't have an account?
          </Text>

          <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
            <Text
              style={{
                fontWeight: "600",
                color: "#eab308", // yellow-500
                marginLeft: 4,
              }}
            >
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB",
  },

  imageContainer: {
    justifyContent: "center",
    flexDirection: "row",
  },
  image: {
    width: 200,
    height: 200,
  },
  buttonBackContainer: {
    width: "100%",
    justifyContent: "flex-start",
    flexDirection: "row",
  },
  label: {
    color: "#374151",
    marginLeft: 16, // ml-4
    fontSize: 16,
  },
  input: {
    padding: 16, // p-4
    backgroundColor: "#F3F4F6",
    color: "#374151", // text-gray-700
    borderRadius: 16, // rounded-2xl
  },
});
