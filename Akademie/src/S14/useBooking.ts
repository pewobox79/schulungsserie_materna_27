import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { schema, type Draft, type Valid } from "./model";
export type { Draft };
export function useBooking() {
  const form = useForm<Draft, unknown, Valid>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      days: "1",
      contact: "",
      mode: "online",
      room: "",
      people: [{ name: "", email: "" }],
    },
  });
  const submit = form.handleSubmit((data) => console.log(data));
  return { form, submit };
}
