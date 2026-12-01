import React, { useEffect, useRef, useState } from 'react';
import './Gallery.css';
import AsciifyImage from '../components/AsciifyImage';

const R2_PUBLIC_BASE = 'https://pub-0f426a76f2e34b4181c64e9ecf44e425.r2.dev';
const configuredListUrl = (process.env.REACT_APP_R2_LIST_URL || '').trim();
const R2_LIST_ENDPOINT = (configuredListUrl && !configuredListUrl.includes('.r2.dev'))
  ? configuredListUrl
  : '/.netlify/functions/r2-gallery';

const encodeKey = (key) => key.split('/').map(encodeURIComponent).join('/');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const extractFilenameTimestamp = (name) => {
  const m = String(name || '').match(/(20\d{2})(\d{2})(\d{2})(?:[-_](\d{2})(\d{2})(\d{2})|[-_]WA(\d+))?/i);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const hour = m[4] ? Number(m[4]) : 0;
  const min = m[5] ? Number(m[5]) : 0;
  const sec = m[6] ? Number(m[6]) : 0;
  const ms = m[7] ? Math.min(999, Number(m[7])) : 0;
  return Date.UTC(year, month - 1, day, hour, min, sec, ms);
};

const getSortTimestamp = (item, fallbackOrder = 0) => {
  const fileTs = extractFilenameTimestamp(item.key || item.src);
  if (fileTs !== null) return fileTs;
  if (item.lastModified) {
    const uploadedTs = Date.parse(item.lastModified);
    if (!Number.isNaN(uploadedTs)) return uploadedTs;
  }
  return Date.UTC(Number(item.year) || 2023, 5, 1) - fallbackOrder * 1000;
};

const sortByTimestampDesc = (items) =>
  items
    .map((item, idx) => ({ item, ts: getSortTimestamp(item, idx), idx }))
    .sort((a, b) => (b.ts - a.ts) || (a.idx - b.idx))
    .map(({ item }) => item);

const buildR2Meta = (key, lastModified) => {
  const base = key.split('/').pop().replace(/(?:\.(?:jpe?g|png|webp|gif|avif))+$/i, '');
  const dateMatch = base.match(/(20\d{2})(\d{2})(\d{2})/);
  const year = dateMatch
    ? Number(dateMatch[1])
    : (lastModified ? new Date(lastModified).getFullYear() : new Date().getFullYear());
  const monthLabel = dateMatch ? MONTHS[Number(dateMatch[2]) - 1] : '';
  const cleanLabel = base
    .replace(/^(?:IMG|PXL|DSC)[-_]?20\d{6}[-_]?(?:WA\d+|\d+)?(?:[-_]?HDR)?/i, '')
    .replace(/[_-]+/g, ' ')
    .trim();
  const label = cleanLabel || (monthLabel ? `Community Moment ${monthLabel} ${year}` : `Community Moment ${year}`);
  return {
    key,
    lastModified: lastModified || '',
    src: `${R2_PUBLIC_BASE}/${encodeKey(key)}`,
    fallbackSrc: null,
    alt: `Krish Satasiya — ${label}`,
    label,
    span: 'normal',
    year,
    desc: `Krish Satasiya at ${label} — tech community event in Gujarat, India.`,
  };
};

// Helper: (filename, label, span, year, description)
const g = (file, label, span = 'normal', year = 2026, desc = '') => ({
  key: file,
  src: `${R2_PUBLIC_BASE}/${encodeKey(file)}`,
  fallbackSrc: `/assets/gallery/${encodeURIComponent(file)}`,
  alt: `Krish Satasiya — ${label}`,
  label,
  span,
  year,
  desc: desc || `Krish Satasiya at ${label} — tech community event in Gujarat, India.`,
});

