/* ============================================================
   PTHR3 DENIM — Main JavaScript
   File: js/main.js

   HOW THIS FILE IS ORGANIZED:
    1. Image paths  — every image used on the site, named clearly
    2. Piece data   — the 6 archive pieces (edit content here)
    3. State        — tracks which modal piece + image is open
    4. Modal        — open, close, switch images, build thumbnails
    5. Filter       — show/hide archive cards by status
    6. Mobile nav   — hamburger drawer open/close
    7. Nav scroll   — frosted background after scrolling 40px
    8. Reveal       — scroll-triggered fade-in animations
    9. Boot         — sets every image src on page load
   10. Events       — keyboard navigation and touch swipe

   TO ADD A NEW PIECE:
   ① Add image paths to IMGS below (use descriptive key names)
   ② Add an object to the pieces[] array
   ③ Add a .piece-card block in index.html (data-idx = array index)
   ④ Update the piece count in .section-count in index.html
   ============================================================ */


/* ── 1. IMAGE PATHS ─────────────────────────────────────────
   All paths are relative to index.html (the project root).
   Key names use the format: piecename_number or purpose_name
   so you can tell at a glance what each path points to.
   ─────────────────────────────────────────────────────────── */

const IMGS = {

  /* Hero + About section background */
  hero:     'pics/collage/IMG_2668.jpg',
  about_bg: 'pics/collage/1777591969940_filtered.JPG',

  /* PTH3-001  Stormcloud — black smoke bleach, distressed */
  stormcloud_1: 'pics/blac jeans/black jean.jpg',
  stormcloud_2: 'pics/blac jeans/black jeans2.jpg',
  stormcloud_3: 'pics/blac jeans/IMG_6493.jpg',
  stormcloud_4: 'pics/blac jeans/IMG_6504.jpg',

  /* PTH3-002  Void — all-black crinkle bleach */
  void_1: 'pics/blac jeans/BLACK JEANS.jpg',
  void_2: 'pics/blac jeans/black jeans shot.JPG',
  void_3: 'pics/blac jeans/bacl whtie.jpg',

  /* PTH3-003  Riptide — mid-blue bleach explosion */
  riptide_1: 'pics/blu ejeans/blue jean.jpg',
  riptide_2: 'pics/blu ejeans/IMG_3002.jpg',
  riptide_3: 'pics/blu ejeans/blue jeans.jpg',

  /* PTH3-004  Tide — light blue marble bleach */
  tide_1: 'pics/blu ejeans/blue jeans2.jpg',
  tide_2: 'pics/blu ejeans/IMG_2790.jpg',

  /* PTH3-005  Ghost — white/cream base, filtered bleach */
  ghost_1: 'pics/white jeasn/white jeans.jpg',
  ghost_2: 'pics/white jeasn/1777715328433_filtered.jpg',
  ghost_3: 'pics/white jeasn/IMG_1925.jpg',
  ghost_4: 'pics/white jeasn/IMG_2323.jpg',
  ghost_5: 'pics/white jeasn/IMG_1637.jpg',

  /* PTH3-006  Rust — amber/yellow stain treatment */
  rust_1: 'pics/yellow stain/yellwo stain.jpg',
  rust_2: 'pics/yellow stain/yellow stain 2.JPG',
  rust_3: 'pics/yellow stain/IMG_2863.jpg',

  /* Process section */
  material:    'pics/materail/material.jpg',
  workspace_1: 'pics/inv/IMG_3665.jpg',
  workspace_2: 'pics/inv/IMG_4033.jpg',

  /* Ambient / atmosphere */
  texture_brown: 'pics/brown.jpg',
  logo:          'pics/logo.jpg',
};


/* ── 2. PIECE DATA ──────────────────────────────────────────
   One object per archive piece.

   To update a piece: edit the fields below and save.
   Changes show up automatically in the card overlay and modal.

   Fields:
     number     — catalogue ID shown on the card & modal
     name       — piece name (card title + modal title)
     status     — badge label ("Personal Archive", "Available", etc.)
     size       — waist × inseam
     treatment  — how the denim was treated
     collection — collection name + year
     story      — italic quote-style paragraph inside the modal
     tags       — small label chips shown in the modal
     imgs       — IMGS keys: first key = card thumbnail + modal hero
   ─────────────────────────────────────────────────────────── */

