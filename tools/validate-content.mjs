// Checks every course and lesson file under content/. Run: node tools/validate-content.mjs [contentFolder]
// It fails (exit code 1) when something is missing or wrong, so a broken lesson never reaches the app.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(process.argv[2] ?? join(fileURLToPath(new URL('.', import.meta.url)), '..', 'content'));

const errors = [];
const warnings = [];
const stats = { courses: 0, units: 0, lessons: 0, planned: 0, steps: 0, exercises: 0 };

const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

const isStr = (x) => typeof x === 'string' && x.trim().length > 0;
const isInt = (x) => Number.isInteger(x);
const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const hasArabic = (s) => /[\u0600-\u06FF]/.test(s);
const stripCode = (s) => s.replace(/`[^`]*`/g, '');

function readJson(path, label) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    err(label, `cannot read JSON (${e.message})`);
    return null;
  }
}

const STEP_KINDS = ['intro', 'definition', 'why', 'analogy', 'example', 'walkthrough', 'misconception', 'mistake', 'recap'];
const CALLOUT_TONES = ['tip', 'note', 'mistake'];
const EXERCISE_TYPES = ['mcq', 'truefalse', 'order', 'match', 'predict'];

function checkText(file, where, text, { arabic = true } = {}) {
  if (!isStr(text)) {
    err(file, `${where}: text is missing or empty`);
    return;
  }
  if (arabic && !hasArabic(text)) err(file, `${where}: Arabic text expected`);
  if (/["']/.test(stripCode(text))) warn(file, `${where}: straight quote found, use « » or ’ for readable text`);
  if (text.length > 450) warn(file, `${where}: very long text (${text.length} characters), split it`);
}

function checkBlocks(file, where, blocks) {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    err(file, `${where}: blocks must be a non-empty list`);
    return;
  }
  blocks.forEach((b, i) => {
    const at = `${where}.blocks[${i}]`;
    if (!isObj(b)) return err(file, `${at}: block must be an object`);
    switch (b.type) {
      case 'p':
        checkText(file, at, b.text);
        break;
      case 'list':
        if (!Array.isArray(b.items) || b.items.length === 0) err(file, `${at}: list needs items`);
        else b.items.forEach((it, j) => checkText(file, `${at}.items[${j}]`, it));
        break;
      case 'code':
        if (!isStr(b.lang)) err(file, `${at}: code needs lang`);
        if (!isStr(b.code)) err(file, `${at}: code needs code`);
        if (b.output !== undefined && typeof b.output !== 'string') err(file, `${at}: output must be text`);
        break;
      case 'output':
        if (!isStr(b.text)) err(file, `${at}: output needs text`);
        break;
      case 'callout':
        if (!CALLOUT_TONES.includes(b.tone)) err(file, `${at}: tone must be one of ${CALLOUT_TONES.join(', ')}`);
        checkText(file, at, b.text);
        break;
      case 'timeline':
        if (!Array.isArray(b.items) || b.items.length < 2 || b.items.length > 12) err(file, `${at}: timeline needs 2 to 12 items`);
        else
          b.items.forEach((it, j) => {
            if (!isStr(it?.when)) err(file, `${at}.items[${j}]: needs when`);
            checkText(file, `${at}.items[${j}].title`, it?.title);
            if (it?.text !== undefined) checkText(file, `${at}.items[${j}].text`, it.text);
          });
        break;
      case 'compare':
        for (const side of ['left', 'right']) {
          const part = b[side];
          if (!isObj(part)) {
            err(file, `${at}: compare needs «${side}»`);
            continue;
          }
          checkText(file, `${at}.${side}.title`, part.title, { arabic: false });
          if (!Array.isArray(part.items) || part.items.length < 2 || part.items.length > 8) err(file, `${at}.${side}: needs 2 to 8 items`);
          else part.items.forEach((it, j) => checkText(file, `${at}.${side}.items[${j}]`, it));
        }
        break;
      case 'image':
        if (!isStr(b.src)) err(file, `${at}: image needs src`);
        if (!isStr(b.alt)) err(file, `${at}: image needs alt text`);
        break;
      default:
        err(file, `${at}: unknown block type «${b.type}»`);
    }
  });
  if (blocks.length > 8) warn(file, `${where}: more than 8 blocks, consider splitting the step`);
}

function checkExercise(file, ex, i, conceptIds) {
  const at = `exercises[${i}]`;
  if (!isObj(ex)) return err(file, `${at}: must be an object`);
  if (!/^[er]\d{2}$/.test(ex.id ?? '')) err(file, `${at}: id must look like e01 (lesson) or r01 (review)`);
  if (!EXERCISE_TYPES.includes(ex.type)) {
    err(file, `${at}: unknown type «${ex.type}»`);
    return;
  }
  if (!conceptIds.has(ex.concept)) err(file, `${at}: concept «${ex.concept}» is not declared in concepts`);
  checkText(file, `${at}.prompt`, ex.prompt);
  checkText(file, `${at}.explain`, ex.explain);
  if (ex.context !== undefined) checkText(file, `${at}.context`, ex.context);
  if (ex.hints !== undefined) {
    if (!Array.isArray(ex.hints)) err(file, `${at}: hints must be a list`);
    else ex.hints.forEach((h, j) => checkText(file, `${at}.hints[${j}]`, h));
  }

  if (ex.type === 'mcq' || ex.type === 'predict') {
    if (ex.type === 'predict' && !isStr(ex.code)) err(file, `${at}: predict needs code`);
    if (!Array.isArray(ex.options) || ex.options.length < 2 || ex.options.length > 5) {
      err(file, `${at}: options must be 2 to 5 choices`);
    } else {
      const ids = ex.options.map((o) => o?.id);
      if (new Set(ids).size !== ids.length) err(file, `${at}: option ids must be unique`);
      ex.options.forEach((o, j) => {
        if (!isStr(o?.id) || !isStr(o?.text)) err(file, `${at}.options[${j}]: needs id and text`);
      });
      if (!ids.includes(ex.answer)) err(file, `${at}: answer «${ex.answer}» is not one of the option ids`);
      const texts = ex.options.map((o) => o?.text);
      if (new Set(texts).size !== texts.length) err(file, `${at}: two options have the same text`);
    }
  } else if (ex.type === 'truefalse') {
    if (typeof ex.answer !== 'boolean') err(file, `${at}: answer must be true or false`);
  } else if (ex.type === 'order') {
    if (!Array.isArray(ex.items) || ex.items.length < 2 || ex.items.length > 8) err(file, `${at}: items must be 2 to 8 steps (in the correct order)`);
    else if (new Set(ex.items).size !== ex.items.length) err(file, `${at}: items must be different`);
  } else if (ex.type === 'match') {
    if (!Array.isArray(ex.pairs) || ex.pairs.length < 2 || ex.pairs.length > 6) {
      err(file, `${at}: pairs must be 2 to 6`);
    } else {
      const lefts = ex.pairs.map((p) => p?.left);
      const rights = ex.pairs.map((p) => p?.right);
      if (lefts.some((x) => !isStr(x)) || rights.some((x) => !isStr(x))) err(file, `${at}: every pair needs left and right`);
      if (new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length) err(file, `${at}: pairs must be different`);
    }
  }
}

function checkLesson(file, lesson, expectedId, lang) {
  if (!isObj(lesson)) return err(file, 'lesson must be an object');
  if (lesson.id !== expectedId) err(file, `id must be «${expectedId}» (it is «${lesson.id}»)`);
  if (lesson.lang !== lang) err(file, `lang must be «${lang}»`);
  if (!isInt(lesson.version) || lesson.version < 1) err(file, 'version must be a whole number from 1');
  checkText(file, 'title', lesson.title);
  checkText(file, 'summary', lesson.summary);
  if (!isInt(lesson.minutes) || lesson.minutes < 1 || lesson.minutes > 60) err(file, 'minutes must be 1 to 60');
  if (!Array.isArray(lesson.objectives) || lesson.objectives.length < 1) err(file, 'objectives needs at least one item');
  else lesson.objectives.forEach((o, i) => checkText(file, `objectives[${i}]`, o));

  // concepts
  const conceptIds = new Set();
  if (!Array.isArray(lesson.concepts) || lesson.concepts.length < 1) {
    err(file, 'concepts needs at least one item');
  } else {
    lesson.concepts.forEach((c, i) => {
      if (!/^c\.[a-z0-9.]+$/.test(c?.id ?? '')) err(file, `concepts[${i}]: id must look like c.pre.computer.what`);
      if (conceptIds.has(c?.id)) err(file, `concepts[${i}]: duplicate id`);
      conceptIds.add(c?.id);
      checkText(file, `concepts[${i}].title`, c?.title);
      checkText(file, `concepts[${i}].summary`, c?.summary);
    });
  }

  // glossary
  if (lesson.glossary !== undefined) {
    if (!Array.isArray(lesson.glossary)) err(file, 'glossary must be a list');
    else
      lesson.glossary.forEach((g, i) => {
        checkText(file, `glossary[${i}].term`, g?.term);
        if (!isStr(g?.en)) err(file, `glossary[${i}]: needs the English term (en)`);
        checkText(file, `glossary[${i}].definition`, g?.definition);
      });
  }

  // steps
  const stepIds = new Set();
  if (!Array.isArray(lesson.steps) || lesson.steps.length < 3) {
    err(file, 'steps needs at least 3 items');
  } else {
    stats.steps += lesson.steps.length;
    if (lesson.steps.length < 6) warn(file, 'fewer than 6 steps: is the explanation detailed enough?');
    lesson.steps.forEach((s, i) => {
      const at = `steps[${i}]`;
      if (!/^s\d{2}$/.test(s?.id ?? '')) err(file, `${at}: id must look like s01`);
      if (stepIds.has(s?.id)) err(file, `${at}: duplicate id`);
      stepIds.add(s?.id);
      if (!STEP_KINDS.includes(s?.kind)) err(file, `${at}: kind must be one of ${STEP_KINDS.join(', ')}`);
      checkText(file, `${at}.title`, s?.title);
      checkBlocks(file, at, s?.blocks);
      if (s?.deeper !== undefined) checkBlocks(file, `${at}.deeper`, s.deeper);
    });
    if (lesson.steps[0]?.kind !== 'intro') err(file, 'the first step must be of kind «intro»');
    if (lesson.steps[lesson.steps.length - 1]?.kind !== 'recap') err(file, 'the last step must be of kind «recap»');
  }

  // exercises
  const exerciseIds = new Set();
  const perConcept = new Map();
  if (!Array.isArray(lesson.exercises) || lesson.exercises.length < 1) {
    err(file, 'exercises needs at least one item');
  } else {
    stats.exercises += lesson.exercises.length;
    lesson.exercises.forEach((ex, i) => {
      checkExercise(file, ex, i, conceptIds);
      if (exerciseIds.has(ex?.id)) err(file, `exercises[${i}]: duplicate id «${ex?.id}»`);
      exerciseIds.add(ex?.id);
      if (!perConcept.has(ex?.concept)) perConcept.set(ex?.concept, []);
      perConcept.get(ex?.concept).push(ex);
    });
    // Rule: every concept has at least 3 questions, at least 2 different types, at least one inside the lesson.
    for (const id of conceptIds) {
      const list = perConcept.get(id) ?? [];
      const types = new Set(list.map((e) => e.type));
      if (list.length < 3) err(file, `concept «${id}» has ${list.length} question(s), at least 3 are required`);
      else if (types.size < 2) err(file, `concept «${id}» needs at least 2 different question types`);
      if (!list.some((e) => /^e/.test(e.id ?? ''))) err(file, `concept «${id}» has no question inside the lesson (id starting with e)`);
    }
  }

  // "try it yourself" card
  const course = expectedId.split('.')[0];
  const t = lesson.tryIt;
  if (!isObj(t)) {
    err(file, 'tryIt (the «try it yourself» card) is required');
  } else {
    const wanted = course === 'pre' ? 'paper' : 'editor';
    if (t.type !== wanted) err(file, `tryIt.type must be «${wanted}» for this course`);
    checkText(file, 'tryIt.title', t.title);
    checkText(file, 'tryIt.task', t.task);
    if (t.note !== undefined) checkText(file, 'tryIt.note', t.note);
    if (wanted === 'editor' && !isStr(t.solution)) err(file, 'tryIt.solution is required for editor tasks');
  }
}

function sameShape(file, a, b) {
  const sa = a.steps.map((s) => s.id).join(',');
  const sb = b.steps.map((s) => s.id).join(',');
  if (sa !== sb) err(file, 'step ids differ from the Arabic lesson');
  const ea = a.exercises.map((e) => `${e.id}:${e.type}:${JSON.stringify(e.answer ?? e.items ?? null)}`).join('|');
  const eb = b.exercises.map((e) => `${e.id}:${e.type}:${JSON.stringify(e.answer ?? e.items ?? null)}`).join('|');
  if (ea !== eb) err(file, 'exercises (ids, types, answers) differ from the Arabic lesson');
}

// ---------------- walk the content folder ----------------
if (!existsSync(root)) {
  console.error(`Content folder not found: ${root}`);
  process.exit(1);
}

for (const course of readdirSync(root).filter((n) => statSync(join(root, n)).isDirectory())) {
  stats.courses += 1;
  const cdir = join(root, course);
  const cfile = `${course}/course.json`;
  const structure = existsSync(join(cdir, 'course.json')) ? readJson(join(cdir, 'course.json'), cfile) : (err(cfile, 'missing'), null);
  if (!structure) continue;
  if (structure.id !== course) err(cfile, `id must be «${course}»`);
  if (!Array.isArray(structure.units) || structure.units.length === 0) {
    err(cfile, 'units must be a non-empty list');
    continue;
  }

  const listed = new Set();
  const languages = new Set(['ar']);
  for (const f of readdirSync(cdir)) {
    const m = f.match(/^course\.([a-z]{2})\.json$/);
    if (m) languages.add(m[1]);
  }

  const arCourse = existsSync(join(cdir, 'course.ar.json')) ? readJson(join(cdir, 'course.ar.json'), `${course}/course.ar.json`) : (err(`${course}/course.ar.json`, 'missing'), null);

  for (const unit of structure.units) {
    stats.units += 1;
    if (!/^u\d{2}$/.test(unit?.id ?? '')) err(cfile, `unit id «${unit?.id}» must look like u01`);
    if (!Array.isArray(unit?.lessons) || unit.lessons.length === 0) err(cfile, `unit ${unit?.id}: lessons must be a non-empty list`);
    for (const lid of unit?.lessons ?? []) {
      if (!/^l\d{2}$/.test(lid)) err(cfile, `lesson id «${lid}» must look like l01`);
      listed.add(`${unit.id}/${lid}`);
      stats.lessons += 1;
      const arFile = `${course}/${unit.id}/${lid}.ar.json`;
      const arPath = join(cdir, unit.id, `${lid}.ar.json`);
      if (!existsSync(arPath)) {
        const plannedTitle = arCourse && arCourse.units && arCourse.units[unit.id] && arCourse.units[unit.id].lessonTitles && arCourse.units[unit.id].lessonTitles[lid];
        if (isStr(plannedTitle)) stats.planned += 1;
        else err(arFile, 'listed in course.json but the lesson file is missing (for a planned lesson, add its title under lessonTitles in course.ar.json)');
        continue;
      }
      const arLesson = readJson(arPath, arFile);
      if (!arLesson) continue;
      checkLesson(arFile, arLesson, `${course}.${unit.id}.${lid}`, 'ar');

      for (const lang of languages) {
        if (lang === 'ar') continue;
        const lfile = `${course}/${unit.id}/${lid}.${lang}.json`;
        const lpath = join(cdir, unit.id, `${lid}.${lang}.json`);
        if (!existsSync(lpath)) {
          warn(lfile, 'translation is missing');
          continue;
        }
        const other = readJson(lpath, lfile);
        if (!other) continue;
        checkLesson(lfile, other, `${course}.${unit.id}.${lid}`, lang);
        if (Array.isArray(arLesson.steps) && Array.isArray(other.steps) && Array.isArray(arLesson.exercises) && Array.isArray(other.exercises)) sameShape(lfile, arLesson, other);
      }
    }
  }

  // lesson files that are not listed in course.json
  for (const u of readdirSync(cdir).filter((n) => /^u\d{2}$/.test(n))) {
    for (const f of readdirSync(join(cdir, u))) {
      const m = f.match(/^(l\d{2})\.[a-z]{2}\.json$/);
      if (m && !listed.has(`${u}/${m[1]}`)) err(`${course}/${u}/${f}`, 'lesson file is not listed in course.json');
    }
  }

  // Arabic course titles
  const ar = arCourse;
  if (ar) {
    if (ar.id !== course) err(`${course}/course.ar.json`, `id must be «${course}»`);
    checkText(`${course}/course.ar.json`, 'title', ar.title);
    checkText(`${course}/course.ar.json`, 'description', ar.description);
    for (const unit of structure.units) {
      const u = ar.units?.[unit.id];
      if (!u) err(`${course}/course.ar.json`, `missing title for unit ${unit.id}`);
      else {
        checkText(`${course}/course.ar.json`, `units.${unit.id}.title`, u.title);
        checkText(`${course}/course.ar.json`, `units.${unit.id}.description`, u.description);
        for (const [lid, title] of Object.entries(u.lessonTitles ?? {})) {
          if (!unit.lessons.includes(lid)) err(`${course}/course.ar.json`, `units.${unit.id}.lessonTitles: «${lid}» is not listed in course.json`);
          checkText(`${course}/course.ar.json`, `units.${unit.id}.lessonTitles.${lid}`, title);
        }
      }
    }
  }
}

// ---------------- report ----------------
for (const w of warnings) console.log(`warning: ${w}`);
for (const e of errors) console.log(`ERROR: ${e}`);
console.log(`\nChecked ${stats.courses} course(s), ${stats.units} unit(s), ${stats.lessons} lesson(s) (${stats.planned} planned, not written yet), ${stats.steps} step(s), ${stats.exercises} exercise(s).`);
if (errors.length > 0) {
  console.log(`${errors.length} error(s) found. Fix them and upload again.`);
  process.exit(1);
}
console.log(warnings.length > 0 ? `Content is valid, with ${warnings.length} warning(s).` : 'Content is valid.');
