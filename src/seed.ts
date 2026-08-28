import "dotenv/config";
import prisma from "./lib/prisma.js";

async function main() {
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  const doctor1 = await prisma.doctor.create({
    data: {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      email: "sarah.johnson@hospital.com",
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: "Dr. Michael Brown",
      specialty: "Neurology",
      email: "michael.brown@hospital.com",
    },
  });

  const patient1 = await prisma.patient.create({
    data: {
      name: "Alice Smith",
      email: "alice.smith@example.com",
      phone: "9876543210",
      dateOfBirth: new Date("1990-04-15"),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: "Bob Wilson",
      email: "bob.wilson@example.com",
      phone: "9123456780",
      dateOfBirth: new Date("1985-08-20"),
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2026-09-05T10:00:00"),
      patient: {
        connect: {
          id: patient1.id,
        },
      },
      doctor: {
        connect: {
          id: doctor1.id,
        },
      },
      notes: "Regular cardiology checkup",
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2026-09-06T11:00:00"),
      patient: {
        connect: {
          id: patient2.id,
        },
      },
      doctor: {
        connect: {
          id: doctor2.id,
        },
      },
      notes: "Neurology consultation",
    },
  });

  console.log("Seed completed successfully");
  console.log("Doctors:", 2);
  console.log("Patients:", 2);
  console.log("Appointments:", 2);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });