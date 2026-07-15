import { Link } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, fonts, mainStyles } from "../styles/style";

export default function Index() {
  return (
    <ScrollView
      style={mainStyles.container}
      contentContainerStyle={{ alignItems: "center", paddingVertical: 30 }}
    >
      <Image
        source={require("../images/my_self_1.jpg")}
        style={{
          width: 190,
          height: 190,
          borderRadius: 50,
          borderColor: colors.accent,
        }}
      />
      <Text
        style={{
          marginTop: 18,
          fontSize: 22,
          fontFamily: fonts.bold,
          color: colors.text,
        }}
      >
        Hi, I'm Apinat Ladloy (Kim)
      </Text>
      <Text
        style={{
          marginTop: 8,
          fontSize: 15,
          fontFamily: fonts.regular,
          color: colors.textMuted,
          textAlign: "center",
          paddingHorizontal: 24,
        }}
      >
        Studying Computer Education at KMUTNB
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 14,
          marginTop: 26,
          paddingHorizontal: 16,
          maxWidth: 420,
          width: "100%",
        }}
      >
        {[
          { href: "/hobbies", label: "Hobbies" },
          { href: "/education", label: "Education" },
          { href: "/mywork", label: "My Work" },
          { href: "/contact", label: "Contact" },
        ].map((b) => (
          <Link key={b.href} href={b.href as any} asChild>
            <Pressable style={StyleSheet.flatten([mainStyles.button, { width: "46%", marginVertical: 0 }])}>
              <Text style={mainStyles.buttonText}>{b.label}</Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}
