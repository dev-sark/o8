import type { ComponentType } from "react";
import type { SlotId } from "../config";
import {
  WeddingIcon,
  EventsIcon,
  BrandIcon,
  MusicIcon,
  ReelsIcon,
  PhotographyIcon,
} from "../components/icons";

export interface Service {
  title: string;
  desc: string;
  Icon: ComponentType;
}

export const services: Service[] = [
  {
    title: "Wedding Films",
    desc: "Cinematic films that relive the whole day — the vows, the tears, the dancefloor — scored and color-graded.",
    Icon: WeddingIcon,
  },
  {
    title: "Events & Live",
    desc: "Birthdays, conferences, launches — multi-angle coverage and quick-turnaround highlight cuts.",
    Icon: EventsIcon,
  },
  {
    title: "Brand & Commercial",
    desc: "Ad spots, promos and product films that make brands impossible to scroll past.",
    Icon: BrandIcon,
  },
  {
    title: "Music Videos",
    desc: "Concept-driven music videos — direction, lighting and edit built around the sound.",
    Icon: MusicIcon,
  },
  {
    title: "Reels & Social",
    desc: "Short-form vertical content built to stop the thumb and grow the feed.",
    Icon: ReelsIcon,
  },
  {
    title: "Photography",
    desc: "When a still says it best — portraits, events and brand stills, shot and retouched with care.",
    Icon: PhotographyIcon,
  },
];

export type Category = "All" | "Weddings" | "Events" | "Brand" | "Music";

export const categories: Category[] = [
  "All",
  "Weddings",
  "Events",
  "Brand",
  "Music",
];

export interface GalleryItem {
  id: Extract<SlotId, `g${string}`>;
  cat: Exclude<Category, "All">;
  tag: string;
  /** CSS grid-column span. */
  col: string;
  /** CSS grid-row span. */
  row: string;
  /** optional filled image; falls back to a placeholder slot. */
  src?: string;
}

/** 4-column magazine grid. col/row spans create the staggered layout. */
export const gallery: GalleryItem[] = [
  { id: "g1", cat: "Weddings", tag: "WEDDING FILM", col: "span 2", row: "span 2" },
  { id: "g2", cat: "Music", tag: "MUSIC VIDEO", col: "span 1", row: "span 1" },
  { id: "g3", cat: "Brand", tag: "COMMERCIAL", col: "span 1", row: "span 1" },
  { id: "g4", cat: "Events", tag: "EVENT", col: "span 2", row: "span 1" },
  { id: "g5", cat: "Brand", tag: "BRAND FILM", col: "span 1", row: "span 2" },
  { id: "g6", cat: "Events", tag: "HIGHLIGHTS", col: "span 1", row: "span 1" },
  { id: "g7", cat: "Music", tag: "MUSIC VIDEO", col: "span 2", row: "span 1" },
  { id: "g8", cat: "Weddings", tag: "WEDDING FILM", col: "span 1", row: "span 1" },
];

export interface ServiceOption {
  value: string;
  label: string;
}

/** Booking form service dropdown. */
export const serviceOptions: ServiceOption[] = [
  { value: "Wedding Film", label: "Wedding Film" },
  { value: "Event Coverage", label: "Event Coverage" },
  { value: "Brand / Commercial", label: "Brand / Commercial Video" },
  { value: "Music Video", label: "Music Video" },
  { value: "Reels / Social", label: "Reels / Social Content" },
  { value: "Photography", label: "Photography" },
  { value: "Other", label: "Other" },
];
