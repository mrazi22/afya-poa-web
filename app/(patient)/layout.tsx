import type { ReactNode } from "react";
import "@/styles/patient.css";

export default function PatientLayout({ children }: { children: ReactNode }) {
  return <div className="patient">{children}</div>;
}