const pieces = [
  {
    number:     'PTH3–001',
    name:       'Stormcloud',
    status:     'Personal Archive',
    size:       '38 × 30',
    treatment:  'Black smoke bleach wash, hand-distressed knees & hem',
    collection: 'Origin Collection — 2025',
    story:      '"The first experiment that proved the language. Black base bleached back into smoke — the patterns formed themselves. Stormcloud is where Pthr3 found its visual identity."',
    tags:       ['Black base', 'Bleach wash', 'Hand-distressed', 'Air dried'],
    imgs:       ['stormcloud_1', 'stormcloud_2', 'stormcloud_3', 'stormcloud_4'],
  },
  {
    number:     'PTH3–002',
    name:       'Void',
    status:     'Personal Archive',
    size:       '38 × 30',
    treatment:  'All-black with liquid crinkle bleach, no distress',
    collection: 'Origin Collection — 2025',
    story:      '"Dark base, darker intention. The bleach was applied to folded, crinkled fabric — the light patterns came through like cracks in something that refused to break."',
    tags:       ['All-black base', 'Crinkle bleach', 'No distress', 'Pool & stone shots'],
    imgs:       ['void_1', 'void_2', 'void_3'],
  },
  {
    number:     'PTH3–003',
    name:       'Riptide',
    status:     'Personal Archive',
    size:       '38 × 30',
    treatment:  'Mid-blue, bleach explosion pattern, raw distressed hem',
    collection: 'Origin Collection — 2025',
    story:      '"The bleach hit the mid-blue base and pulled it in every direction — explosion patterns across the thighs, raw hem left intentionally undone."',
    tags:       ['Mid-blue base', 'Bleach explosion', 'Raw hem', 'Heavy distress'],
    imgs:       ['riptide_1', 'riptide_2', 'riptide_3'],
  },
  {
    number:     'PTH3–004',
    name:       'Tide',
    status:     'Personal Archive',
    size:       '38 × 30',
    treatment:  'Light blue marble bleach wash, clean finish',
    collection: 'Origin Collection — 2025',
    story:      '"Lighter touch, same intention. The marble bleach on light denim creates a liquid texture — subtle from a distance, intricate up close."',
    tags:       ['Light blue base', 'Marble bleach', 'Clean finish', 'Pool edge shot'],
    imgs:       ['tide_1', 'tide_2'],
  },
  {
    // TODO: Replace story, treatment, and tags with the real details for Ghost
    number:     'PTH3–005',
    name:       'Ghost',
    status:     'Personal Archive',
    size:       '38 × 30',
    treatment:  'White/cream base, filtered bleach treatment',
    collection: 'Origin Collection — 2025',
    story:      '"[Add the real story for Ghost here.]"',
    tags:       ['White base', 'Bleach treated', 'Personal archive'],
    imgs:       ['ghost_1', 'ghost_2', 'ghost_3', 'ghost_4', 'ghost_5'],
  },
  {
    // TODO: Replace story, treatment, and tags with the real details for Rust
    number:     'PTH3–006',
    name:       'Rust',
    status:     'Personal Archive',
    size:       '38 × 30',
    treatment:  'Amber/yellow stain treatment, raw finish',
    collection: 'Origin Collection — 2025',
    story:      '"[Add the real story for Rust here.]"',
    tags:       ['Stain treatment', 'Amber wash', 'Personal archive'],
    imgs:       ['rust_1', 'rust_2', 'rust_3'],
  },
];


/* ── 3. STATE ────────────────────────────────────────────── */

// Tracks which piece and which image are currently shown in the modal
let currentPieceIndex = 0;
let currentImgIndex   = 0;


/* ── 4. MODAL FUNCTIONS ──────────────────────────────────── */

