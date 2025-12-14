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
          <Text style={styles.label}>Full Name</Text>

          <TextInput
            style={[styles.input, { marginBottom: 12 }]}
            value="john snow"
            placeholder="Enter your name"
            placeholderTextColor="#6B7280"
          />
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

          <TouchableOpacity
            style={{
              paddingVertical: 12,
              backgroundColor: "#facc15",
              borderRadius: 12,
              marginBottom: 18,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                textAlign: "center",
                color: "#374151",
              }}
            >
              Login
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={{
            fontSize: 20,
            color: "#374151",
            fontWeight: "700",
            textAlign: "center",
            paddingVertical: 20,
            marginBottom: 20,
          }}
        >
          Or
        </Text>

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
            marginTop: 28,
          }}
        >
          <Text
            style={{
              color: "#6b7280",
              fontWeight: "600",
            }}
          >
            Already have an account?
          </Text>

          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text
              style={{
                fontWeight: "600",
                color: "#eab308",
                marginLeft: 4,
              }}
            >
              Log In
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
    width: 165,
    height: 110,
  },
  buttonBackContainer: {
    width: "100%",
    justifyContent: "flex-start",
    flexDirection: "row",
  },
  label: {
    color: "#374151",
    marginLeft: 16,
    fontSize: 16,
  },
  input: {
    padding: 16,
    backgroundColor: "#F3F4F6",
    color: "#374151",
    borderRadius: 16,
    marginBottom: 30,
  },
});
