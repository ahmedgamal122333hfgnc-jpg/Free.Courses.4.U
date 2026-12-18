/* FREE COURSES 4 U — the small half of the lesson data.
   The catalog only needs two numbers per course: how many lessons it has and how
   long it runs. It used to read js/lessons-data.js (about 18 KB, every lesson
   title and video id) just for those two numbers, on the page most visitors
   open first. That full file now loads only inside the player.

   Keep this in step with js/lessons-data.js: n = lessons, m = minutes. */
window.FC_LESSONS_INDEX = {
  "1":   { n: 8,  m: 711 },
  "10":  { n: 10, m: 21 },
  "12":  { n: 8,  m: 754 },
  "101": { n: 13, m: 1582 },
  "102": { n: 11, m: 954 },
  "103": { n: 10, m: 853 },
  "104": { n: 8,  m: 668 },
  "106": { n: 8,  m: 528 },
  "115": { n: 6,  m: 464 }
};
