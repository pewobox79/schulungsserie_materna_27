import { useForm } from "react-hook-form";
export type Draft = { contact: string };
export function useBooking() {
  const form = useForm<Draft>({
    mode: "onBlur",
    defaultValues: { contact: "" },
  });
  const submit = form.handleSubmit((data) => console.log("Entwurf", data));
  return { form, submit };
}
