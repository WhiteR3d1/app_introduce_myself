import { Image, ScrollView, Text, View } from "react-native";
import { colors, fonts, mainStyles } from "../styles/style";

const fbIcon = require("../images/facebook.png");
const igIcon = require("../images/social.png");
const avatar = require("../images/my_self_1.jpg");

// ช่องทางติดต่อ: Facebook และ Instagram
const contacts = [
    {
        icon: fbIcon,
        label: "Facebook",
        value: "Apinat Ladloy",
        color: "#1877F2",
    },
    {
        icon: igIcon,
        label: "Instagram",
        value: "@_kimmy.api",
        color: "#E1306C",
    },
];

export default function Contact() {
    return (
        <ScrollView
            style={mainStyles.container}
            contentContainerStyle={{ paddingBottom: 30 }}
        >

            {/* หัวโปรไฟล์ */}
            <View style={{ alignItems: "center", marginTop: 10, marginBottom: 20 }}>
                <Image
                    source={avatar}
                    style={{
                        width: 110,
                        height: 110,
                        borderRadius: 55,
                        borderWidth: 3,
                        borderColor: colors.accent,
                    }}
                />
                <Text
                    style={{
                        fontSize: 20,
                        fontFamily: fonts.bold,
                        color: colors.text,
                        marginTop: 12,
                    }}
                >
                    Apinat Ladloy (Kim)
                </Text>
                <Text
                    style={{
                        fontSize: 14,
                        fontFamily: fonts.regular,
                        color: colors.textMuted,
                        marginTop: 4,
                    }}
                >
                    Reach me through the channels below
                </Text>
            </View>

            {/* การ์ดช่องทางติดต่อ (แสดงข้อมูลอย่างเดียว) */}
            {contacts.map((c, i) => (
                <View
                    key={i}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: colors.card,
                        marginHorizontal: 16,
                        marginVertical: 8,
                        padding: 16,
                        borderRadius: 16,
                        borderWidth: 1,
                        borderColor: colors.border,
                        borderLeftWidth: 5,
                        borderLeftColor: c.color,
                        shadowColor: colors.accent,
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.2,
                        shadowRadius: 10,
                        elevation: 4,
                    }}
                >
                    <Image
                        source={c.icon}
                        style={{ width: 46, height: 46 }}
                        resizeMode="contain"
                    />
                    <View style={{ flex: 1, marginLeft: 16 }}>
                        <Text style={{ fontSize: 13, color: c.color, fontFamily: fonts.bold }}>
                            {c.label}
                        </Text>
                        <Text
                            style={{
                                fontSize: 17,
                                color: colors.text,
                                fontFamily: fonts.regular,
                                marginTop: 2,
                            }}
                        >
                            {c.value}
                        </Text>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
}
