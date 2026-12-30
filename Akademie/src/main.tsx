import { createRoot } from "react-dom/client";
import { lazy, Suspense, type ComponentType } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { client } from "./client";
import lessons from "./lessons.json";
import { request } from "./api";
import "./style.css";
const files = import.meta.glob<{ default: ComponentType }>(
  "./[SZ][0-9][0-9]/App.tsx",
);
const [, variant, id] = location.pathname.split("/");
const n = Number(id);
const step = (variant === "start" ? "S" : "Z") + id;
const load = files["./" + step + "/App.tsx"];
const App = load ? lazy(load) : null;
const modules = [
  "Custom Hooks und React Hook Form",
  "Zod und fachliche Prüfungen",
  "TanStack Query und HTTP",
  "TanStack Router und Abnahme",
];
function View() {
  if (!App || !lessons[n - 1] || !["start", "ziel"].includes(variant))
    return (
      <>
        <small>REACT 19　 /　 TYPESCRIPT　 /　 VITE</small>
        <h1>Teamakademie</h1>
        <p>32 Werkstattstunden · Ein Buchungsportal</p>
        {modules.map((m, i) => (
          <section key={m}>
            <small>MODUL 0{i + 1}</small>
            <h2>{m}</h2>
            {lessons.slice(i * 8, i * 8 + 8).map(([title], j) => {
              const num = String(i * 8 + j + 1).padStart(2, "0");
              return (
                <article key={num}>
                  <a href={"/start/" + num}>
                    {num}　{title}
                  </a>
                  <a href={"/ziel/" + num}>Ziel</a>
                </article>
              );
            })}
          </section>
        ))}
      </>
    );
  const [title, task, check] = lessons[n - 1];
  return (
    <>
      <header>
        <a href="/">← Übersicht</a>
        <a href={"/" + (variant === "start" ? "ziel" : "start") + "/" + id}>
          {variant === "start" ? "Ziel ansehen" : "Zum Start"}
        </a>
      </header>
      <small>
        {variant === "start" ? "START" : "ZIEL"} / {id}　 ·　 src/{step}/
      </small>
      <h1>{title}</h1>
      <details open>
        <summary>Arbeitsauftrag</summary>
        <p>{task}</p>
      </details>
      <details>
        <summary>Abnahme</summary>
        <p>{check}</p>
      </details>
      <main>
        <Suspense fallback="Lädt …">
          <App />
        </Suspense>
      </main>
      <footer>
        <button
          onClick={async () => {
            if (confirm("Alle Laborbuchungen dieses Servers löschen?")) {
              await request("reset", {});
              location.reload();
            }
          }}
        >
          Labordaten zurücksetzen
        </button>
        {n < 32 && (
          <a href={"/start/" + String(n + 1).padStart(2, "0")}>
            Nächste Stunde →
          </a>
        )}
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={client}>
    <View />
  </QueryClientProvider>,
);
