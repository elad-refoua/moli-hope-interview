(() => {
  const guide = document.querySelector('#guide');
  const jump = document.querySelector('.walk-jump');
  const chapters = [...guide.querySelectorAll('[data-chapter]')];
  const methods = [...guide.querySelectorAll('[data-route]')];
  const routePicker = guide.querySelector('.method');
  const previous = guide.querySelector('.back');
  const next = guide.querySelector('.forward');
  const modal = guide.querySelector('dialog');
  const viewer = modal.querySelector('.viewer-scroll');
  const zoomButton = modal.querySelector('.change-size');

  // The outlines use coordinates in the guest browser's 760 by 680 CSS pixel viewport.
  const screens = [
    {
      id: 'entry', title: 'פותחים את הראיון',
      copy: 'לחצו באתר על ״להתחלת התרגול״. בלשונית שתיפתח ב־Cesura תראו את תמונת המראיינת. לחצו מתחתיה על ״בואו נתחיל״.',
      alt: 'מסך הכניסה של מולי וכפתור בואו נתחיל מתחת לתמונה',
      marks: [[112,517,536,57]]
    },
    {
      id: 'register', title: 'נכנסים כאורחים',
      copy: 'גללו אל ״הפרטים שלכם״. הזינו שם פרטי ובחרו מגדר. קראו את תנאי השימוש ומדיניות הפרטיות. אם אתם מסכימים, סמנו את התיבה ולחצו על ״אישור״.',
      alt: 'טופס האורח עם שדות שם ומגדר, תיבת הסכמה וכפתור אישור',
      marks: [[664,524,18,18],[44,607,100,41]]
    },
    {
      id: 'welcome', title: 'עוברים על ההנחיות',
      copy: 'בשני מסכי ההיכרות גללו עד למטה ולחצו על ״הבא״ בכל מסך. אם מופיע ״יש עוד למטה״, אפשר ללחוץ עליו כדי להמשיך לגלול.',
      alt: 'בתחתית עמוד ההנחיות מופיע כפתור הבא משמאל',
      marks: [[44,605,100,42]]
    },
    {
      id: 'choose', title: 'איך תרצו למסור קורות חיים?',
      copy: 'במסך ״לפני שמתחילים״ אפשר להדביק טקסט או להעלות מסמך. בחרו כאן במדריך את הדרך שמתאימה לכם כדי לראות איפה ללחוץ ב־Cesura.',
      alt: 'אפשרויות למסירת קורות החיים בצד התחתון של חלונית צירוף מסמך',
      marks: [[254,467,287,42]], fileMarks: [[553,466,131,44]]
    },
    {
      id: 'paste', route: 'text', title: 'מדביקים ומאשרים',
      copy: 'לחצו על ״אפשר גם לכתוב או להדביק אותה כאן״. הדביקו את קורות החיים בשדה ״העבודה שלכם״ ולחצו על ״השתמשו בטקסט הזה״ כדי לאשר את הטקסט.',
      alt: 'קורות חיים לדוגמה בשדה הטקסט וכפתור השתמשו בטקסט הזה',
      marks: [[518,489,166,42]]
    },
    {
      id: 'ready', route: 'text', title: 'בודקים שהטקסט נקלט',
      copy: 'חפשו את הכיתוב ״העבודה שכתבתם״ ואת מספר התווים. כשהם מופיעים, לחצו על ״התחלת סימולציה״ בתחתית המסך.',
      alt: 'מספר התווים שנקלטו וכפתור התחלת סימולציה',
      marks: [[469,471,203,22],[44,605,163,42]]
    },
    {
      id: 'uploaded', route: 'file', title: 'בוחרים קובץ ומתחילים',
      copy: 'לחצו על ״בחירת קובץ״. בחרו PDF עם טקסט שניתן לסמן או קובץ Word ‏(.docx), עד 5MB. חכו להופעת שם הקובץ ומספר התווים, ואז לחצו על ״התחלת סימולציה״.',
      alt: 'שם קובץ לדוגמה ומספר התווים מתחת לכפתור החלפת קובץ, וכפתור התחלת סימולציה',
      marks: [[511,467,161,32],[44,605,163,42]]
    },
    {
      id: 'hello', title: 'שולחים הודעה ראשונה',
      copy: 'מולי מחכה שתפתחו בשיחה. הקלידו ברכה קצרה בשדה למטה ולחצו על החץ הכחול שמשמאל להודעה. חכו לתשובה והמשיכו משם.',
      alt: 'שדה ההודעה עם ברכה לדוגמה וחץ השליחה משמאל',
      marks: [[21,581,40,40]]
    },
    {
      id: 'finish', title: 'מסיימים את הראיון',
      copy: 'כשתרצו לסיים, כתבו ״סיימתי״ ושלחו את ההודעה. אחרי הפרידה של מולי לחצו על ״סיום״ בפינה השמאלית העליונה כדי לעבור לאישור הסיום.',
      alt: 'סוף שיחת דוגמה וכפתור סיום למעלה משמאל',
      marks: [[12,78,81,39]]
    },
    {
      id: 'confirm', title: 'מאשרים את סיום השיחה',
      copy: 'לחצו על ״סיום השיחה״ כשתהיו מוכנים לקבל משוב. אחרי האישור הראיון נסגר. אם תרצו להוסיף תשובה לפני כן, לחצו על ״ביטול״.',
      alt: 'חלונית אישור עם האפשרויות ביטול וסיום השיחה',
      marks: [[88,382,108,42]]
    },
    {
      id: 'results', title: 'פותחים את המשוב',
      copy: 'המתינו עד שהדוח יהיה מוכן. כשמופיע מסך ״דוח סימולציה״, לחצו על ״התחלה״ כדי לקרוא את המשוב. גללו לסוף הדוח ולחצו על ״הבא״.',
      alt: 'מסך דוח הסימולציה ובתחתיתו כפתור התחלה',
      marks: [[52,622,100,42]]
    },
    {
      id: 'debrief', title: 'שואלים על המשוב',
      copy: 'בשיחת העיבוד אפשר לחזור עם מולי לתשובה מסוימת ולשאול איך היא הובנה. כדי לעבור לשאלון לחצו על ״הבא״. אפשר להמשיך גם בלי לכתוב הודעה.',
      alt: 'שיחת עיבוד המשוב עם מולי וכפתור הבא בפינה התחתונה',
      marks: [[16,621,100,42]]
    },
    {
      id: 'handoff', title: 'מגיעים לשאלון החוויה',
      copy: 'שאלון החוויה אמור להיפתח אוטומטית בלשונית חדשה. אם אתם עדיין רואים את המסך הזה, לחצו על ״פתיחת שאלון המשוב״. השאירו את הלשונית של Cesura פתוחה להורדת הדוח.',
      alt: 'בשלב 4 מתוך 5 מופיע כפתור פתיחת שאלון המשוב',
      marks: [[512,376,188,42]]
    },
    {
      id: 'survey', title: 'ממלאים את השאלון',
      copy: 'בלשונית של Qualtrics לחצו על ״הדף הבא״ כדי להתקדם. בשאלות הפתוחות אפשר לבחור ״המשך בלי לענות״ אחרי התזכורת. בשאלות הסגורות בחרו תשובה לכל סעיף.',
      alt: 'שאלון החוויה מתחיל בשאלה פתוחה ומתחתיה כפתור הדף הבא',
      marks: [[24,518,120,44]]
    },
    {
      id: 'return', image: 'handoff', title: 'חוזרים ללשונית של Cesura',
      copy: 'אחרי מילוי השאלון חזרו ללשונית שבה התנהל הראיון. הפעם לחצו על ״הבא״ בתחתית המסך כדי להגיע לדוח להורדה.',
      alt: 'בחזרה למסך השאלון ב־Cesura כפתור הבא נמצא למטה משמאל',
      marks: [[52,621,100,42]]
    },
    {
      id: 'download', title: 'שומרים את הדוח',
      copy: 'במסך הסיום לחצו על ״ייצוא ל-PDF״ כדי לשמור עותק של המשוב. אם תרצו לחזור אליו בהמשך, שמרו אותו במקום פרטי במכשיר שלכם.',
      alt: 'מסך הסיום וכפתור ייצוא הדוח ל־PDF במרכזו',
      marks: [[306,527,132,42]]
    }
  ];

  let route = 'text';
  let step = 0;
  let slides = screens.filter(screen => !screen.route || screen.route === route);
  function setImage(container, screen) {
    const image = container.querySelector('img');
    image.src = './screens/' + (screen.image || screen.id) + '.png';
    image.alt = screen.alt;
    container.querySelectorAll('.focus-box').forEach(node => node.remove());
    const boxes = route === 'file' && screen.fileMarks ? screen.fileMarks : screen.marks;
    for (const [x, y, width, height] of boxes) {
      const mark = document.createElement('span');
      mark.className = 'focus-box';
      mark.setAttribute('aria-hidden', 'true');
      mark.style.left = (x - 8) / 760 * 100 + '%';
      mark.style.top = (y - 8) / 680 * 100 + '%';
      mark.style.width = (width + 16) / 760 * 100 + '%';
      mark.style.height = (height + 16) / 680 * 100 + '%';
      container.append(mark);
    }
  }
  function showStep(index) {
    step = index;
    const screen = slides[step];
    const chapter = chapters.filter(button => slides.findIndex(s => s.id === button.dataset.chapter) <= step).pop();
    for (const button of chapters) button.setAttribute('aria-pressed', String(button === chapter));
    for (const button of methods) button.setAttribute('aria-pressed', String(button.dataset.route === route));
    routePicker.hidden = chapter.dataset.chapter !== 'choose';
    guide.querySelector('.counter').textContent = 'צילום ' + (step + 1) + ' מתוך ' + slides.length;
    guide.querySelector('#walk-title').textContent = screen.title;
    guide.querySelector('.walk-text').textContent = screen.copy;
    previous.disabled = step === 0;
    next.textContent = step === slides.length - 1 ? 'לתחילת המדריך' : 'לצילום הבא';
    setImage(guide.querySelector('figure .capture'), screen);
    if (guide.contains(document.activeElement) && guide.querySelector('.walk-info').getBoundingClientRect().top < 0) {
      guide.querySelector('.walk-info').scrollIntoView({block: 'start', behavior: 'instant'});
    }
  }
  chapters.forEach(button => button.addEventListener('click', () => {
    showStep(slides.findIndex(s => s.id === button.dataset.chapter));
  }));
  methods.forEach(button => button.addEventListener('click', () => {
    if (button.dataset.route === route) return;
    route = button.dataset.route;
    const screenId = slides[step].id === 'choose' ? 'choose' : (route === 'file' ? 'uploaded' : 'paste');
    slides = screens.filter(s => !s.route || s.route === route);
    showStep(slides.findIndex(s => s.id === screenId));
  }));
  previous.addEventListener('click', () => showStep(Math.max(0, step - 1)));
  next.addEventListener('click', () => showStep((step + 1) % slides.length));

  function zoom(enabled) {
    viewer.classList.toggle('large', enabled);
    zoomButton.textContent = enabled ? 'הקטנה' : 'הגדלה';
    zoomButton.setAttribute('aria-pressed', String(enabled));
    const mark = viewer.querySelector('.focus-box');
    viewer.scrollLeft = mark.offsetLeft + (mark.offsetWidth - viewer.clientWidth) / 2;
    viewer.scrollTop = mark.offsetTop + (mark.offsetHeight - viewer.clientHeight) / 2;
  }
  function openImage() {
    const screen = slides[step];
    modal.querySelector('strong').textContent = screen.title;
    setImage(viewer.querySelector('.capture'), screen);
    modal.showModal();
    zoom(matchMedia('(max-width: 760px)').matches);
  }
  zoomButton.addEventListener('click', () => zoom(!viewer.classList.contains('large')));
  guide.querySelector('.shot-button').addEventListener('click', openImage);
  guide.querySelector('.enlarge').addEventListener('click', openImage);
  modal.querySelector('.close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  showStep(0);
  guide.hidden = false;
  jump.hidden = false;
  if (location.hash === '#guide') guide.scrollIntoView({behavior: 'instant'});
})();
