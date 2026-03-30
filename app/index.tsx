import { ThemedView } from "@/components/themed-view";
import {
  GoogleSignin,
  isSuccessResponse
} from "@react-native-google-signin/google-signin";
import { Button, StyleSheet } from "react-native";

GoogleSignin.configure({
  iosClientId:
    "421175563005-ii30ilb10ccjrv4pso83re9g68rokinl.apps.googleusercontent.com",
});

export default function index() {
  // const [auth, setAuth] = useState<User | null>(null);

  async function handlegoogleSignIn() {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();

      if (isSuccessResponse(response)) {
        console.log(response.data);
      }
    } catch (error) {
      console.log("Error signing in: ", error);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <Button title="Login" onPress={handlegoogleSignIn} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
