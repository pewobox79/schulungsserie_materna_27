import { useFormContext } from "react-hook-form";
import type { Draft } from "./useBooking";
export function Contact() {
  const { register } = useFormContext<Draft>();
  return (
    <label>
      Kontakt
      <input {...register("contact")} />
    </label>
  );
}
