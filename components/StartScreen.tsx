import { IMAGE_TYPES } from "@/lib/readResponse";
import { SAMPLE_IDS, type SampleId } from "@/lib/samples";
import type { STRINGS } from "@/lib/strings";

type Props = {
  strings: (typeof STRINGS)["en"];
  error?: string;
  onPhoto: (file: File) => void;
  onSample: (id: SampleId) => void;
};

export function StartScreen({ strings, error, onPhoto, onSample }: Props) {
  return (
    <div className="start">
      <div>
        <h1>{strings.title}</h1>
        <p className="intro">{strings.intro}</p>
        {error && (
          <p role="alert" className="alert">
            {error}
          </p>
        )}
        <label className="photo-button">
          {strings.takePhoto}
          <input
            type="file"
            // Phones also offer the camera. HEIC is left to the browser to convert or refuse.
            accept={[...IMAGE_TYPES, "image/heic"].join(",")}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onPhoto(file);
              // Lets the same photo be chosen again after an error.
              event.target.value = "";
            }}
          />
        </label>
        <p className="privacy">{strings.privacy}</p>
      </div>
      <section className="samples">
        <h2>{strings.trySample}</h2>
        <ul>
          {SAMPLE_IDS.map((id) => (
            <li key={id}>
              <button type="button" onClick={() => onSample(id)}>
                {strings.samples[id]}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
