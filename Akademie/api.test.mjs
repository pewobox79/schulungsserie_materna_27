import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createApi } from "./server.mjs";
let base;
const api = createApi(0);
const server = createServer((req, res) => api(req, res, () => res.end()));
before(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = "http://127.0.0.1:" + server.address().port + "/api/";
});
after(() => server.close());
const get = (path) => fetch(base + path);
const send = (path, v) =>
  fetch(base + path, { method: "POST", body: JSON.stringify(v) });
const valid = {
  courseId: "react",
  days: 1,
  mode: "online",
  people: [{ name: "Ada", email: "a@example.org" }],
  contact: "team@example.org",
};
test("Fehler und unbekannte ID", async () => {
  assert.equal((await get("courses?fail")).status, 503);
  assert.equal((await get("courses/xyz")).status, 404);
});
test("Pflichtfelder und Feldfehler", async () => {
  assert.equal((await send("orders", {})).status, 422);
  assert.equal(
    (
      await (
        await send("orders", { ...valid, contact: "belegt@example.org" })
      ).json()
    ).field,
    "contact",
  );
});
test("Vier gleichzeitige Aufträge für drei Plätze", async () => {
  await send("reset", {});
  const responses = await Promise.all(
    Array.from({ length: 4 }, () => send("orders", valid)),
  );
  assert.deepEqual(responses.map((r) => r.status).sort(), [201, 201, 201, 409]);
  assert.equal((await (await get("courses/react")).json()).free, 0);
  const orders = await (await get("orders")).json();
  assert.equal(orders.length, 3);
  assert.equal(
    orders.reduce((sum, o) => sum + o.total, 0),
    720,
  );
});
test("Reset löscht Buchungen und stellt Kapazität her", async () => {
  await send("reset", {});
  assert.deepEqual(await (await get("orders")).json(), []);
  assert.equal((await (await get("courses/react")).json()).free, 3);
});
