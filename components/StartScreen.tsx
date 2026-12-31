import { browserStore, photoEnded, photoStarted } from "@/lib/interruptedPhoto";
import { IMAGE_TYPES } from "@/lib/readResponse";
import { SAMPLE_IDS, type SampleId } from "@/lib/samples";
import type { STRINGS } from "@/lib/strings";

type Props = {
  strings: (typeof STRINGS)["en"];
  error?: string;
  onCamera: () => void;
  onPhoto: (file: File) => void;
  onSample: (id: SampleId) => void;
};

/** React has no prop for the cancel event of file inputs. */
function watchCancel(input: HTMLInputElement) {
  const onCancel = () => photoEnded(browserStore());
  input.addEventListener("cancel", onCancel);
  return () => input.removeEventListener("cancel", onCancel);
}

export function StartScreen({ strings, error, onCamera, onPhoto, onSample }: Props) {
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
        <div className="photo-actions">
          <button type="button" className="primary" onClick={onCamera}>
            {strings.takePhoto}
          </button>
          <label className="photo-button">
            {strings.choosePhoto}
            <input
              type="file"
              // Phones also offer their camera app here. HEIC is left to the browser to convert or refuse.
              accept={[...IMAGE_TYPES, "image/heic"].join(",")}
              onClick={() => photoStarted(browserStore())}
              ref={watchCancel}
              onChange={(event) => {
                photoEnded(browserStore());
                const file = event.target.files?.[0];
                if (file) onPhoto(file);
                // Lets the same photo be chosen again after an error.
                event.target.value = "";
              }}
            />
          </label>
        </div>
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
