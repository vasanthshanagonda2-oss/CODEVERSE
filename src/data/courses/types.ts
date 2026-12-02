export type Lesson = {
  t: string;                       // title
  ch: string;                      // chapter
  s: [string, string][];           // sections: [heading, text]
  code: string;                    // example code (editable)
  out: string;                     // expected output (shown for non-runnable languages)
  q: string;                       // quiz question
  o: [string, string, string, string];
  a: number;                       // index of the right option
  task: string;                    // try-it-yourself challenge
};

export type Course = {
  id: string;                      // url slug + learning_progress.course_id
  name: string;
  icon: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  desc: string;
  duration: string;
  run: "js" | "html" | "sample";   // how the "Run" button behaves
  lang: string;                    // label for the code box
  lessons: Lesson[];
};
