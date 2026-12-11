import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GLightbox from 'glightbox';
import {
  createIcons,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Footprints,
  Globe2,
  GraduationCap,
  Home,
  Leaf,
  ListChecks,
  Map,
  MapPin,
  Menu,
  Palette,
  PlayCircle,
  PlusCircle,
  ShoppingBag,
  Tent,
  Users,
  Waves,
  X,
  Youtube,
  ZoomIn,
} from 'lucide';

// 1. Render tree-shaken Lucide icons cleanly
createIcons({
  icons: {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    Award,
    BookOpen,
    Building2,
    Calendar,
    CheckCircle2,
    ChevronRight,
    Clock,
    Compass,
    Footprints,
    Globe2,
    GraduationCap,
    Home,
    Leaf,
    ListChecks,
    Map,
    MapPin,
    Menu,
    Palette,
    PlayCircle,
    PlusCircle,
    ShoppingBag,
    Tent,
    Users,
    Waves,
    X,
    Youtube,
    ZoomIn,
  },
});

// 2. Floating Navbar Scroll State & Mobile Drawer Navigation (GPU transform + opacity)
const navPill = document.getElementById('nav-pill');
const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
const mobileCloseBtn = document.getElementById('mobile-menu-close');
const mobileDrawerBackdrop = document.getElementById('mobile-drawer-backdrop');
const mobileDrawerPanel = document.getElementById('mobile-drawer-panel');
const mobileNavLinks = document.querySelectorAll<HTMLAnchorElement>('.mobile-nav-link');
const desktopNavLinks = document.querySelectorAll<HTMLAnchorElement>('.desktop-nav-link');

function updateNavbarState() {
  if (!navPill) return;
  navPill.classList.toggle('is-scrolled', window.scrollY > 24);
}

function openMobileDrawer() {
  if (!mobileDrawerBackdrop || !mobileDrawerPanel || !mobileToggleBtn) return;
  mobileDrawerBackdrop.classList.add('is-open');
  mobileDrawerPanel.classList.add('is-open');
  mobileDrawerBackdrop.setAttribute('aria-hidden', 'false');
  mobileToggleBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
  if (!mobileDrawerBackdrop || !mobileDrawerPanel || !mobileToggleBtn) return;
  mobileDrawerBackdrop.classList.remove('is-open');
  mobileDrawerPanel.classList.remove('is-open');
  mobileDrawerBackdrop.setAttribute('aria-hidden', 'true');
  mobileToggleBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

mobileToggleBtn?.addEventListener('click', () => {
  const expanded = mobileToggleBtn.getAttribute('aria-expanded') === 'true';
  if (expanded) closeMobileDrawer();
  else openMobileDrawer();
});

mobileCloseBtn?.addEventListener('click', closeMobileDrawer);
mobileDrawerBackdrop?.addEventListener('click', (event) => {
  if (event.target === mobileDrawerBackdrop) closeMobileDrawer();
});
mobileNavLinks.forEach((link) => link.addEventListener('click', closeMobileDrawer));

window.addEventListener('scroll', updateNavbarState, { passive: true });
updateNavbarState();

// Active navigation link sync on scroll (homepage only)
const trackedTargets = document.querySelectorAll<HTMLElement>(
  '#home, #tentang-kami, #kegiatan-crocki, #kreativitas, #kertas-kreatif, #mural, #bermain-di-alam, #bermain-sama-hewan, #rekam-jejak, #komunitas'
);

const ACTIVITY_IDS = new Set([
  'kegiatan-crocki',
  'kreativitas',
  'kertas-kreatif',
  'mural',
  'bermain-di-alam',
  'bermain-sama-hewan',
]);

if ('IntersectionObserver' in window && trackedTargets.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id') || '';
        const mappedHash = ACTIVITY_IDS.has(id) ? '#kegiatan-crocki' : `#${id}`;
        desktopNavLinks.forEach((link) => {
          const href = link.getAttribute('href') || '';
          link.classList.toggle('is-active', href.endsWith(mappedHash));
        });
      });
    },
    { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
  );
  trackedTargets.forEach((el) => navObserver.observe(el));
}

// 3. GSAP + ScrollTrigger: River Flow SVG Animation & Staggered GPU Card Reveals
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  // Animate desktop center SVG river flow synced with scroll progress
  const riverFlowPath = document.getElementById('river-flow-path') as SVGPathElement | null;
  const riverJourneyEl = document.getElementById('river-journey');

  if (riverFlowPath && riverJourneyEl) {
    const pathLength = riverFlowPath.getTotalLength();
    gsap.set(riverFlowPath, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    gsap.to(riverFlowPath, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: riverJourneyEl,
        start: 'top 72%',
        end: 'bottom 78%',
        scrub: 0.7,
      },
    });
  }

  // Reveal section headings smoothly
  gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.65,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
    });
  });

  // Staggered reveal for each River Stop (Pos 0 - Pos 4)
  gsap.utils.toArray<HTMLElement>('[data-gsap-stop]').forEach((stopEl) => {
    gsap.from(stopEl, {
      y: 28,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: stopEl,
        start: 'top 86%',
        once: true,
      },
    });
  });

  // Staggered reveal for Partner & Community/Store cards
  const cards = gsap.utils.toArray<HTMLElement>('[data-gsap-card]');
  if (cards.length > 0) {
    ScrollTrigger.batch(cards, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.from(batch, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      },
    });
  }
}

// 4. GLightbox On-Demand Media & Gallery Lightbox
GLightbox({
  selector: '.glightbox-video',
  touchNavigation: true,
  autoplayVideos: true,
});

GLightbox({
  selector: '.glightbox-gallery',
  touchNavigation: true,
  loop: true,
  zoomable: true,
});

// 5. Accessible Partner Detail Modal (+9 Instansi & Sekolah Lainnya)
const partnersModal = document.getElementById('partners-modal');
const openPartnersButtons = document.querySelectorAll<HTMLButtonElement>('[data-open-partners]');
let lastFocusedEl: HTMLElement | null = null;

function openPartnersModal() {
  if (!partnersModal) return;
  lastFocusedEl = document.activeElement as HTMLElement | null;
  partnersModal.classList.add('is-open');
  partnersModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeBtn = partnersModal.querySelector<HTMLButtonElement>('[data-modal-close]');
  window.setTimeout(() => closeBtn?.focus(), 60);
}

function closePartnersModal() {
  if (!partnersModal) return;
  partnersModal.classList.remove('is-open');
  partnersModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocusedEl?.focus();
}

openPartnersButtons.forEach((btn) => btn.addEventListener('click', openPartnersModal));
partnersModal?.querySelectorAll<HTMLButtonElement>('[data-modal-close]').forEach((btn) => {
  btn.addEventListener('click', closePartnersModal);
});
partnersModal?.addEventListener('click', (event) => {
  if (event.target === partnersModal) closePartnersModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (partnersModal?.classList.contains('is-open')) {
    closePartnersModal();
  } else if (mobileDrawerPanel?.classList.contains('is-open')) {
    closeMobileDrawer();
  }
});

