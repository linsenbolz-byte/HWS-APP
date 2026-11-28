
import type { WorkMeasure } from "../types";

export const defaultWorkMeasures: WorkMeasure[] = [
  {
    id: "position-change",
    name: "Sitzposition wechseln",
    description: "Eine andere bequeme Sitzposition einnehmen.",
    isActive: true,
  },
  {
    id: "standing",
    name: "Steharbeit",
    description: "Für eine Weile im Stehen arbeiten.",
    isActive: true,
  },
  {
    id: "short-walk",
    name: "Kurz aufstehen",
    description: "Ein paar Schritte gehen und Bewegung in den Alltag bringen.",
    isActive: true,
  },
  {
    id: "seat-cushion",
    name: "Sitzkissen prüfen",
    description: "Die eigene Sitzunterlage bei Bedarf anpassen.",
    isActive: true,
  },
  {
    id: "left-arm-support",
    name: "Linke Armauflage prüfen",
    description: "Prüfen, ob der linke Arm bequem und entspannt aufliegt.",
    isActive: true,
  },
  {
    id: "desk-check",
    name: "Arbeitsplatz prüfen",
    description: "Sitzhöhe, Bildschirm und Arbeitsposition überprüfen.",
    isActive: true,
  },
];

