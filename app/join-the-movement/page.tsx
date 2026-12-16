import type { Metadata } from "next";
import MovementContent from "./MovementContent";

export const metadata: Metadata = {
  title: "Join the Movement | BUJHI",
  description: "Join BUJHI's founding education research cohort."
};

export default function MovementPage() {
  return <MovementContent />;
}
