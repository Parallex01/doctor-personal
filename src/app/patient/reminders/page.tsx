import MedicineReminders from "@/components/patient/MedicineReminders";

export default function RemindersPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark sm:text-4xl">
        Personal reminders
      </h1>

      <p className="mt-3 text-sm text-muted">
        Organise your daily healthcare routine.
      </p>

      <div className="mt-8">
        <MedicineReminders />
      </div>
    </div>
  );
}