import {
  useFormContext,
  useWatch,
  Controller,
  useFieldArray,
} from "react-hook-form";
import type { Draft, Valid } from "./model";
export function Contact() {
  const {
    register,
    formState: { errors },
  } = useFormContext<Draft, unknown, Valid>();
  return (
    <>
      <label>
        Kontakt
        <input
          aria-invalid={!!errors.contact}
          aria-describedby="contact-error"
          {...register("contact")}
        />
      </label>
      <p role="alert" id="contact-error">
        {errors.contact?.message}
      </p>
      <label>
        Erinnerung in Tagen
        <input {...register("days")} />
        <span role="alert">{errors.days?.message}</span>
      </label>
    </>
  );
}
export function Delivery() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<Draft, unknown, Valid>();
  const mode = useWatch({ control, name: "mode" });
  return (
    <>
      <Controller
        name="mode"
        control={control}
        render={({ field }) => (
          <FormatPicker
            current={field.value}
            choose={field.onChange}
            leave={field.onBlur}
            focus={field.ref}
          />
        )}
      />
      {mode === "onsite" && (
        <label>
          Raum
          <input {...register("room")} />
          <span role="alert">{errors.room?.message}</span>
        </label>
      )}
    </>
  );
}
function FormatPicker(p: {
  current: Draft["mode"];
  choose: (v: Draft["mode"]) => void;
  leave: () => void;
  focus: (e: HTMLSelectElement | null) => void;
}) {
  return (
    <label>
      Format
      <select
        ref={p.focus}
        value={p.current}
        onChange={(e) =>
          p.choose(e.target.value === "onsite" ? "onsite" : "online")
        }
        onBlur={p.leave}
      >
        <option value="online">Online</option>
        <option value="onsite">Vor Ort</option>
      </select>
    </label>
  );
}
export function People() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<Draft, unknown, Valid>();
  const { fields, append, remove } = useFieldArray({ control, name: "people" });
  return (
    <fieldset>
      <legend>Teilnehmer</legend>
      {fields.map((row, i) => (
        <div className="row" key={row.id}>
          <label>
            Name {i + 1}
            <input {...register(`people.${i}.name`)} />
            <span role="alert">{errors.people?.[i]?.name?.message}</span>
          </label>
          <label>
            E-Mail {i + 1}
            <input {...register(`people.${i}.email`)} />
            <span role="alert">{errors.people?.[i]?.email?.message}</span>
          </label>
          <button
            type="button"
            disabled={fields.length === 1}
            onClick={() => remove(i)}
          >
            Entfernen
          </button>
        </div>
      ))}
      <button
        type="button"
        disabled={fields.length >= 4}
        onClick={() => append({ name: "", email: "" })}
      >
        Person hinzufügen
      </button>
    </fieldset>
  );
}
export function Estimate({ price }: { price: number }) {
  const { control } = useFormContext<Draft, unknown, Valid>();
  const people = useWatch({ control, name: "people" });
  return (
    <output>
      {people.length} Plätze · {people.length * price} €
    </output>
  );
}
export function DraftActions() {
  const {
    reset,
    formState: { isDirty },
  } = useFormContext<Draft, unknown, Valid>();
  return (
    <div>
      <small>{isDirty ? "Geändert" : "Unverändert"}</small>{" "}
      <button type="button" onClick={() => reset()}>
        Verwerfen
      </button>
    </div>
  );
}
