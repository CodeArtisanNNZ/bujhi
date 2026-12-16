import { colonialRule } from "./colonialRule";
import { heritage } from "./heritage";
import { liberation } from "./liberation";
import { economy } from "./economy";
import { government } from "./government";
import { culture } from "./culture";
import { socialLearning } from "./socialLearning";
import { communities } from "./communities";
import { socialIssues } from "./socialIssues";
import { population } from "./population";
import { climate } from "./climate";
import { resources } from "./resources";
import { cooperation } from "./cooperation";
import type { ChapterActivity } from "../types";
export const activities: Partial<Record<number, ChapterActivity>> = {
  1: colonialRule,
  2: heritage,
  3: liberation,
  4: economy,
  5: government,
  6: culture,
  7: socialLearning,
  8: communities,
  9: socialIssues,
  10: population,
  11: climate,
  12: resources,
  13: cooperation,
};
