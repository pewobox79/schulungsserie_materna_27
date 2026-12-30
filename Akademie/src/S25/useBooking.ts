import { zodResolver } from "@hookform/resolvers/zod";
import { catalog, details, orders } from "./queries";
import { client } from "../client";
import { useMutation } from "@tanstack/react-query";
import { request, ApiError } from "../api";
import { receiptSchema, type Payload } from "./model";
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
  const mutation = useMutation({
    mutationFn: async (payload: Payload) =>
      receiptSchema.parse(await request("orders", payload)),
    onSuccess: async ({ course }) => {
      client.setQueryData(details(course.id).queryKey, course);
      await Promise.all([
        client.invalidateQueries({ queryKey: catalog.queryKey }),
        client.invalidateQueries({ queryKey: orders.queryKey }),
      ]);
      form.reset();
    },
    onError: async (err) => {
      if (err instanceof ApiError && err.field === "contact") {
        form.setError("contact", { type: "server", message: err.message });
        return;
      }
      if (err instanceof ApiError && err.status === 409)
        await Promise.all([
          client.invalidateQueries({ queryKey: catalog.queryKey }),
          client.invalidateQueries({ queryKey: details(courseId).queryKey }),
        ]);
    },
  });
  const submit = form.handleSubmit((data) => {
    if (data.people.length > free) {
      form.setError("root.capacity", { message: "Zu wenige Plätze" });
      return;
    }
    mutation.mutate(toRequest(courseId, data));
  });
  return { form, submit, mutation };
}
