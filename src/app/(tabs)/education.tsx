import { ScrollView, StyleSheet, Text, View } from "react-native";
import ImageSlider from "../../components/ImageSlider";
import { colors, fonts, mainStyles } from "../styles/style";

const kmutnb1 = require("../images/Backdrop-164.jpg");
const kmutnb2 = require("../images/Backdrop-168.jpg");
const kmutnb3 = require("../images/IMG_5342.jpg");
const kmutnb4 = require("../images/1782584950582.jpg");

const chan1 = require("../images/480116007_122196831266233263_100123626473917995_n.jpg");
const chan2 = require("../images/FB_IMG_1703763237597.jpg");
const chan3 = require("../images/FB_IMG_1732761894424.jpg");

const th1 = require("../images/images (4).jpg");

export default function Education() {
    return (
        <ScrollView style={mainStyles.container} contentContainerStyle={{ paddingBottom: 24 }}>

            {/* KMUTNB */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>
                    King Mongkut's University of Technology North Bangkok (KMUTNB)
                </Text>
                <Text style={mainStyles.mutedText}>Currently studying Computer Education</Text>
                <ImageSlider
                    pad={0}
                    slides={[{ image: kmutnb1 }, { image: kmutnb2 }, { image: kmutnb3 }, { image: kmutnb4 }]}
                />
            </View>

            {/* Chanthaburi Technical College */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>Chanthaburi Technical College</Text>
                <Text style={mainStyles.mutedText}>Vocational Certificate / Diploma</Text>
                <ImageSlider
                    pad={0}
                    slides={[{ image: chan1 }, { image: chan2 }, { image: chan3 }]}
                />
            </View>

            {/* Tha Mai School */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>Tha Mai "Phunsawat Ratnukul" School</Text>
                <Text style={mainStyles.mutedText}>Lower Secondary</Text>
                <ImageSlider pad={0} slides={[{ image: th1 }]} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    sectionTitle: {
        fontSize: 18,
        fontFamily: fonts.bold,
        color: colors.accent,
        marginBottom: 6,
    },
});
