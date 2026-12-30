import { useQuery } from "@tanstack/react-query";
import { catalog, details, orders } from "./queries";
import { type Course } from "../api";
import { useBooking } from "./useBooking";
import { FormProvider } from "react-hook-form";
import { Contact, Delivery, People, Estimate, DraftActions } from "./Fields";
export function Booking({ course }: { course: Course }) {
  const { form, submit, mutation } = useBooking(course.id, course.free);
  if (mutation.isSuccess)
    return (
      <section>
        <h2>Buchung bestätigt</h2>
        <p>
          {mutation.data.order.title} · {mutation.data.order.count} Plätze ·{" "}
          {mutation.data.order.total} €
        </p>
        <Link to="/buchungen">Zum Verlauf</Link>{" "}
        <button onClick={() => mutation.reset()}>Weitere Buchung</button>
      </section>
    );
  return (
    <section>
      <h2>{course.title}</h2>
      <p>
        {course.free} frei · {course.price} € pro Person
      </p>
      {!course.free && <p role="status">Ausgebucht</p>}
      <FormProvider {...form}>
        <form
          onChange={() => {
            if (!mutation.isPending) mutation.reset();
          }}
          noValidate
          onSubmit={submit}
        >
          <fieldset disabled={mutation.isPending || !course.free}>
            <Contact />
            <Delivery />
            <People />
            <Estimate price={course.price} />
            <p role="alert">{form.formState.errors.root?.capacity?.message}</p>
            <DraftActions />
            <button disabled={!course.free}>Buchen</button>
          </fieldset>
          <p role="status">
            {mutation.isPending ? "Sende …" : mutation.error?.message}
          </p>
        </form>
      </FormProvider>
    </section>
  );
}
function Home() {
  const { show } = home.useSearch();
  const r = useQuery(catalog);
  if (r.isPending) return <p>Katalog lädt …</p>;
  if (!r.data)
    return (
      <p role="alert">
        {r.error.message}
        <button onClick={() => void r.refetch()}>Wiederholen</button>
      </p>
    );
  if (!r.data.length) return <p>Kein Kurs</p>;
  const visible = r.data.filter((c) => show === "all" || c.free > 0);
  return (
    <>
      <nav>
        <Link to="/" search={{ show: "all" }}>
          Alle
        </Link>
        <Link to="/" search={{ show: "free" }}>
          Freie Kurse
        </Link>
      </nav>
      <p>{visible.length} Treffer</p>
      <button disabled={r.isFetching} onClick={() => void r.refetch()}>
        Aktualisieren
      </button>
      {r.isRefetchError && (
        <p role="alert">Letzter Stand · Abruf fehlgeschlagen</p>
      )}
      {visible.map((c) => (
        <article key={c.id}>
          {c.title} · {c.free} frei{" "}
          <Link to="/kurs/$id" params={{ id: c.id }} search={{ show }}>
            Öffnen
          </Link>
        </article>
      ))}
    </>
  );
}
function Detail({ id }: { id: string }) {
  const r = useQuery(details(id));
  if (r.isPending) return <p>Details laden …</p>;
  if (r.isError) return <p role="alert">Kurs nicht verfügbar</p>;
  return (
    <>
      {r.isFetching && <small>Details aktualisieren …</small>}
      <Booking key={id} course={r.data} />
    </>
  );
}
function History() {
  const r = useQuery(orders);
  if (!r.data)
    return <p>{r.isError ? "Verlauf nicht verfügbar" : "Verlauf lädt …"}</p>;
  const total = r.data.reduce((sum, o) => sum + o.total, 0);
  return (
    <section>
      <p>Gesamtwert: {total} €</p>
      <h2>Buchungen ({r.data.length})</h2>
      {r.data.map((x) => (
        <p key={x.id}>
          <Link to="/kurs/$id" params={{ id: x.courseId }}>
            {x.title}
          </Link>{" "}
          · {x.count} Plätze · {x.total} €
        </p>
      ))}
    </section>
  );
}
import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Link,
  Outlet,
} from "@tanstack/react-router";
const root = createRootRoute({
  component: () => (
    <>
      <nav>
        <Link to="/">Katalog</Link>
        <Link to="/buchungen">Buchungen</Link>
        <Link to="/hilfe">Hilfe</Link>
      </nav>
      <Outlet />
    </>
  ),
});
import { z } from "zod";
const filters = z.object({ show: z.enum(["all", "free"]).catch("all") });
const home = createRoute({
  getParentRoute: () => root,
  path: "/",
  validateSearch: (v) => filters.parse(v),
  component: Home,
});
const help = createRoute({
  getParentRoute: () => root,
  path: "hilfe",
  component: () => (
    <p>
      Ein bis vier Personen pro Auftrag. Für Vor-Ort-Kurse ist ein Raum
      erforderlich.
    </p>
  ),
});
import { client } from "../client";
const coursePage = createRoute({
  getParentRoute: () => root,
  path: "kurs/$id",
  loader: ({ params }) => client.ensureQueryData(details(params.id)),
  pendingMs: 100,
  pendingComponent: () => <p>Kurs wird geladen …</p>,
  errorComponent: () => (
    <p role="alert">
      Kurs nicht verfügbar. <Link to="/">Zur Übersicht</Link>
    </p>
  ),
  validateSearch: (v) => filters.parse(v),
  component: CoursePage,
});
function CoursePage() {
  const { id } = coursePage.useParams();
  const { show } = coursePage.useSearch();
  return (
    <>
      <Link to="/" search={{ show }}>
        Zur Ergebnisliste
      </Link>
      <Detail id={id} />
    </>
  );
}
const historyPage = createRoute({
  getParentRoute: () => root,
  path: "buchungen",
  component: History,
});
const router = createRouter({
  routeTree: root.addChildren([home, help, coursePage, historyPage]),
  basepath: location.pathname.split("/").slice(0, 3).join("/"),
});
export default function App() {
  return <RouterProvider router={router} />;
}
