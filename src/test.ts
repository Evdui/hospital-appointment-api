import prisma from "./lib/prisma.js";
import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients.js";
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors.js";
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments.js";

async function main() {
  const patient = await createPatient({
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    dateOfBirth: new Date("1995-05-15"),
  });

  console.log("Created patient:", patient);

  const foundPatient = await getPatient(patient.id);
  console.log("Found patient:", foundPatient);

  const searchedPatients = await searchPatients("John");
  console.log("Search results:", searchedPatients);

  const updatedPatient = await updatePatientPhone(
    patient.id,
    "9999999999",
  );
  console.log("Updated patient:", updatedPatient);

  const doctor = await createDoctor({
    name: "Dr. Smith",
    specialty: "Cardiology",
    email: "smith@example.com",
  });

  console.log("Created doctor:", doctor);

  const foundDoctor = await getDoctor(doctor.id);
  console.log("Found doctor:", foundDoctor);

  const doctors = await listDoctorsBySpecialty("Cardiology");
  console.log("Doctors by specialty:", doctors);

  const appointment1 = await bookAppointment(
  patient.id,
  doctor.id,
  new Date("2026-09-01T10:00:00"),
  "First consultation",
);

console.log("Booked appointment 1:", appointment1);

const appointment2 = await bookAppointment(
  patient.id,
  doctor.id,
  new Date("2026-09-02T11:00:00"),
  "Follow-up consultation",
);

console.log("Booked appointment 2:", appointment2);

const fullAppointment = await getAppointmentFull(appointment1.id);
console.log("Full appointment:", fullAppointment);

const upcomingAppointments =
  await getDoctorUpcomingAppointments(doctor.id);
console.log("Doctor upcoming appointments:", upcomingAppointments);

const updatedAppointment = await setAppointmentStatus(
  appointment1.id,
  "completed",
);
console.log("Updated appointment status:", updatedAppointment);

const cancelledCount = await cancelAllPatientAppointments(
  patient.id,
);
console.log("Cancelled appointments:", cancelledCount);

const cancelledAppointments =
  await prisma.appointment.findMany({
    where: {
      patientId: patient.id,
    },
    select: {
      id: true,
      status: true,
    },
  });

console.log(
  "Appointments after cancellation:",
  cancelledAppointments,
);

await deleteAppointment(appointment1.id);
console.log("Appointment 1 deleted");

await deleteAppointment(appointment2.id);
console.log("Appointment 2 deleted");

  await deletePatient(patient.id);
  console.log("Patient deleted");

  await deleteDoctor(doctor.id);
  console.log("Doctor deleted");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });