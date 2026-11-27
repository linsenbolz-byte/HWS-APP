
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from "react-native";

const ORANGE = "#FF6B35";
const DARK = "#17191D";
const LIGHT = "#F4F1E9";
const GREEN = "#91BFA5";

export default function HomeScreen() {
  const [workActive, setWorkActive] = useState(false);

  const sections = [
    {
      title: "BOLZWERK",
      subtitle: "Krafttraining im Fitnessstudio",
      icon: "🏋️",
      color: ORANGE,
    },
    {
      title: "HEIMVORTEIL",
      subtitle: "Deine Physiotherapieübungen",
      icon: "🏠",
      color: GREEN,
    },
    {
      title: "SITZPLATZ-POLIZEI",
      subtitle: "Bewegung und Ergonomie im Alltag",
      icon: "🪑",
      color: "#E9A84A",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>HALS ÜBER KOPF</Text>

        <Text style={styles.slogan}>
          DIE BANDSCHEIBE BESTIMMT NICHT MEIN LEBEN.
        </Text>

        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>
            Servus Sebastian!
          </Text>
          <Text style={styles.welcomeText}>
            Genug herumgewirbelt. Jetzt wird was bewegt!
          </Text>
        </View>

        <Text style={styles.heading}>DEINE BEREICHE</Text>

        {sections.map((section) => (
          <Pressable
            key={section.title}
            style={styles.card}
            onPress={() =>
              Alert.alert(
                section.title,
                "Dieser Bereich wird als Nächstes entwickelt."
              )
            }
          >
            <Text style={styles.icon}>{section.icon}</Text>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { color: section.color }]}>
                {section.title}
              </Text>
              <Text style={styles.cardSubtitle}>
                {section.subtitle}
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

        <Text style={styles.heading}>DEIN ARBEITSTAG</Text>

        <View style={styles.workCard}>
          <Text style={styles.workTitle}>
            {workActive
              ? "Arbeitstag läuft"
              : "Bereit für den Arbeitstag?"}
          </Text>

          <Text style={styles.workSubtitle}>
            {workActive
              ? "Denk an regelmäßige Positionswechsel!"
              : "Starte deinen persönlichen Ergonomie-Begleiter."}
          </Text>

          <Pressable
            style={styles.startButton}
            onPress={() => setWorkActive(!workActive)}
          >
            <Text style={styles.startButtonText}>
              {workActive
                ? "ARBEITSTAG BEENDEN"
                : "ARBEITSTAG STARTEN"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Bolz liefert. Wirbel inklusive!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK,
  },
  content: {
    padding: 22,
    paddingTop: 35,
  },
  logo: {
    color: LIGHT,
    fontSize: 29,
    fontWeight: "900",
    letterSpacing: 1,
  },
  slogan: {
    color: ORANGE,
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 8,
    letterSpacing: 1,
  },
  welcome: {
    backgroundColor: "#252930",
    padding: 20,
    borderRadius: 18,
    marginTop: 30,
    marginBottom: 30,
  },
  welcomeTitle: {
    color: LIGHT,
    fontSize: 23,
    fontWeight: "bold",
  },
  welcomeText: {
    color: "#B8BBC2",
    marginTop: 8,
    fontSize: 14,
  },
  heading: {
    color: LIGHT,
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 14,
    marginTop: 12,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#252930",
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    fontSize: 30,
    marginRight: 15,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "900",
  },
  cardSubtitle: {
    color: "#B8BBC2",
    fontSize: 12,
    marginTop: 5,
  },
  arrow: {
    color: LIGHT,
    fontSize: 28,
  },
  workCard: {
    backgroundColor: "#252930",
    padding: 20,
    borderRadius: 18,
    marginTop: 4,
  },
  workTitle: {
    color: LIGHT,
    fontSize: 19,
    fontWeight: "bold",
  },
  workSubtitle: {
    color: "#B8BBC2",
    marginTop: 8,
    lineHeight: 20,
  },
  startButton: {
    backgroundColor: ORANGE,
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  startButtonText: {
    color: DARK,
    fontWeight: "900",
    fontSize: 13,
  },
  footer: {
    color: GREEN,
    textAlign: "center",
    marginTop: 35,
    marginBottom: 25,
    fontWeight: "bold",
  },
});