// Opens the modal and fills it with data for the piece at `index`
function openPiece(index) {
  currentPieceIndex = index;
  currentImgIndex   = 0;

  const piece = pieces[index];

  document.getElementById('mNum').textContent   = piece.number;
  document.getElementById('mName').textContent  = piece.name;
  document.getElementById('mStat').textContent  = piece.status;
  document.getElementById('mSize').textContent  = piece.size;
  document.getElementById('mTreat').textContent = piece.treatment;
  document.getElementById('mColl').textContent  = piece.collection;
  document.getElementById('mStory').textContent = piece.story;

  document.getElementById('mTags').innerHTML = piece.tags
    .map(tag => `<span class="tag">${tag}</span>`)
    .join('');

  setImg(0);
  buildThumbs();
  updateModalNav();

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// Switches the main modal image to the one at `index` within the current piece
function setImg(index) {
  currentImgIndex = index;
  const piece = pieces[currentPieceIndex];
  const img   = document.getElementById('mHeroImg');

  // Fade out → swap src → fade back in when loaded
  img.style.opacity = '0.3';
  img.onload = () => { img.style.opacity = '1'; };
  img.src = IMGS[piece.imgs[index]];
  if (img.complete) img.style.opacity = '1'; // already cached — skip the wait

  // Rebuild the dot indicators below the image
  document.getElementById('mDots').innerHTML = piece.imgs
    .map((_, i) => `<button class="dot${i === index ? ' active' : ''}" onclick="setImg(${i})" aria-label="Image ${i + 1}"></button>`)
    .join('');

  // Highlight the active thumbnail in the strip
  document.querySelectorAll('.thumb').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === index);
  });
}

// Builds the thumbnail strip below the modal image
function buildThumbs() {
  const piece = pieces[currentPieceIndex];
  const strip = document.getElementById('mThumbs');

  // No strip needed when there's only one image
  if (piece.imgs.length <= 1) {
    strip.innerHTML = '';
    return;
  }

  strip.innerHTML = piece.imgs
    .map((key, i) => `<img class="thumb${i === 0 ? ' active' : ''}" src="${IMGS[key]}" onclick="setImg(${i})" alt="View ${i + 1}">`)
    .join('');
}

// Updates the Prev / Next buttons with the adjacent piece names
function updateModalNav() {
  const total   = pieces.length;
  const prevIdx = (currentPieceIndex - 1 + total) % total;
  const nextIdx = (currentPieceIndex + 1) % total;

  const prevBtn = document.getElementById('mPrev');
  const nextBtn = document.getElementById('mNext');
  if (prevBtn) prevBtn.textContent = `← ${pieces[prevIdx].name}`;
  if (nextBtn) nextBtn.textContent = `${pieces[nextIdx].name} →`;
}

function prevPiece() {
  openPiece((currentPieceIndex - 1 + pieces.length) % pieces.length);
}

function nextPiece() {
  openPiece((currentPieceIndex + 1) % pieces.length);
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}


/* ── 5. FILTER ────────────────────────────────────────────── */

// Shows/hides archive cards by status. Called from filter buttons in HTML.
function filterPieces(status, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.piece-card').forEach(card => {
    const show = status === 'all' || card.dataset.status === status;
    card.style.display = show ? '' : 'none';
  });
}


/* ── 6. MOBILE NAV ───────────────────────────────────────── */

const hamburger = document.getElementById('navHamburger');
const drawer    = document.getElementById('mobileDrawer');
const backdrop  = document.getElementById('drawerBackdrop');
const nav       = document.getElementById('mainNav');

function openDrawer() {
  hamburger.classList.add('open');
  drawer.classList.add('open');
  backdrop.classList.add('open');
  nav.classList.add('nav-open'); // raises nav z-index above the backdrop
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  hamburger.classList.remove('open');
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
  nav.classList.remove('nav-open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  drawer.classList.contains('open') ? closeDrawer() : openDrawer();
});

backdrop.addEventListener('click', closeDrawer);

