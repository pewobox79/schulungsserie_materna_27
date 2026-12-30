import { useForm } from "react-hook-form";
export type Draft = {
  contact: string;
  mode: "online" | "onsite";
  room: string;
  people: { name: string; email: string }[];
};
export function useBooking() {
  const form = useForm<Draft>({
    mode: "onBlur",
    defaultValues: {
      contact: "",
      mode: "online",
      room: "",
      people: [{ name: "", email: "" }],
    },
  });
  const submit = form.handleSubmit((data) => console.log("Entwurf", data));
  return { form, submit };
}
