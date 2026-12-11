# מילי, גורת הלברדור

חבילת הדמות הקיימת מתוך [האנגלית של מיה](https://github.com/piniaminov-code/mia-english). אלה נכסים מהמשחק, לא יצירה חדשה.

## הקבצים

| קובץ | מה הוא מראה או עושה |
|---|---|
| `sprites/milly-base.png` | ישיבה מול המצלמה, חיוך סגור. |
| `sprites/milly-talk.png` | אותה ישיבה, פה פתוח לדיבור. |
| `sprites/milly-blink.png` | עיניים סגורות במצמוץ. |
| `sprites/milly-happy.png` | חיוך שמח, עיניים עצומות ולשון בחוץ. |
| `sprites/milly-tilt.png` | הטיית ראש סקרנית. |
| `sprites/milly-walk-1.png` | צעד ראשון ימינה. |
| `sprites/milly-walk-2.png` | כף קדמית מתרוממת בשלב המעבר. |
| `sprites/milly-walk-3.png` | הצעד הבא במחזור ההליכה. |
| `sprites/milly-walk-4.png` | שלב המעבר השני במחזור. |
| `sprites/milly-play.png` | קידה למשחק: כפות קדמיות נמוכות וזנב מורם. |
| `legacy/milly-forest.svg` | האיור הווקטורי הקודם, שנכתב בקוד. חולץ מ־`forest-demo.html`; האיור ב־`lesson3.html` זהה. קבוצות העיניים, הפה והזנב ניתנות להנפשה בנפרד. |
| `legacy/forest-motion.css` | כללי האנימציה של האיור: מצמוץ, פה, זנב, קפיצה, הטיה והליכה. |
| `animation/sprite-expression-reference.js` | קוד החלפת התמונות לדיבור, מצמוץ ותגובות, מתוך משחק הצבעים. |
| `animation/sprite-walk-source.js` | קטע הקוד המקורי להליכה, משחק וחזרה. תלוי במבנה, ב־CSS ובמצב המשחק המקורי; אינו ספרייה עצמאית. |

## מקור ועיצוב

- **הגרסה המאוירת:** ה־SVG נכתב בקוד עבור [משחק היער](https://piniaminov-code.github.io/mia-english/forest-demo.html). [תמונת הייחוס שנשלחה מ־Findog](https://www.findog.co.il/public/dogs/hoxulhr-77b20h6hefdr-2ucwa/t_k6reqy8k.webp) שימשה לשיפור האיור, בעיקר האוזניים והפנים. זה קישור לצילום הייחוס המקורי, לא עותק שלו; לא אומת שזה תצלום של מילי המשפחתית.
- **הגרסה במשחק הצבעים והחיות:** תמונת הבסיס נוצרה מטקסט במחולל תמונות, בלי להזין את תמונת Findog. ההבעות ותנוחות התנועה נוצרו בעריכת תמונת הבסיס או פריים הליכה קודם לפי הפירוט מטה. אלה תמונות דו־ממדיות בסגנון סרט אנימציה תלת־ממדי, לא מודל תלת־ממדי. המקור במאגר: `38cb7f2` (חמש ההבעות) ו־`993fbcb` (הליכה ומשחק).
- **מראה בתמונות בפועל:** פרווה קרמית בהירה, אוזניים שמוטות בגוון בז׳, ראש ועיניים חומות גדולים וחרטום קטן. סרט וקולר ורודים, עם תליון בצורת עצם זהובה. הסרט והקולר מופיעים בתמונת הבסיס אף שלא הוכתבו בפרומפט הבסיס, ואז נשמרו בווריאציות.
- **קובצי מקור זמינים:** כל עשר תמונות המשחק כאן הן עותקים ללא שינוי, 640×640 ב־RGBA עם רקע שקוף. התיעוד מראה שהפריימים להליכה ולמשחק התחילו ב־1254×1254, הוקטנו ויושרו לגובה כפות אחיד. הקבצים הגדולים עצמם, קובץ שכבות של תמונות ה־PNG, מודל תלת־ממדי ותנוחות נוספות לא נמצאו במקורות הזמינים. ה־SVG הוא גרסת עיצוב קודמת, לא מקור וקטורי של תמונות ה־PNG.
- **שילוב:** המסכים המלאים, עם ה־HTML, ה־CSS וה־JS המקוריים, נשארו ללא שינוי: [משחק הצבעים](https://piniaminov-code.github.io/mia-english/colors-demo.html), [משחק החיות](https://piniaminov-code.github.io/mia-english/animals-demo.html), [משחק היער](https://piniaminov-code.github.io/mia-english/forest-demo.html). מצב `talking` מחליף בין תמונת דיבור לבסיס, לא סנכרון לפי פונמות. מחזור ההליכה משתמש בארבעת הפריימים ומתהפך אופקית לכיוון החזרה.

## קול ElevenLabs

- **משחק הצבעים, שאלות הצבע והסיום המאושרים:** Alice - Clear, Engaging Educator, `voice_id: Xb7hH8MSUJpSbSDYk0k2`. מודל `eleven_v4`; בבקשות לקטעים אלה לא הוגדר `voice_settings`, ולכן נעשה שימוש בברירות המחדל של המודל. פורמט בקשה `mp3_44100_128`; לקבצים המאושרים הוחלה האטה ל־0.90× ללא שינוי גובה הצליל (FFmpeg `atempo=0.9`). אין להחליף ב־`eleven_multilingual_v2`, ששימש בניסיון קודם שלא נבחר. ההקלטות כבר נמצאות ב־`colors-audio.js` במאגר.
- **משחק החיות:** הקרדיט במשחק הוא Alice; `animals-audio.js` מאגד הקלטות קיימות שנעשה בהן שימוש חוזר, ולא נמצא מפרט מאומת לכל קטע בנפרד.
- **משחק היער המוקדם:** הקרדיט הוא Alice. נמצא תיעוד של ניסוי `eleven_v4_exp` בקול `mDxmQCEz8hmI2IU352FZ` (גם הוא בשם Alice; יציבות 0.50 ו־similarity 0.75 בניסיון הזה), אבל לא הוכח שהניסוי הזה הוא המקור לגרסה שבמשחק. לא לבלבל עם ה־ID המאומת של משחק הצבעים. קובצי היער הקיימים: `faudio1.js` ו־`faudio2.js`.

פרטי הקול הם תיעוד היסטורי של ההפקה. לא נוצרו הקלטות חדשות ולא נבדקו תנאי שימוש לאפליקציה החדשה.

## הפרומפטים המקוריים

אלה נוסחי הפרומפטים המדויקים שהפיקו את התנוחות שבמשחק. מחולל תמונות במצב Smart, יחס 1:1, בקשת 1K. שם הספק או גרסת המודל המדויקת לא נרשמו. ל־walk-1 ול־walk-4 מוצגת הבקשה החוזרת שהצליחה.

### `milly-base.png`

טקסט בלבד, ללא תמונת קלט.

```text
Original cute character for a children's English-learning game: a cream-white Labrador retriever puppy girl, sitting upright facing the viewer, in the polished 3D-animated-family-film art style (soft global illumination, subsurface-scattered fur, gentle rim light). Big glossy dark-brown eyes with bright white catchlights, soft cream fur with warm beige floppy ears, small dark nose, gentle friendly closed-mouth smile, tiny pink blush on cheeks. Full body visible, centered, soft oval shadow directly under the puppy. Isolated on a fully transparent background (alpha channel, no backdrop, no scenery). High-quality character render, appealing and warm, suitable for ages 4-6.
```

### `milly-talk.png`

תמונת קלט: `milly-base.png`.

```text
Keep the exact same character, pose, camera angle, lighting, style and fully transparent background. Change ONLY the mouth: open mouth mid-speech, jaw dropped naturally, small pink tongue visible inside, friendly talking expression. Everything else identical - same sitting pose, same eyes open, same bow and collar.
```

### `milly-happy.png`

תמונת קלט: `milly-base.png`.

```text
Keep the exact same character, sitting pose, camera angle, lighting, style and fully transparent background. Change ONLY the expression to joyful celebration: big open-mouth happy smile with tongue out to one side, eyes squeezed into happy upward crescents, ears slightly lifted with excitement. Everything else identical - same bow, collar, body, colors.
```

### `milly-tilt.png`

תמונת קלט: `milly-base.png`.

```text
Keep the exact same character, sitting pose, camera angle, lighting, style and fully transparent background. Change ONLY the head: tilt her head curiously to her left (viewer's right) about 15 degrees, one eyebrow raised, curious questioning expression, mouth closed in a small questioning pout. Everything else identical - same bow, collar, body, colors.
```

### `milly-blink.png`

תמונת קלט: `milly-base.png`.

```text
Keep the exact same character, pose, camera angle, lighting, style and fully transparent background. Change ONLY the eyes: both eyes gently closed mid-blink (soft closed eyelids), mouth keeps the same gentle closed smile. Everything else identical.
```

### `milly-walk-1.png`

תמונת קלט: `milly-base.png`.

```text
Keep the exact same cute cream-white Labrador retriever puppy character, same face, same ears, same markings, same polished 3D-animated-family-film art style, same soft lighting, same fully transparent background, same square canvas. Change ONLY the pose: the puppy is now STANDING in side profile facing toward the right edge of the canvas, mid-stride walking pose. All four legs clearly visible: one front leg reaching forward with its paw touching the ground, the other front leg extended back, hind legs in matching diagonal stride. Head facing right, tail held level. All paws aligned on one invisible horizontal ground line. Full body visible, centered horizontally, paws close to the bottom of the canvas.
```

### `milly-walk-2.png`

תמונת קלט: `milly-walk-1.png`.

```text
Keep the exact same cute cream-white Labrador puppy character in side profile facing right, same art style, same lighting, same scale, same position on the square canvas, same fully transparent background. Change ONLY the leg positions to the next walking phase: the front leg that was reaching forward is now planted directly under her shoulder, the other front leg is lifted and bent, swinging forward under her chest; the hind legs pass under her body, one hind paw just lifting off the ground. Head, body, tail and everything else stay exactly the same. Planted paws touch the same invisible horizontal ground line as before.
```

### `milly-walk-3.png`

תמונת קלט: `milly-walk-1.png`.

```text
Keep the exact same cute cream-white Labrador puppy character in side profile facing right, same art style, same lighting, same scale, same position on the square canvas, same fully transparent background. Change ONLY the leg positions to the opposite stride: now the OTHER front leg reaches forward with its paw touching the ground, and the front leg that was forward in the reference is extended back pushing off; hind legs swap to the matching opposite diagonal stride. Head, body, tail and everything else stay exactly the same. Planted paws touch the same invisible horizontal ground line as before.
```

### `milly-walk-4.png`

תמונת קלט: `milly-walk-2.png`.

```text
Same cute cartoon Labrador puppy, side profile facing right, same style, same scale, same position on the canvas, transparent background. Only the legs change: mirror the walking step - the front paw that is lifted in the reference is now on the ground under her shoulder, and the front paw that is on the ground in the reference is now lifted and tucked; back paws swap the same way. Everything else identical.
```

### `milly-play.png`

תמונת קלט: `milly-walk-1.png`.

```text
Same cute cartoon Labrador puppy, side profile facing right, same style, same lighting, same scale on the canvas, transparent background. Only the pose changes: she is in a playful play-bow - front legs stretched forward and low with her chest down near the ground, hindquarters up in the air, tail raised high and happy, mouth open in a joyful smile. Front paws touch the same ground line.
```
