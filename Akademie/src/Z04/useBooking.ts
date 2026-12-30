import { useForm } from "react-hook-form";
export type Draft = {
  contact: string;
  mode: "online" | "onsite";
  room: string;
};
export function useBooking() {
  const form = useForm<Draft>({
    mode: "onBlur",
    defaultValues: { contact: "", mode: "online", room: "" },
  });
  const submit = form.handleSubmit((data) => console.log("Entwurf", data));
  return { form, submit };
}
