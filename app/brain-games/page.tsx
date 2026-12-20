import type {Metadata} from "next";
import BrainGamesHub from "./BrainGamesHub";

export const metadata: Metadata = {
  title: "Brain Games | BUJHI",
  description: "Four playable prototypes for exploring circuits, timelines, decisions, and code.",
};

export default function BrainGamesPage(){ return <BrainGamesHub/>; }