// ── GALLERY: newest first ──
const GALLERY = [
  // May 2026
  g('IMG-20260502-WA0007.jpg', 'Tech Event May 2026', 'normal', 2026, 'Krish Satasiya at a tech event, May 2026.'),

  // April 2026
  g('IMG_20260424_214629.jpg', 'Night Event April 2026', 'wide', 2026, 'Krish Satasiya at a night community event, April 2026.'),
  g('IMG-20260424-WA0096.jpg', 'Event Coordination April 2026', 'normal', 2026, 'Krish Satasiya coordinating a tech event, April 2026.'),
  g('IMG_20260404_133310.jpg', 'Tech Gathering April 2026', 'normal', 2026, 'Krish Satasiya at a tech gathering, April 2026.'),

  // March 2026
  g('IMG_20260314_151530.jpg', 'Community Event March 2026', 'wide', 2026, 'Krish Satasiya at a community event, March 2026.'),
  g('IMG-20260314-WA0017.jpg', 'Dev Meetup March 2026', 'normal', 2026, 'Krish Satasiya at a developer meetup, March 2026.'),
  g('IMG-20260308-WA0019.jpg', 'Tech Session March 2026', 'normal', 2026, 'Krish Satasiya at a tech session, March 2026.'),
  g('20260314_083840.jpg', 'Community Event March 2026 II', 'normal', 2026, 'Krish Satasiya at a developer community event, March 2026.'),
  g('IMG_20260301_152043.jpg', 'Community Day March 2026', 'wide', 2026, 'Krish Satasiya at community day, March 2026.'),
  g('IMG_20260301_153209.jpg', 'Team Collaboration March 2026', 'normal', 2026, 'Krish Satasiya with the team, March 2026.'),

  // February 2026 — Laracon India
  g('IMG_20260201_184757.jpg', 'Laracon India 2026 — Evening', 'wide', 2026, 'Evening session at Laracon India 2026, attended by Krish Satasiya.'),
  g('IMG_20260201_165757.jpg', 'Laracon India 2026 — Networking', 'normal', 2026, 'Networking session at Laracon India 2026.'),
  g('IMG_20260201_112442.jpg', 'Laracon India 2026 — Conference', 'tall', 2026, 'Krish Satasiya at Laracon India conference, February 2026.'),
  g('IMG_20260201_112413.jpg', 'Laracon India 2026 — Stage', 'wide', 2026, 'Krish Satasiya volunteering at Laracon India 2026.'),
  g('IMG_20260201_103117.jpg', 'Laracon India 2026 — Backstage', 'normal', 2026, 'Behind the scenes at Laracon India 2026.'),
  g('IMG_20260201_100707.jpg', 'Laracon India 2026 — Morning', 'normal', 2026, 'Morning setup at Laracon India 2026.'),
  g('IMG_20260201_100316.jpg', 'Laracon India 2026 — Team', 'normal', 2026, 'Krish Satasiya with volunteer team at Laracon India 2026.'),

  // January 2026
  g('IMG_20260131_074832.jpg', 'Morning Event Jan 2026 II', 'wide', 2026, 'Krish Satasiya at a morning community event, January 2026.'),
  g('IMG_20260131_074538.jpg', 'Morning Tech Event January 2026', 'normal', 2026, 'Krish Satasiya at a morning tech event, January 2026.'),
  g('IMG_20260117_185948.jpg', 'Community Event January 2026', 'normal', 2026, 'Krish Satasiya at a community event, January 2026.'),
  g('IMG_20260110_115343.jpg', 'Community Meetup January 2026', 'wide', 2026, 'Krish Satasiya at a developer meetup, January 2026.'),
  g('IMG_20260110_110325.jpg', 'Open Source Weekend Jan 2026', 'normal', 2026, 'Krish Satasiya at Open Source Weekend, January 2026.'),
  g('IMG_20260110_070431.jpg', 'Early Morning Event Jan 2026', 'normal', 2026, 'Krish Satasiya at an early morning event, January 2026.'),

  // 2025 — Named Events
  g('JS Gujarat Team.jpg', 'JavaScript Gujarat — Team', 'wide', 2025, 'Krish Satasiya with JavaScript Gujarat community team.'),
  g('Js Gujarat Team 2.jpg', 'JavaScript Gujarat — Meetup', 'normal', 2025, 'Krish Satasiya at JS Gujarat community meetup.'),
  g('Js Gujarat.jpg', 'JavaScript Gujarat Community', 'normal', 2025, 'Krish Satasiya at JavaScript Gujarat, the regional JS developer community.'),
  g('JS Gujarat (2).jpg', 'JavaScript Gujarat — Session', 'normal', 2025, 'JS Gujarat developer session attended by Krish Satasiya.'),
  g('FlutterFlow Event.jpg', 'FlutterFlow Event', 'wide', 2025, 'Krish Satasiya at the FlutterFlow community event.'),
  g('FlutterFlow Meetup - NFSU.jpg', 'FlutterFlow Meetup — NFSU', 'normal', 2025, 'Krish Satasiya at FlutterFlow Meetup at NFSU, Gandhinagar.'),
  g('7 Span Meetup.jpg', '7Span Meetup', 'wide', 2025, 'Krish Satasiya at 7Span community meetup, Ahmedabad.'),
  g('7span - Visit.jpg', '7Span Office Visit', 'normal', 2025, 'Krish Satasiya visiting 7Span office, Ahmedabad.'),
  g('Atlasian Meetup.jpg', 'Atlassian Community Meetup', 'normal', 2025, 'Krish Satasiya at Atlassian community meetup, Gujarat.'),
  g('CCD - Cloud Community Day Gandhinagar 2.jpg', 'Cloud Community Day Gandhinagar', 'wide', 2025, 'Krish Satasiya at Cloud Community Day (CCD) Gandhinagar 2025.'),
  g('CCD - Cloud Community Day Gandhinagar.jpg', 'CCD Gandhinagar — Stage', 'normal', 2025, 'Stage event at Cloud Community Day Gandhinagar, GDG Cloud.'),
  g('CCD - GDG Cloud Gn Team.jpg', 'GDG Cloud Gandhinagar Team', 'normal', 2025, 'Krish Satasiya with GDG Cloud Gandhinagar core team.'),
  g('Crew CCD.webp', 'CCD Crew — GDG Cloud', 'wide', 2025, 'Crew photo at Cloud Community Day, GDG Cloud Gandhinagar.'),
  g('Wrokshop CCD - Cloud Community Day Gandhinagar.jpg', 'CCD Workshop Session', 'normal', 2025, 'Workshop session at Cloud Community Day Gandhinagar.'),
  g('Best Volunter Award - ccd - gdg cloud gn.jpg', 'Best Volunteer Award — GDG Cloud GN', 'normal', 2025, 'Krish Satasiya receives Best Volunteer Award at GDG Cloud Gandhinagar CCD.'),

  // December 2025
  g('IMG_20251228_101959.jpg', 'Community Event Dec 2025', 'wide', 2025, 'Krish Satasiya at a community event, December 2025.'),

  // November 2025
  g('IMG_20251122_124422.jpg', 'Community Gathering Nov 2025', 'wide', 2025, 'Krish Satasiya at a community gathering, November 2025.'),
  g('IMG_20251122_133349.jpg', 'Workshop Session Nov 2025', 'normal', 2025, 'Workshop session attended by Krish Satasiya, November 2025.'),
  g('IMG_20251129_101854321.jpg', 'Tech Event Nov 2025', 'normal', 2025, 'Krish Satasiya at a tech event, November 2025.'),
  g('IMG-20251116-WA0053.jpg', 'Tech Event November 2025', 'normal', 2025, 'Krish Satasiya at a tech event, November 2025.'),
  g('IMG_20251102_080246.jpg', 'Developer Meetup Nov 2025', 'wide', 2025, 'Krish Satasiya at a developer meetup, November 2025.'),
  g('IMG_20251102_140436.jpg', 'Tech Session Nov 2025', 'normal', 2025, 'Tech session at a community event, November 2025.'),
  g('IMG_20251102_184002.jpg', 'Evening Community Event Nov 2025', 'normal', 2025, 'Evening community event attended by Krish Satasiya, November 2025.'),

  // October 2025
  g('IMG_20251005_114437.jpg', 'Community Event Oct 2025', 'wide', 2025, 'Krish Satasiya at a community event, October 2025.'),

  // July 2025
  g('IMG_20250720_134539.jpg', 'Tech Meetup July 2025', 'wide', 2025, 'Krish Satasiya at a tech meetup, July 2025.'),
  g('IMG-20250705-WA0005.jpg', 'Community Initiative July 2025', 'normal', 2025, 'Krish Satasiya at a community initiative, July 2025.'),

  // Unknown date — WhatsApp/generic
  g('1770219377784.jpg', 'Community Moment', 'normal', 2025, 'Krish Satasiya at a community event.'),
  g('1770219378382.jpg', 'Community Moment II', 'normal', 2025, 'Krish Satasiya at a community event.'),
  g('1770219380589.jpg', 'Community Moment III', 'normal', 2025, 'Krish Satasiya at a community event.'),

  // 2024
  g('Smart INDIA Hackathon  Team.jpg', 'Smart India Hackathon — Team', 'wide', 2024, 'Krish Satasiya with team at Smart India Hackathon.'),
  g('E Cell Tech Fest.jpg', 'E-Cell Tech Fest Silver Oak', 'wide', 2024, 'Krish Satasiya at E-Cell Tech Fest, Silver Oak University.'),
  g('ECELL TECH FEST PEACH.jpg', 'E-Cell Tech Fest — Award', 'normal', 2024, 'Award moment at E-Cell Tech Fest, Silver Oak University.'),
  g('RHA India Challenge 2024_page-0001.jpg', 'RHA India Challenge 2024', 'normal', 2024, 'Krish Satasiya — RHA India Challenge 2024 certificate.'),
  g('RHA WINNING AWARD BY DEAN SOU COT.jpg', 'RHA Winning Award — Dean SOU', 'normal', 2024, 'Krish Satasiya receiving RHA India Challenge winning award from Dean at Silver Oak University.'),
  g('DSC_7304.JPG', 'Community Event — Ahmedabad', 'normal', 2024, 'Krish Satasiya at a community event in Ahmedabad.'),

  // Portrait
  g('Krish Satasiya.jpg', 'Krish Satasiya — Portrait', 'tall', 2023, 'Krish Satasiya — Full Stack MERN Developer & UI/UX Designer, Ahmedabad, India.'),
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://krishsatasiya.netlify.app/gallery',
      name: 'Gallery — Krish Satasiya | Moments & Milestones',
      description: 'Photo gallery of Krish Satasiya — Full Stack MERN Developer & UI/UX Designer from Ahmedabad, India. Showcasing moments from GDG, Laracon India, hackathons, FlutterFlow events, JavaScript Gujarat, and more.',
      url: 'https://krishsatasiya.netlify.app/gallery',
      author: { '@type': 'Person', name: 'Krish Satasiya', url: 'https://krishsatasiya.netlify.app' },
      image: GALLERY.map((item) => ({
        '@type': 'ImageObject',
        contentUrl: item.src,
        name: item.alt,
        description: item.desc,
        creator: { '@type': 'Person', name: 'Krish Satasiya' },
        copyrightHolder: { '@type': 'Person', name: 'Krish Satasiya' },
        license: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
        acquireLicensePage: 'https://krishsatasiya.netlify.app/gallery',
      })),
    },
    {
      '@type': 'Person',
      '@id': 'https://krishsatasiya.netlify.app/#person',
      name: 'Krish Satasiya',
      alternateName: 'Krish',
      description: 'Full Stack MERN Developer, UI/UX Designer, and active tech community contributor from Ahmedabad, Gujarat, India.',
      url: 'https://krishsatasiya.netlify.app',
      image: 'https://pub-0f426a76f2e34b4181c64e9ecf44e425.r2.dev/Krish%20Satasiya.jpg',
      jobTitle: 'Full Stack MERN Developer & UI/UX Designer',
      worksFor: { '@type': 'Organization', name: 'Silver Oak University' },
      address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
      sameAs: [
        'https://github.com/satasiyakrish1',
        'https://linkedin.com/in/satasiyakrish1',
        'https://x.com/satasiyakrish1',
        'https://www.instagram.com/satasiyakrish1',
        'https://www.facebook.com/satasiyakrish1',
        'https://medium.com/@satasiyakrish1',
        'https://www.credly.com/users/satasiyakrish1/',
        'https://www.fiverr.com/satasiyakrish1',
        'https://www.upwork.com/freelancers/satasiyakrish1'
      ],
    },
  ],
};

