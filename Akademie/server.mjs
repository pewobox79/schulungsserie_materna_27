import { randomUUID } from "node:crypto";
export function createApi(delay = 400) {
  const seed = () => [
    { id: "react", title: "React Architektur", free: 3, price: 240 },
    { id: "a11y", title: "Barrierefreie Formulare", free: 0, price: 190 },
    { id: "ts", title: "TypeScript im Team", free: 6, price: 210 },
  ];
  let courses = seed(),
    orders = [];
  return async (req, res, next) => {
    const url = new URL(req.url, "http://localhost");
    if (!url.pathname.startsWith("/api/")) return next();
    const [, , kind, id] = url.pathname.split("/");
    const send = (code, data) => {
      res.writeHead(code, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(data));
    };
    let body = "";
    for await (const part of req) body += part;
    await new Promise((resolve) => setTimeout(resolve, delay));
    if (req.method === "POST" && kind === "reset") {
      courses = seed();
      orders = [];
      return send(200, { ok: true });
    }
    if (req.method === "GET" && kind === "courses") {
      if (url.searchParams.has("fail"))
        return send(503, { message: "Katalog offline" });
      if (!id) return send(200, courses);
      const c = courses.find((x) => x.id === id);
      return c ? send(200, c) : send(404, { message: "Kurs unbekannt" });
    }
    if (req.method === "GET" && kind === "orders") return send(200, orders);
    if (req.method === "POST" && kind === "orders") {
      let v;
      try {
        v = JSON.parse(body);
      } catch {
        return send(400, { message: "JSON ungültig" });
      }
      const c = courses.find((x) => x.id === v?.courseId);
      if (
        !c ||
        !Array.isArray(v.people) ||
        v.people.length < 1 ||
        v.people.length > 4 ||
        !v.people.every(
          (x) =>
            typeof x?.email === "string" &&
            x.email.includes("@") &&
            typeof x.name === "string" &&
            x.name.trim().length >= 2,
        ) ||
        !["online", "onsite"].includes(v.mode) ||
        !Number.isInteger(v.days) ||
        v.days < 1 ||
        v.days > 7 ||
        !v.contact?.includes?.("@") ||
        (v.mode === "onsite" && !v.room?.trim?.())
      )
        return send(422, { message: "Auftrag unvollständig" });
      if (v.contact === "belegt@example.org")
        return send(422, {
          message: "Kontakt bereits registriert",
          field: "contact",
        });
      if (v.people.length > c.free)
        return send(409, { message: "Inzwischen zu wenige Plätze" });
      const result = {
        id: randomUUID(),
        courseId: c.id,
        title: c.title,
        count: v.people.length,
        total: c.price * v.people.length,
      };
      c.free -= result.count;
      orders.unshift(result);
      return send(201, { order: result, course: c });
    }
    return send(404, { message: "Unbekannter Endpunkt" });
  };
}
