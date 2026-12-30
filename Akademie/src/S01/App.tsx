import { demo, type Course } from "../api";
export function Booking({ course }: { course: Course }) {
  return (
    <section>
      <h2>{course.title}</h2>
      <p>
        {course.free} frei · {course.price} € pro Person
      </p>
      <p>Anmeldung vorbereiten</p>
    </section>
  );
}
export default function App() {
  return <Booking course={demo} />;
}
