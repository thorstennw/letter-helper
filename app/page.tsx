"use client";

import { useEffect, useRef, useState } from "react";
import { Camera } from "@/components/Camera";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Result } from "@/components/Result";
import { StartScreen } from "@/components/StartScreen";
import { browserStore, takeInterruptedPhoto } from "@/lib/interruptedPhoto";
import { preparePhoto } from "@/lib/photo";
import type { ReadError, ReadResponse } from "@/lib/readResponse";
import { sampleImage, SAMPLES, type SampleId } from "@/lib/samples";
import { STRINGS } from "@/lib/strings";
import { useLanguage } from "@/lib/useLanguage";
import type { CheckedReading } from "@/lib/verify";

type View =
  | { name: "start"; error?: ReadError | "unreadable_file" | "photo_lost" | "no_camera" }
  | { name: "camera" }
  | { name: "reading"; image: string }
  | { name: "photo"; image: string; reading: CheckedReading }
  | { name: "sample"; id: SampleId };

export default function HomePage() {
  const [language, setLanguage] = useLanguage();
  const [view, setView] = useState<View>({ name: "start" });
  const top = useRef<HTMLElement>(null);
  const strings = STRINGS[language];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the server can't know this, so it has to wait for the browser
    if (takeInterruptedPhoto(browserStore())) setView({ name: "start", error: "photo_lost" });
  }, []);

  // Each view replaces the last, so screen readers and the scroll position start over with it.
  useEffect(() => {
    if (view.name === "start" && !view.error) return;
    top.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [view]);

  async function read(source: File | HTMLVideoElement) {
    let photo: Blob;
    try {
      photo = await preparePhoto(source);
    } catch {
      setView({ name: "start", error: "unreadable_file" });
      return;
    }
    const image = URL.createObjectURL(photo);
    setView({ name: "reading", image });
    try {
      const response = await fetch(`/api/read?language=${language}`, {
        method: "POST",
        headers: { "Content-Type": photo.type },
        body: photo,
      });
      const body: ReadResponse = await response.json();
      if ("error" in body) {
        URL.revokeObjectURL(image);
        setView({ name: "start", error: body.error });
      } else {
        setView({ name: "photo", image, reading: body.reading });
      }
    } catch {
      URL.revokeObjectURL(image);
      setView({ name: "start", error: "failed" });
    }
  }

  function startOver() {
    if (view.name === "photo") URL.revokeObjectURL(view.image);
    setView({ name: "start" });
  }

  // The answers for a photo exist only in the language they were asked for in.
  const canSwitchLanguage = view.name === "start" || view.name === "sample";

  return (
    <>
      <header className="site-header">
        <button type="button" className="site-name" onClick={startOver} disabled={view.name === "reading"}>
          Letter Helper
        </button>
        {canSwitchLanguage && <LanguageSwitch language={language} onChange={setLanguage} />}
      </header>
      <main ref={top} tabIndex={-1}>
        {view.name === "start" && (
          <StartScreen
            strings={strings}
            error={view.error && strings.errors[view.error]}
            onCamera={() => setView({ name: "camera" })}
            onPhoto={read}
            onSample={(id) => setView({ name: "sample", id })}
          />
        )}
        {view.name === "camera" && (
          <Camera
            strings={strings}
            onPhoto={read}
            onUnavailable={() => setView({ name: "start", error: "no_camera" })}
            onCancel={startOver}
          />
        )}
        {view.name === "reading" && (
          <div className="reading">
            <p role="status">{strings.reading}</p>
            {/* eslint-disable-next-line @next/next/no-img-element -- a local photo, nothing to optimise */}
            <img src={view.image} alt="" />
          </div>
        )}
        {view.name === "photo" && (
          <Result
            strings={strings}
            language={language}
            reading={view.reading}
            image={view.image}
            onStartOver={startOver}
          />
        )}
        {view.name === "sample" && (
          <Result
            key={language}
            strings={strings}
            language={language}
            reading={SAMPLES[view.id][language]}
            image={sampleImage(view.id)}
            note={strings.sampleNote}
            onStartOver={startOver}
          />
        )}
      </main>
    </>
  );
}