function GalleryImage({ src, fallbackSrc, alt, title, className, index }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);
  const isEager = index < 4;

  useEffect(() => {
    setImgSrc(src);
    setIsLoaded(false);
  }, [src]);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [imgSrc]);

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    } else {
      setIsLoaded(true);
    }
  };

  return (
    <div className="gl-image-container">
      {!isLoaded && <div className="gl-image-shimmer" />}
      <img
        ref={imgRef}
        src={imgSrc}
        alt={alt}
        title={title}
        className={`${className} ${isLoaded ? 'visible' : ''}`}
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        loading={isEager ? "eager" : "lazy"}
        decoding="async"
        fetchpriority={isEager ? "high" : "low"}
      />
    </div>
  );
}

export default function Gallery() {
  const itemsRef = useRef([]);
  const gridContainerRef = useRef(null);
  const [galleryItems, setGalleryItems] = useState(() => sortByTimestampDesc(GALLERY));
  const [lightbox, setLightbox] = useState(null); // index of open photo on current page
  const [currentPage, setCurrentPage] = useState(1);

  const IMAGES_PER_PAGE = 16;
  const totalPages = Math.ceil(galleryItems.length / IMAGES_PER_PAGE);
  const startIndex = (currentPage - 1) * IMAGES_PER_PAGE;
  const currentImages = galleryItems.slice(startIndex, startIndex + IMAGES_PER_PAGE);

  // Reset itemsRef when page changes
  itemsRef.current = [];

  // Auto-sync live photos uploaded to Cloudflare R2
  useEffect(() => {
    let active = true;
    const syncR2Photos = async () => {
      try {
        const res = await fetch(R2_LIST_ENDPOINT, { cache: 'no-store' });
        if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) return;
        const data = await res.json();
        if (!active || !Array.isArray(data.files) || data.files.length === 0) return;

        const r2Map = new Map(data.files.map((f) => [f.key, f]));
        const knownKeys = new Set(GALLERY.map((item) => item.key));

        const extraItems = data.files
          .filter((f) => !knownKeys.has(f.key) && !knownKeys.has(f.key.split('/').pop()))
          .map((f) => buildR2Meta(f.key, f.lastModified));

        const mergedExisting = GALLERY.map((item) => {
          const matchedKey = r2Map.has(item.key)
            ? item.key
            : data.files.find((f) => f.key.split('/').pop() === item.key)?.key;
          if (matchedKey) {
            return { ...item, src: `${R2_PUBLIC_BASE}/${encodeKey(matchedKey)}` };
          }
          return item.fallbackSrc ? { ...item, src: item.fallbackSrc } : item;
        });

        setGalleryItems(sortByTimestampDesc([...extraItems, ...mergedExisting]));
      } catch {
        // Keep static GALLERY with fallbackSrc when R2 list endpoint is not configured
      }
    };
    syncR2Photos();
    return () => { active = false; };
  }, []);

  // JSON-LD injection
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'gallery-jsonld';
    script.textContent = JSON.stringify(JSON_LD);
    document.head.appendChild(script);
    return () => document.getElementById('gallery-jsonld')?.remove();
  }, []);

  // Preload adjacent pages' images
  useEffect(() => {
    const preloadPageImages = (pageNumber) => {
      if (pageNumber < 1 || pageNumber > totalPages) return;
      const sIndex = (pageNumber - 1) * IMAGES_PER_PAGE;
      const imgs = galleryItems.slice(sIndex, sIndex + IMAGES_PER_PAGE);
      imgs.forEach((item) => {
        const img = new Image();
        img.src = item.src;
      });
    };
    preloadPageImages(currentPage + 1);
    preloadPageImages(currentPage - 1);
  }, [currentPage, totalPages, galleryItems]);

  // Scroll-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('gl-item--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    const timer = setTimeout(() => {
      itemsRef.current.forEach((el) => { if (el) observer.observe(el); });
    }, 50);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [currentPage]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((p) => (p + 1) % currentImages.length);
      if (e.key === 'ArrowLeft') setLightbox((p) => (p - 1 + currentImages.length) % currentImages.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, currentImages.length]);

  const openLightbox = (i) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);
  const prev = (e) => { e.stopPropagation(); setLightbox((p) => (p - 1 + currentImages.length) % currentImages.length); };
  const next = (e) => { e.stopPropagation(); setLightbox((p) => (p + 1) % currentImages.length); };

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    if (gridContainerRef.current) {
      gridContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="gl-root" itemScope itemType="https://schema.org/CollectionPage">
      <meta itemProp="name" content="Gallery — Krish Satasiya" />
      <meta itemProp="description" content="Photo gallery of Krish Satasiya — events, hackathons, and community moments." />

      {/* Hero */}
      <div className="gl-hero">
        <div className="gl-hero__inner">
          <div className="gl-hero__badge">
            <span className="gl-hero__badge-dot" />
            Gallery
          </div>
          <h1 className="gl-hero__title">Moments &amp; Milestones</h1>
          <p className="gl-hero__sub">Snapshots from events, hackathons, community meetups &amp; behind the scenes.</p>
          <div className="gl-hero__meta">
            <span className="gl-hero__count">{galleryItems.length} Photos</span>
            <span className="gl-hero__sep">·</span>
            <span className="gl-hero__since">2023 – Present</span>
            <span className="gl-hero__sep">·</span>
            <span className="gl-hero__hint">Double-click to view full</span>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="gl-grid-wrap" ref={gridContainerRef}>
        <div className="gl-grid" key={currentPage}>
          {currentImages.map((item, i) => (
            <figure
              key={item.src}
              ref={(el) => (itemsRef.current[i] = el)}
              className="gl-item"
              style={{ '--delay': `${Math.min(i, 8) * 80}ms` }}
              onDoubleClick={() => openLightbox(i)}
              itemScope
              itemType="https://schema.org/ImageObject"
            >
              <meta itemProp="name" content={item.alt} />
              <meta itemProp="description" content={item.desc} />
              <meta itemProp="contentUrl" content={item.src} />
              <GalleryImage
                src={item.src}
                fallbackSrc={item.fallbackSrc}
                alt={item.alt}
                title={`${item.alt} — Double-click to view full`}
                className="gl-item__img"
                index={i}
              />
              <figcaption className="gl-item__overlay">
                <span className="gl-item__label">{item.label}</span>
                <span className="gl-item__year">{item.year}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="gl-pagination">
            <button
              className="gl-page-btn"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              ← Prev
            </button>
            <div className="gl-page-numbers">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  className={`gl-page-number ${currentPage === pageNum ? 'active' : ''}`}
                  onClick={() => handlePageChange(pageNum)}
                >
                  {pageNum}
                </button>
              ))}
            </div>
            <button
              className="gl-page-btn"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="gl-lb" onClick={closeLightbox}>
          {/* Close */}
          <button className="gl-lb__close" onClick={closeLightbox} aria-label="Close">✕</button>

          {/* Prev */}
          <button className="gl-lb__nav gl-lb__prev" onClick={prev} aria-label="Previous">&#8592;</button>

          {/* Image */}
          <div className="gl-lb__frame" onClick={(e) => e.stopPropagation()}>
            <AsciifyImage
              src={currentImages[lightbox].src}
              fallbackSrc={currentImages[lightbox].fallbackSrc}
              alt={currentImages[lightbox].alt}
              className="gl-lb__img"
            />
            <div className="gl-lb__caption">
              <span className="gl-lb__cap-label">{currentImages[lightbox].label}</span>
              <span className="gl-lb__cap-year">{currentImages[lightbox].year}</span>
              <span className="gl-lb__cap-count">{lightbox + 1} / {currentImages.length}</span>
            </div>
          </div>

          {/* Next */}
          <button className="gl-lb__nav gl-lb__next" onClick={next} aria-label="Next">&#8594;</button>
        </div>
      )}
    </div>
  );
}
