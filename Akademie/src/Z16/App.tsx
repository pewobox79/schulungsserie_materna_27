import { courseSchema } from "./model";
import { demo, type Course } from "../api";
import { useBooking } from "./useBooking";
import { FormProvider } from "react-hook-form";
import { Contact, Delivery, People, Estimate, DraftActions } from "./Fields";
export function Booking({ course }: { course: Course }) {
  const { form, submit } = useBooking(course.id, course.free);
  return (
    <section>
      <h2>{course.title}</h2>
      <p>
        {course.free} frei · {course.price} € pro Person
      </p>
      <FormProvider {...form}>
        <form noValidate onSubmit={submit}>
          <Contact />
          <Delivery />
          <People />
          <Estimate price={course.price} />
          <p role="alert">{form.formState.errors.root?.capacity?.message}</p>
          <DraftActions />
          <button>Prüfen</button>
        </form>
      </FormProvider>
    </section>
  );
}
export default function App() {
  return <Booking course={courseSchema.parse(demo)} />;
}
