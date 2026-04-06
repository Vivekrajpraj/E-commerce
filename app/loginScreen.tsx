import { apiUrls } from "@/apis/apis";
import CommonInput from "@/components/common-input/common-inputs";
import usePostQuery from "@/hooks/post-query.hook";
import useToast from "@/hooks/toast";
import { addUser } from "@/redux/slices/userSlice";
import { setItem } from "@/utils/asyncStorage";
import asyncStorageConstants from "@/utils/asyncStorageConstants";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

export default function LoginScreen() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [userIdError, setUserIdError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();
  const { postQuery, loading } = usePostQuery();
  const { showToast } = useToast();

  const handleLogin = () => {
    // Clear previous errors
    setUserIdError("");
    setPasswordError("");

    // Validate inputs
    let hasError = false;

    if (!userId.trim()) {
      setUserIdError("User ID is required");
      hasError = true;
    }

    if (!password.trim()) {
      setPasswordError("Password is required");
      hasError = true;
    }

    // If there are validation errors, don't proceed with login
    if (hasError) {
      return;
    }

    postQuery({
      url: apiUrls.auth.login,
      postData: { username: userId, password: password },
      onSuccess: async (res: any) => {
        console.log("Login successful:", res);

        const userData = {
          user: res.user,
          token: res.token,
          user_type: res.user_type,
        };

        dispatch(addUser(userData));
        await setItem(asyncStorageConstants.accessToken, res.token);
        await setItem(asyncStorageConstants.userType, res.user_type);

        // Clear form fields
        setUserId("");
        setPassword("");

        // Use replace to clear navigation stack
        if (res.user_type === "admin") {
          router.replace("/(tabs)");
        } else if (res.user_type === "teacher") {
          router.replace("/User-Panel/user-dashboard");
        } else {
          router.replace("/(tabs)");
        }
      },
      onFail: (err: any) => {
        console.log("Login failed:", err);
        showToast("error", err.message);
      },
    });
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#308e87" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoContainer}>
            <Image
              source={require("@/assets/images/logo-dar.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.welcomeText}>Welcome Back</Text>
            <Text style={styles.subtitleText}>Sign in to your account</Text>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <CommonInput
                placeholder="User ID"
                value={userId}
                onChangeText={(text) => {
                  setUserId(text);
                  if (userIdError) setUserIdError("");
                }}
                keyboardType="default"
                width="100%"
              />
              {userIdError ? (
                <Text style={styles.errorText}>{userIdError}</Text>
              ) : null}
            </View>

            <View style={styles.inputContainer}>
              <CommonInput
                placeholder="Password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (passwordError) setPasswordError("");
                }}
                secureTextEntry={true}
                width="100%"
                showPasswordToggle={true}
              />
              {passwordError ? (
                <Text style={styles.errorText}>{passwordError}</Text>
              ) : null}
            </View>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.loginButtonText}>
                {loading ? "Please wait..." : "Login"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#308e87",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 50,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 60,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitleText: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
  },
  formContainer: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  inputContainer: {
    marginBottom: 16,
  },
  errorText: {
    color: "#e74c3c",
    fontSize: 12,
    marginTop: 5,
    marginLeft: 5,
    fontWeight: "400",
  },
  loginButton: {
    backgroundColor: "#308e87",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 16,
    shadowColor: "#308e87",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  forgotPasswordText: {
    color: "#308e87",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "right",
  },
});
