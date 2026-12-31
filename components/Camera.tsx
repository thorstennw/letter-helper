import { useEffect, useRef, useState } from "react";
import type { STRINGS } from "@/lib/strings";

/** Enough to read small print. The browser picks the closest size the camera has. */
const VIDEO: MediaTrackConstraints = {
  facingMode: { ideal: "environment" },
  width: { ideal: 2560 },
  height: { ideal: 1920 },
};

type Props = {
  strings: (typeof STRINGS)["en"];
  onPhoto: (video: HTMLVideoElement) => void;
  onUnavailable: () => void;
  onCancel: () => void;
};

/** Phones can reload the page while their camera app is open, so the camera runs in the page. */
export function Camera({ strings, onPhoto, onUnavailable, onCancel }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const reportUnavailable = useRef(onUnavailable);

  useEffect(() => {
    let closed = false;
    let stream: MediaStream | undefined;
    const stop = () => stream?.getTracks().forEach((track) => track.stop());

    async function open() {
      try {
        // Undefined on pages without HTTPS, which throws here like a refused permission.
        stream = await navigator.mediaDevices.getUserMedia({ video: VIDEO });
        // The permission can be granted after the person has left this view.
        if (closed) stop();
        else video.current!.srcObject = stream;
      } catch {
        if (!closed) reportUnavailable.current();
      }
    }
    open();

    return () => {
      closed = true;
      stop();
    };
  }, []);

  function capture() {
    setReady(false);
    onPhoto(video.current!);
  }

  return (
    <div className="camera">
      <p>{strings.cameraHint}</p>
      <video ref={video} autoPlay muted playsInline onLoadedData={() => setReady(true)} />
      <div className="camera-actions">
        <button type="button" className="primary" onClick={capture} disabled={!ready}>
          {strings.capture}
        </button>
        <button type="button" className="text-button" onClick={onCancel}>
          {strings.cancel}
        </button>
      </div>
    </div>
  );
}
