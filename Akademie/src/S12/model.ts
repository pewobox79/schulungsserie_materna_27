import { z } from "zod";
const email = z.string().trim().pipe(z.email("E-Mail prüfen"));
const person = z.object({
  name: z.string().trim().min(2, "Mindestens zwei Zeichen"),
  email,
});
export const schema = z
  .object({
    contact: email,
    mode: z.enum(["online", "onsite"]),
    room: z.string().trim(),
    people: z.array(person).min(1).max(4),
  })
  .refine((v) => v.mode === "online" || !!v.room, {
    path: ["room"],
    message: "Raum erforderlich",
  });
export type Draft = z.input<typeof schema>;
