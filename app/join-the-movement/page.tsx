import type { Metadata } from "next";
import MovementContent from "./MovementContent";

export const metadata: Metadata = {
  title: "Join BUJHI Research | BUJHI",
  description: "Join BUJHI's founding education research cohort."
};

export default function MovementPage() {
  return <MovementContent />;
}
