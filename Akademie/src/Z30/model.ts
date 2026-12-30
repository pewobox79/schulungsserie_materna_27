import { z } from "zod";
const email = z.string().trim().pipe(z.email("E-Mail prüfen"));
const person = z.object({
  name: z.string().trim().min(2, "Mindestens zwei Zeichen"),
  email,
});
export const schema = z
  .object({
    days: z
      .string()
      .regex(/^[1-7]$/, "1 bis 7 Tage")
      .transform(Number),
    contact: email,
    mode: z.enum(["online", "onsite"]),
    room: z.string().trim(),
    people: z.array(person).min(1).max(4),
  })
  .refine((v) => v.mode === "online" || !!v.room, {
    path: ["room"],
    message: "Raum erforderlich",
  })
  .superRefine((v, ctx) => {
    const seen = new Set<string>();
    v.people.forEach((person, i) => {
      const key = person.email.toLowerCase();
      if (seen.has(key))
        ctx.addIssue({
          code: "custom",
          path: ["people", i, "email"],
          message: "Doppelte E-Mail",
        });
      seen.add(key);
    });
  });
export type Draft = z.input<typeof schema>;
export type Valid = z.output<typeof schema>;
export function toRequest(courseId: string, v: Valid) {
  return {
    courseId,
    contact: v.contact,
    mode: v.mode,
    days: v.days,
    people: v.people,
    ...(v.mode === "onsite" ? { room: v.room } : {}),
  };
}
export type Payload = ReturnType<typeof toRequest>;
export const courseSchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.number().nonnegative(),
  free: z.number().int().nonnegative(),
});
export const orderSchema = z.object({
  id: z.string(),
  courseId: z.string(),
  title: z.string(),
  count: z.number().int().positive(),
  total: z.number().nonnegative(),
});
export const receiptSchema = z.object({
  course: courseSchema,
  order: orderSchema,
});
