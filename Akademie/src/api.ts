export type Course = { id: string; title: string; free: number; price: number };
export type Order = {
  id: string;
  courseId: string;
  title: string;
  count: number;
  total: number;
};
export const demo: Course = {
  id: "react",
  title: "React Architektur",
  price: 240,
  free: 3,
};
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public field?: string,
  ) {
    super(message);
  }
}
export async function request(
  path: string,
  body?: unknown,
  signal?: AbortSignal,
): Promise<unknown> {
  const r = await fetch("/api/" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  const data = await r.json();
  if (!r.ok) throw new ApiError(r.status, data.message, data.field);
  return data;
}
