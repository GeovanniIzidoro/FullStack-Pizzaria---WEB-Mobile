import { colors } from "@/constants/theme";
import { useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useAuth } from "../contexts/AuthContext";

export default function Index() {
  const { loading, signed } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const inAuthGroup = segments[0] === "(authenticated)";

  useEffect(() => {
    if (loading) return;

    if (!signed && inAuthGroup) {
      router.replace("/login");
    } else if (signed && !inAuthGroup) {
      router.replace("/(authenticated)/dashboard");
    } else if (!signed) {
      router.replace("/login");
    }
  }, [loading, signed, router, inAuthGroup]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.brand} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