// Tapping any drawer link closes the menu before navigating
drawer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeDrawer);
});


/* ── 7. NAV SCROLL STATE ──────────────────────────────────── */

// Adds a frosted-glass background to the nav once the user scrolls down
function handleNavScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll(); // run once on load in case the page opens mid-scroll


/* ── 8. REVEAL ON SCROLL ─────────────────────────────────── */

// Watches .reveal and .reveal-group elements entering the viewport.
// Adds .visible to trigger the CSS fade-in. Stops watching after first trigger.
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal, .reveal-group').forEach(el => {
  revealObserver.observe(el);
});


/* ── 9. BOOT — assign all image srcs on page load ──────────── */

// Logo — nav and footer both use class="js-logo" so one line sets both
document.querySelectorAll('.js-logo').forEach(el => { el.src = IMGS.logo; });

// Hero full-viewport background
const heroImg = document.getElementById('heroBg');
if (heroImg) heroImg.src = IMGS.hero;

// Process section — main split image
const processMainImg = document.getElementById('processImg');
if (processMainImg) processMainImg.src = IMGS.material;

// Process strip — three images below the split layout
const processStripImgs = document.querySelectorAll('.process-strip-img');
const processStripSrcs = [IMGS.workspace_1, IMGS.workspace_2, IMGS.texture_brown];
processStripImgs.forEach((img, i) => {
  if (processStripSrcs[i]) img.src = processStripSrcs[i];
});

// About section — very faint atmospheric background
const aboutBgImg = document.getElementById('aboutBg');
if (aboutBgImg) aboutBgImg.src = IMGS.about_bg;

// Inquiry section — atmospheric background
const inquireBgImg = document.getElementById('inquireBg');
if (inquireBgImg) inquireBgImg.src = IMGS.ghost_2;

// Archive grid — one thumbnail per card (must match order in pieces[] array)
const cardThumbnails = ['stormcloud_1', 'void_1', 'riptide_1', 'tide_1', 'ghost_1', 'rust_1'];
cardThumbnails.forEach((key, i) => {
  const cardImg = document.getElementById(`card${i}`);
  if (cardImg) cardImg.src = IMGS[key];
});


/* ── 10. EVENTS ───────────────────────────────────────────── */

// Clicking the dark backdrop area (outside the modal panel) closes it
document.getElementById('modalOverlay').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

// Keyboard navigation while the modal is open
document.addEventListener('keydown', e => {
  if (!document.getElementById('modalOverlay').classList.contains('open')) return;

  const piece = pieces[currentPieceIndex];
  switch (e.key) {
    case 'Escape':
      closeModal();
      break;
    case 'ArrowLeft':
      // Previous image; if already at the first, jump to previous piece
      if (currentImgIndex > 0) setImg(currentImgIndex - 1);
      else prevPiece();
      break;
    case 'ArrowRight':
      // Next image; if already at the last, jump to next piece
      if (currentImgIndex < piece.imgs.length - 1) setImg(currentImgIndex + 1);
      else nextPiece();
      break;
  }
});

// Touch swipe on the modal — horizontal swipe navigates images and pieces
(function attachSwipeListener() {
  const overlay = document.getElementById('modalOverlay');
  let startX = 0;
  let startY = 0;

  overlay.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  overlay.addEventListener('touchend', e => {
    const deltaX = e.changedTouches[0].clientX - startX;
    const deltaY = e.changedTouches[0].clientY - startY;

    // Ignore taps or mostly-vertical swipes
    if (Math.abs(deltaX) < 40 || Math.abs(deltaY) > Math.abs(deltaX)) return;

    const piece = pieces[currentPieceIndex];
    if (deltaX < 0) {
      // Swiped left → next image or next piece
      if (currentImgIndex < piece.imgs.length - 1) setImg(currentImgIndex + 1);
      else nextPiece();
    } else {
      // Swiped right → previous image or previous piece
      if (currentImgIndex > 0) setImg(currentImgIndex - 1);
      else prevPiece();
    }
  }, { passive: true });
})();
