import { useForm } from "react-hook-form";
import { schema, type Draft } from "./model";
export type { Draft };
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
  const submit = form.handleSubmit((data) =>
    console.log(schema.safeParse(data)),
  );
  return { form, submit };
}
