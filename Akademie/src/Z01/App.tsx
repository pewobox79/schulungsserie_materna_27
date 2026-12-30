import { demo, type Course } from "../api";
import { useBooking } from "./useBooking";
export function Booking({ course }: { course: Course }) {
  const { form, submit } = useBooking();
  return (
    <section>
      <h2>{course.title}</h2>
      <p>
        {course.free} frei · {course.price} € pro Person
      </p>
      <form noValidate onSubmit={submit}>
        <label>
          Kontakt
          <input {...form.register("contact")} />
        </label>
        <button>Prüfen</button>
      </form>
    </section>
  );
}
export default function App() {
  return <Booking course={demo} />;
}
