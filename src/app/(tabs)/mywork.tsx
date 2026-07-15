import { ScrollView, StyleSheet, Text, View } from "react-native";
import ImageSlider, { Slide } from "../../components/ImageSlider";
import { colors, fonts, mainStyles } from "../styles/style";

const server1 = require("../images/20260420_3.jpg");
const server2 = require("../images/20260423_2.jpg");
const server3 = require("../images/20260422_1.jpg");

const web_server1 = require("../images/20260518_1.jpg");
const web_server2 = require("../images/20260520_1.jpg");
const web_server3 = require("../images/20260520_2.jpg");

const sandi1 = require("../images/sandi1.jpg");
const sandi2 = require("../images/sandi2.jpg");

const robot1 = require("../images/robot1.jpg");
const robot2 = require("../images/robot2.jpg");
const robot3 = require("../images/robot3.jpg");

const unity1 = require("../images/game1.jpg");

const internship1 = require("../images/internship1.jpg");
const internship2 = require("../images/internship2.jpg");

type Work = {
  title: string;
  desc: string;
  tags?: string[];
  slides: Slide[];
};

const works: Work[] = [
  {
    title: "Image Storage Server",
    desc: "Built a server for storing images (like Google Photos) for Chanthaburi Technical College.",
    tags: ["Ubuntu Server", "Nginx", "PHP", "MySQL", "Nextcloud"],
    slides: [{ image: server1 }, { image: server2 }, { image: server3 }],
  },
  {
    title: "Website + Server",
    desc: "Built and hosted the official website of Chanthaburi Technical College.",
    tags: ["Ubuntu Server", "Apache", "PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    slides: [{ image: web_server1 }, { image: web_server2 }, { image: web_server3 }],
  },
  {
    title: "Backend Developer",
    desc: "Backend design and development for the Sandee Company application.",
    tags: ["PostgreSQL", "TypeScript", "Node.js"],
    slides: [{ image: sandi1 }, { image: sandi2 }],
  },
  {
    title: "2023 Vocational Robotics Innovation Competition",
    desc: "Role: Robot Programmer. Achievement: Bronze Medal (Honorable Mention), Industrial Autonomous Robot category, Vocational Education level.",
    tags: ["Arduino"],
    slides: [{ image: robot1 }, { image: robot2 }, { image: robot3 }],
  },
  {
    title: "Game Development",
    desc: "Researched and developed a Tower Defense game using the Unity engine.",
    tags: ["Unity"],
    slides: [{ image: unity1 }],
  },
  {
    title: "Vocational Internship Experience",
    desc: "Responsible for the repair and maintenance of computers, laptops, and printers.",
    tags: ["Repair and Maintenance"],
    slides: [{ image: internship1 }, { image: internship2 }],
  },
];

export default function MyWork() {
  return (
    <ScrollView style={mainStyles.container} contentContainerStyle={{ paddingBottom: 24 }}>

      {works.map((w, i) => (
        <View key={i} style={mainStyles.card}>
          <Text style={styles.sectionTitle}>{w.title}</Text>
          <Text style={[mainStyles.bodyText, { marginTop: 4 }]}>{w.desc}</Text>
          {w.tags ? (
            <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 10 }}>
              {w.tags.map((t, j) => (
                <Text key={j} style={styles.tag}>
                  {t}
                </Text>
              ))}
            </View>
          ) : null}
          <ImageSlider pad={0} slides={w.slides} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.accent,
  },
  tag: {
    backgroundColor: "rgba(139,92,246,0.15)",
    borderWidth: 1,
    borderColor: colors.accent,
    color: colors.accent,
    fontFamily: fonts.medium,
    fontSize: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 6,
    overflow: "hidden",
  },
});
