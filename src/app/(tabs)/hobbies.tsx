import { ScrollView, StyleSheet, Text, View } from "react-native";
import ImageSlider from "../../components/ImageSlider";
import { colors, fonts, mainStyles } from "../styles/style";

// รูปศิลปินที่ชอบ
const ejean = require("../images/ejean.jpg");
const niki = require("../images/niki.jpg");
const nikoRain = require("../images/niko_rain.jpg");
const chevy = require("../images/chevy.jpg");

// รูปแมวของผม 🐱
const cat1 = require("../images/20260619_212216.jpg");
const cat2 = require("../images/20260619_212226.jpg");
const cat3 = require("../images/IMG_20230903_214659.jpg");
const cat4 = require("../images/IMG_25650315_022526.jpg");
const cat5 = require("../images/IMG_25650502_181904.jpg");
const cat6 = require("../images/IMG_25650624_091136.jpg");
const cat7 = require("../images/IMG_25651114_112542.jpg");

// รูปเล่นเบส
const bass1 = require("../images/20260714_172325.jpg");
const bass2 = require("../images/20260716_004324.jpg");

// รูปถ่ายภาพ
const photo1 = require("../images/20260602_095656.jpg");
const photo2 = require("../images/20260602_100031.jpg");
const photo3 = require("../images/20260602_100430.jpg");
const photo4 = require("../images/20260616_133316.jpg");
const photo5 = require("../images/IMG_20251205_163625.jpg");
const photo6 = require("../images/IMG_20251201_183435.jpg");
const photo7 = require("../images/IMG_20260311_183105_689.jpg");

// รูปเล่นบาส
const basketball1 = require("../images/1757510976148.jpg");

export default function Hobbies() {
    return (
        <ScrollView style={mainStyles.container} contentContainerStyle={{ paddingBottom: 24 }}>

            {/* Music */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>Listening to Music</Text>
                <Text style={mainStyles.mutedText}>
                    I love listening to music. My favorite artists are Ejean, NIKI, chevy, niko rain.
                </Text>
                <ImageSlider
                    pad={0}
                    slides={[
                        { image: ejean, caption: "Ejean" },
                        { image: niki, caption: "NIKI" },
                        { image: chevy, caption: "chevy" },
                        { image: nikoRain, caption: "niko rain" },
                    ]}
                />
            </View>

            {/* Bass */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>Playing Bass</Text>
                <Text style={mainStyles.mutedText}>I'm interested in playing bass.</Text>
                <ImageSlider pad={0} slides={[{ image: bass1 }, { image: bass2 }]} />
            </View>

            {/* Photography */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>Photography</Text>
                <Text style={mainStyles.mutedText}>Some of my favorite shots.</Text>
                <ImageSlider
                    pad={0}
                    slides={[
                        { image: photo1 },
                        { image: photo2 },
                        { image: photo3 },
                        { image: photo4 },
                        { image: photo5 },
                        { image: photo6 },
                        { image: photo7 },
                    ]}
                />
            </View>

            {/* Pets */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>Pets</Text>
                <Text style={mainStyles.mutedText}>These are my cats.</Text>
                <ImageSlider
                    pad={0}
                    slides={[
                        { image: cat1 },
                        { image: cat2 },
                        { image: cat3 },
                        { image: cat4 },
                        { image: cat5 },
                        { image: cat6 },
                        { image: cat7 },
                    ]}
                />
            </View>

            {/* Basketball */}
            <View style={mainStyles.card}>
                <Text style={styles.sectionTitle}>Basketball</Text>
                <Text style={mainStyles.mutedText}>Playing basketball with the team.</Text>
                <ImageSlider pad={0} slides={[{ image: basketball1 }]} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    sectionTitle: {
        fontSize: 20,
        fontFamily: fonts.bold,
        color: colors.accent,
        marginBottom: 6,
    },
});
