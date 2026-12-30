import { useFormContext, useWatch } from "react-hook-form";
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
      <label>
        Format
        <select {...register("mode")}>
          <option value="online">Online</option>
          <option value="onsite">Vor Ort</option>
        </select>
      </label>
      {mode === "onsite" && (
        <label>
          Raum
          <input {...register("room")} />
        </label>
      )}
    </>
  );
}
