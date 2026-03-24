import { createBrowserRouter, Navigate } from "react-router";
import { PatientLayout } from "./components/layouts/PatientLayout";
import { ClinicianLayout } from "./components/layouts/ClinicianLayout";
import { ExerciseLibrary } from "./components/patient/ExerciseLibrary";
import { ExerciseSetup } from "./components/patient/ExerciseSetup";
import { LiveExercise } from "./components/patient/LiveExercise";
import { SessionComplete } from "./components/patient/SessionComplete";
import { ProgressDashboard } from "./components/patient/ProgressDashboard";
import { ExerciseHistory } from "./components/patient/ExerciseHistory";
import { PatientExercises } from "./components/patient/PatientExercises";
import { PatientProfile } from "./components/patient/PatientProfile";
import { ChatWithPhysio } from "./components/patient/ChatWithPhysio";
import { PatientList } from "./components/clinician/PatientList";
import { PatientView } from "./components/clinician/PatientView";
import { ProgramEditor } from "./components/clinician/ProgramEditor";
import { AlertPanel } from "./components/clinician/AlertPanel";
import { Messages } from "./components/clinician/Messages";
import { ClinicianProfile } from "./components/clinician/ClinicianProfile";
import { DashboardOverview } from "./components/clinician/DashboardOverview";
import { ProgramsOverview } from "./components/clinician/ProgramsOverview";
import { ProgramCustomization } from "./components/clinician/ProgramCustomization";
import { Home } from "./components/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/patient",
    Component: PatientLayout,
    children: [
      { index: true, Component: ExerciseLibrary },
      { path: "exercises", Component: PatientExercises },
      { path: "exercise/:id/setup", Component: ExerciseSetup },
      { path: "exercise/:id/live", Component: LiveExercise },
      { path: "exercise/:id/complete", Component: SessionComplete },
      { path: "progress", Component: ProgressDashboard },
      { path: "history/:exerciseId", Component: ExerciseHistory },
      { path: "profile", Component: PatientProfile },
      { path: "chat", Component: ChatWithPhysio },
    ],
  },
  {
    path: "/clinician",
    Component: ClinicianLayout,
    children: [
      { index: true, Component: DashboardOverview },
      { path: "patients", Component: PatientList },
      { path: "patient/:id", Component: PatientView },
      { path: "program/:id", Component: ProgramEditor },
      { path: "programs", Component: ProgramsOverview },
      { path: "programs/create", Component: ProgramCustomization },
      { path: "programs/customize/:patientId", Component: ProgramCustomization },
      { path: "alerts", Component: AlertPanel },
      { path: "messages", Component: Messages },
      { path: "profile", Component: ClinicianProfile },
    ],
  },
]);