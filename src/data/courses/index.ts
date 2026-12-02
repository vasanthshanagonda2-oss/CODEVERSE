import type { Course } from "./types";
import { javascript } from "./javascript";
import { htmlcss } from "./htmlcss";
import { c } from "./c";
import { cpp } from "./cpp";
import { java } from "./java";
import { react } from "./react";
import { git } from "./git";
import { typescript } from "./typescript";
import { ml } from "./ml";

export type { Course, Lesson } from "./types";

export const COURSES: Course[] = [javascript, htmlcss, c, cpp, java, react, git, typescript, ml];

export function getCourse(id: string) {
  return COURSES.find((c) => c.id === id);
}
