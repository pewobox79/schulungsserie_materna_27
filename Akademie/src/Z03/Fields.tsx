import { useFormContext } from "react-hook-form";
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
