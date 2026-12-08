import type { ReactNode } from "react";
import "./patient.css";

export default function PatientLayout({ children }: { children: ReactNode }) {
  return <div className="patient">{children}</div>;
}
