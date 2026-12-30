import { useFormContext, useWatch, Controller } from "react-hook-form";
import type { Draft } from "./useBooking";
export function Contact() {
  const {
    register,
    formState: { errors },
  } = useFormContext<Draft>();
  return (
    <>
      <label>
        Kontakt
        <input
          aria-invalid={!!errors.contact}
          aria-describedby="contact-error"
          {...register("contact", {
            validate: (v) => v.includes("@") || "Kontakt prüfen",
          })}
        />
      </label>
      <p role="alert" id="contact-error">
        {errors.contact?.message}
      </p>
    </>
  );
}
export function Delivery() {
  const { control, register } = useFormContext<Draft>();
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
