
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";

import { defaultWorkMeasures } from "../src/data/defaultMeasures";

const ORANGE = "#FF6B35";
const DARK = "#17191D";
const LIGHT = "#F4F1E9";
const GREEN = "#91BFA5";

type Section = "Start" | "BOLZWERK" | "HEIMVORTEIL" | "SITZPLATZ-POLIZEI";

export default function HomeScreen() {
  const [section, setSection] = useState<Section>("Start");
  const [workActive, setWorkActive] = useState(false);
  const [selectedMeasures, setSelectedMeasures] = useState<string[]>(
    defaultWorkMeasures.map((measure) => measure.id)
  );

  function toggleMeasure(id: string) {
    setSelectedMeasures((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function renderHeader() {
    return (
      <View style={styles.header}>
        <Text style={styles.logo}>HALS ÜBER KOPF</Text>
        <Text style={styles.slogan}>
          DIE BANDSCHEIBE BESTIMMT NICHT MEIN LEBEN.
        </Text>
      </View>
    );
  }

  function renderBack() {
    return (
      <Pressable onPress={() => setSection("Start")} style={styles.back}>
        <Text style={styles.backText}>‹ Zurück zur Startseite</Text>
      </Pressable>
    );
  }

  function renderStart() {
    return (
      <>
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>Servus!</Text>
          <Text style={styles.welcomeText}>
            Genug herumgewirbelt. Jetzt wird was bewegt!
          </Text>
        </View>

        <Text style={styles.heading}>DEINE BEREICHE</Text>

        <Pressable
          style={styles.card}
          onPress={() => setSection("BOLZWERK")}
        >
          <Text style={styles.icon}>🏋️</Text>
          <View style={styles.cardText}>
            <Text style={[styles.cardTitle, { color: ORANGE }]}>
              BOLZWERK
            </Text>
            <Text style={styles.cardSubtitle}>
              Krafttraining im Fitnessstudio
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Pressable
          style={styles.card}
          onPress={() => setSection("HEIMVORTEIL")}
        >
          <Text style={styles.icon}>🏠</Text>
          <View style={styles.cardText}>
            <Text style={[styles.cardTitle, { color: GREEN }]}>
              HEIMVORTEIL
            </Text>
            <Text style={styles.cardSubtitle}>
              Deine eigenen Physioübungen
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Pressable
          style={styles.card}
          onPress={() => setSection("SITZPLATZ-POLIZEI")}
        >
          <Text style={styles.icon}>🪑</Text>
          <View style={styles.cardText}>
            <Text style={[styles.cardTitle, { color: "#E9A84A" }]}>
              SITZPLATZ-POLIZEI
            </Text>
            <Text style={styles.cardSubtitle}>
              Bewegung und Ergonomie im Alltag
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Text style={styles.footer}>
          Bolz liefert. Wirbel inklusive!
        </Text>
      </>
    );
  }

  function renderWorkplace() {
    return (
      <>
        {renderBack()}
        <Text style={styles.pageTitle}>🪑 SITZPLATZ-POLIZEI</Text>
        <Text style={styles.description}>
          Dein Arbeitsplatz. Deine Maßnahmen. Deine Entscheidung.
        </Text>

        <View style={styles.workCard}>
          <Text style={styles.workTitle}>
            {workActive ? "Arbeitstag läuft!" : "Bereit für den Arbeitstag?"}
          </Text>

          <Text style={styles.workSubtitle}>
            {workActive
              ? "Deine ausgewählten Maßnahmen stehen bereit."
              : "Starte deinen persönlichen Ergonomie-Begleiter."}
          </Text>

          <Pressable
            style={styles.startButton}
            onPress={() => setWorkActive(!workActive)}
          >
            <Text style={styles.startButtonText}>
              {workActive ? "ARBEITSTAG BEENDEN" : "ARBEITSTAG STARTEN"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.heading}>MEINE MASSNAHMEN</Text>
        <Text style={styles.description}>
          Tippe auf eine Maßnahme, um sie auszuwählen oder abzuwählen.
        </Text>

        {defaultWorkMeasures.map((measure) => {
          const selected = selectedMeasures.includes(measure.id);

          return (
            <Pressable
              key={measure.id}
              style={styles.measureCard}
              onPress={() => toggleMeasure(measure.id)}
            >
              <View style={styles.measureText}>
                <Text style={styles.measureTitle}>{measure.name}</Text>
                <Text style={styles.measureDescription}>
                  {measure.description}
                </Text>
              </View>
              <Text style={styles.check}>
                {selected ? "☑" : "☐"}
              </Text>
            </Pressable>
          );
        })}

        <Text style={styles.note}>
          Hinweis: Diese Liste enthält persönliche Alltagserinnerungen,
          keine medizinischen Therapieanweisungen.
        </Text>
      </>
    );
  }

  function renderOtherSection() {
    const isHome = section === "HEIMVORTEIL";

    return (
      <>
        {renderBack()}
        <Text style={styles.pageTitle}>
          {isHome ? "🏠 HEIMVORTEIL" : "🏋️ BOLZWERK"}
        </Text>
        <View style={styles.workCard}>
          <Text style={styles.workTitle}>
            {isHome ? "Deine Übungen für zuhause" : "Dein Studiotraining"}
          </Text>
          <Text style={styles.workSubtitle}>
            {isHome
              ? "Hier verwaltest du später deine selbst eingetragenen und von deinem Physiotherapeuten freigegebenen Übungen."
              : "Hier verwaltest du später deine Übungen, Trainingspläne und Trainingsfortschritte."}
          </Text>
        </View>
        <Text style={styles.note}>
          Dieser Bereich wird als nächstes ausgebaut. Es werden keine
          medizinischen Übungen automatisch vorgegeben.
        </Text>
      </>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <ScrollView contentContainerStyle={styles.content}>
        {section === "Start" && renderStart()}
        {section === "SITZPLATZ-POLIZEI" && renderWorkplace()}
        {(section === "BOLZWERK" || section === "HEIMVORTEIL") &&
          renderOtherSection()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 15,
    backgroundColor: DARK,
  },
  content: {
    padding: 22,
    paddingTop: 15,
    paddingBottom: 40,
  },
  logo: {
    color: LIGHT,
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: 1,
  },
  slogan: {
    color: ORANGE,
    fontSize: 10,
    fontWeight: "bold",
    marginTop: 7,
    letterSpacing: 1,
  },
  welcome: {
    backgroundColor: "#252930",
    padding: 20,
    borderRadius: 18,
    marginTop: 15,
    marginBottom: 28,
  },
  welcomeTitle: {
    color: LIGHT,
    fontSize: 24,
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
    marginBottom: 13,
    marginTop: 20,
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
  footer: {
    color: GREEN,
    textAlign: "center",
    marginTop: 35,
    fontWeight: "bold",
  },
  back: {
    paddingVertical: 12,
  },
  backText: {
    color: ORANGE,
    fontSize: 15,
    fontWeight: "bold",
  },
  pageTitle: {
    color: LIGHT,
    fontSize: 23,
    fontWeight: "900",
    marginTop: 15,
    marginBottom: 12,
  },
  description: {
    color: "#B8BBC2",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
  },
  workCard: {
    backgroundColor: "#252930",
    padding: 20,
    borderRadius: 18,
    marginTop: 12,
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
  measureCard: {
    backgroundColor: "#252930",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  measureText: {
    flex: 1,
  },
  measureTitle: {
    color: LIGHT,
    fontSize: 15,
    fontWeight: "bold",
  },
  measureDescription: {
    color: "#B8BBC2",
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },
  check: {
    color: GREEN,
    fontSize: 25,
    marginLeft: 12,
  },
  note: {
    color: "#B8BBC2",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 20,
  },
});
