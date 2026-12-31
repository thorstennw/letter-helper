import type { Language } from "./letter.ts";
import type { ReadError } from "./readResponse.ts";

type Strings = {
  title: string;
  intro: string;
  takePhoto: string;
  choosePhoto: string;
  cameraHint: string;
  capture: string;
  cancel: string;
  privacy: string;
  trySample: string;
  samples: Record<"appointment" | "bill" | "decision", string>;
  reading: string;
  from: string;
  request: string;
  dates: string;
  noDates: string;
  steps: string;
  noSteps: string;
  show: string;
  notFound: string;
  notCalculated: string;
  addToCalendar: string;
  letterText: string;
  yourPhoto: string;
  disclaimer: string;
  startOver: string;
  sampleNote: string;
  errors: Record<ReadError | "unreadable_file" | "photo_lost" | "no_camera", string>;
};

export const STRINGS: Record<Language, Strings> = {
  en: {
    title: "What does this letter want from me?",
    intro:
      "Take a photo of an official letter. You get three answers in plain English, and you can see exactly where the letter says so.",
    takePhoto: "Take a photo",
    choosePhoto: "Choose a photo",
    cameraHint: "Fit the whole page in the picture and hold still.",
    capture: "Take photo and read it",
    cancel: "Cancel",
    privacy:
      "Your photo is sent to an AI service in the EU to be read. We don't save the photo, the letter or the answers. Photograph one page, and cover anything you don't want to send.",
    trySample: "Or try a made-up letter",
    samples: {
      appointment: "Appointment at the migration office",
      bill: "Electricity bill",
      decision: "Child benefit refused",
    },
    reading: "Reading your letter. This takes a few seconds.",
    from: "Letter from",
    request: "What do they want?",
    dates: "By when?",
    noDates: "The letter gives no date to keep.",
    steps: "What do I do next?",
    noSteps: "The letter doesn't ask you to do anything.",
    show: "Show in the letter",
    notFound: "We couldn't find this in the letter. Check it yourself before you rely on it.",
    notCalculated:
      "The letter prints no exact date, so we don't work one out. Ask the sender or an advice centre for the last possible day.",
    addToCalendar: "Add to calendar",
    letterText: "What the letter says",
    yourPhoto: "The letter as a picture",
    disclaimer:
      "An AI reads the letter and can make mistakes. Compare dates and amounts with the original. This is not legal advice.",
    startOver: "Read another letter",
    sampleNote: "This is a made-up letter with saved answers.",
    errors: {
      bad_image: "That picture can't be read. Choose a JPG, PNG or WebP photo.",
      unreadable_file: "Your browser can't open this file. Choose a JPG, PNG or WebP photo.",
      photo_lost: "Your phone reloaded this page while the camera was open, so the photo was lost. Use \"Take a photo\" here instead, or choose a photo you have already taken.",
      no_camera: "This page can't use your camera. Allow the camera in your browser, or take the photo with your camera app and choose it here.",
      not_a_letter: "We couldn't find a readable letter in this photo. Try again in good light, with the whole page in the picture.",
      visitor_limit: "You've read 5 letters today, which is the daily limit. You can read more tomorrow. The made-up letters still work.",
      total_limit: "Today's letters are used up for everyone. Come back tomorrow. The made-up letters still work.",
      failed: "Reading the letter didn't work. Try again in a moment.",
    },
  },
  de: {
    title: "Was will dieser Brief von mir?",
    intro:
      "Fotografieren Sie einen Brief vom Amt. Sie bekommen drei Antworten in einfachem Deutsch und sehen genau, wo das im Brief steht.",
    takePhoto: "Foto machen",
    choosePhoto: "Foto auswählen",
    cameraHint: "Die ganze Seite muss im Bild sein. Halten Sie das Handy ruhig.",
    capture: "Aufnehmen und lesen",
    cancel: "Abbrechen",
    privacy:
      "Ihr Foto geht zum Lesen an einen KI-Dienst in der EU. Wir speichern weder das Foto noch den Brief oder die Antworten. Fotografieren Sie eine Seite, und decken Sie ab, was Sie nicht senden möchten.",
    trySample: "Oder einen erfundenen Brief ausprobieren",
    samples: {
      appointment: "Termin beim Amt für Migration",
      bill: "Stromrechnung",
      decision: "Kindergeld abgelehnt",
    },
    reading: "Ihr Brief wird gelesen. Das dauert ein paar Sekunden.",
    from: "Brief von",
    request: "Was wollen die von mir?",
    dates: "Bis wann?",
    noDates: "Im Brief steht kein Termin, den Sie einhalten müssen.",
    steps: "Was mache ich jetzt?",
    noSteps: "Der Brief verlangt nichts von Ihnen.",
    show: "Im Brief zeigen",
    notFound: "Das haben wir im Brief nicht gefunden. Prüfen Sie es selbst, bevor Sie sich darauf verlassen.",
    notCalculated:
      "Im Brief steht kein genaues Datum. Deshalb rechnen wir keines aus. Fragen Sie den Absender oder eine Beratungsstelle nach dem letzten möglichen Tag.",
    addToCalendar: "In den Kalender",
    letterText: "Das steht im Brief",
    yourPhoto: "Der Brief als Bild",
    disclaimer:
      "Eine KI liest den Brief und kann Fehler machen. Vergleichen Sie Daten und Beträge mit dem Original. Das ist keine Rechtsberatung.",
    startOver: "Anderen Brief lesen",
    sampleNote: "Das ist ein erfundener Brief mit gespeicherten Antworten.",
    errors: {
      bad_image: "Dieses Bild lässt sich nicht lesen. Wählen Sie ein Foto als JPG, PNG oder WebP.",
      unreadable_file: "Ihr Browser kann diese Datei nicht öffnen. Wählen Sie ein Foto als JPG, PNG oder WebP.",
      photo_lost: "Ihr Handy hat diese Seite neu geladen, während die Kamera offen war. Dabei ging das Foto verloren. Nutzen Sie stattdessen hier „Foto machen“, oder wählen Sie ein fertiges Foto aus.",
      no_camera: "Diese Seite kann Ihre Kamera nicht nutzen. Erlauben Sie die Kamera im Browser, oder machen Sie das Foto mit Ihrer Kamera-App und wählen Sie es hier aus.",
      not_a_letter: "Auf dem Foto ist kein lesbarer Brief. Versuchen Sie es noch einmal bei gutem Licht und mit der ganzen Seite im Bild.",
      visitor_limit: "Sie haben heute 5 Briefe gelesen. Mehr geht an einem Tag nicht. Morgen können Sie weitere lesen. Die erfundenen Briefe funktionieren weiter.",
      total_limit: "Für heute sind alle Briefe aufgebraucht. Kommen Sie morgen wieder. Die erfundenen Briefe funktionieren weiter.",
      failed: "Das Lesen hat nicht geklappt. Versuchen Sie es gleich noch einmal.",
    },
  },
};
