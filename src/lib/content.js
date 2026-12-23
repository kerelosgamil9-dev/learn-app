// Loads all course and lesson files from the content/ folder (they are bundled inside the app).
const files = import.meta.glob('/content/**/*.json', { eager: true, import: 'default' });

const structures = {}; // course id -> structure (units and lessons, no texts)
const titles = {}; // language -> course id -> titles
const lessons = {}; // language -> lesson id -> lesson

for (const [path, data] of Object.entries(files)) {
  let m = path.match(/^\/content\/([^/]+)\/course\.json$/);
  if (m) {
    structures[m[1]] = data;
    continue;
  }
  m = path.match(/^\/content\/([^/]+)\/course\.([a-z]{2})\.json$/);
  if (m) {
    if (!titles[m[2]]) titles[m[2]] = {};
    titles[m[2]][m[1]] = data;
    continue;
  }
  m = path.match(/^\/content\/([^/]+)\/(u\d{2})\/(l\d{2})\.([a-z]{2})\.json$/);
  if (m) {
    if (!lessons[m[4]]) lessons[m[4]] = {};
    lessons[m[4]][data.id] = data;
  }
}

export function getCourses(lang = 'ar') {
  return Object.values(structures)
    .sort((a, b) => a.order - b.order)
    .map((course) => {
      const t = titles[lang] && titles[lang][course.id];
      return {
        id: course.id,
        title: (t && t.title) || course.id,
        description: (t && t.description) || '',
        units: course.units.map((unit) => {
          const ut = t && t.units && t.units[unit.id];
          return {
            id: unit.id,
            title: (ut && ut.title) || unit.id,
            description: (ut && ut.description) || '',
            lessons: unit.lessons.map((lid) => {
              const id = `${course.id}.${unit.id}.${lid}`;
              const lesson = lessons[lang] && lessons[lang][id];
              return {
                id,
                title: lesson ? lesson.title : (ut && ut.lessonTitles && ut.lessonTitles[lid]) || lid,
                minutes: lesson ? lesson.minutes : 0,
                available: Boolean(lesson)
              };
            })
          };
        })
      };
    });
}

export function getLesson(id, lang = 'ar') {
  return (lessons[lang] && lessons[lang][id]) || null;
}
