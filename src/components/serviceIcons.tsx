import { Bug, ShieldCheck, House, BedDouble, Wind, Rat, Bird, TreePine, type LucideIcon } from "lucide-react";
import type { PestSlug } from "@/lib/data";

export const serviceIcons: Record<PestSlug, LucideIcon> = {
  "cockroach-control": Bug,
  "general-pest-control": ShieldCheck,
  "termite-control": House,
  "bedbug-control": BedDouble,
  "mosquito-control": Wind,
  "rodent-control": Rat,
  "bird-control": Bird,
  "wood-borer-control": TreePine,
};
