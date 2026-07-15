import { Image, ScrollView, Text, View } from "react-native";
import { colors, fonts } from "../app/styles/style";

export type Slide = {
  image: any; // require("../app/images/xxx.jpg")
  caption?: string; // ข้อความใต้รูป
};

type Props = {
  slides: Slide[];
  size?: number; // ด้านของสี่เหลี่ยมจัตุรัส
  pad?: number; // ระยะห่างซ้าย-ขวา (ตั้ง 0 เมื่ออยู่ในการ์ด)
};

// ตัวเลื่อนรูป — รูปสี่เหลี่ยมจัตุรัสเรียงชิดกันเป็นแถว เลื่อนซ้าย-ขวาได้
export default function ImageSlider({ slides, size = 240, pad = 16 }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: pad }}
      style={{ marginTop: 10 }}
    >
      {slides.map((s, i) => (
        <View key={i} style={{ marginRight: 8, alignItems: "center" }}>
          {/* กรอบสี่เหลี่ยมจัตุรัส */}
          <View
            style={{
              width: size,
              height: size,
              borderRadius: 12,
              overflow: "hidden",
              backgroundColor: colors.card,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Image
              source={s.image}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
          </View>
          {s.caption ? (
            <Text
              style={{
                marginTop: 6,
                color: colors.textMuted,
                fontSize: 12,
                fontFamily: fonts.regular,
                maxWidth: size,
                textAlign: "center",
              }}
              numberOfLines={1}
            >
              {s.caption}
            </Text>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}
