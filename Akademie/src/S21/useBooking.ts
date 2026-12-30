import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { schema, toRequest, type Draft, type Valid } from "./model";
export type { Draft };
export function useBooking(courseId: string, free: number) {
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
  const submit = form.handleSubmit((data) => {
    if (data.people.length > free) {
      form.setError("root.capacity", { message: "Zu wenige Plätze" });
      return;
    }
    console.log(toRequest(courseId, data));
  });
  return { form, submit };
}
