import { useEffect, useState, useCallback } from 'react';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('sr-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [spinning, setSpinning] = useState(false);

  const applyThemeToDom = useCallback((nextTheme, animate) => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && !reduced) {
      root.classList.add('theme-anim');
      window.setTimeout(() => root.classList.remove('theme-anim'), 500);
    }
    root.setAttribute('data-theme', nextTheme);
    const meta = document.getElementById('theme-color');
    if (meta) {
      meta.setAttribute('content', nextTheme === 'dark' ? '#161310' : '#f6f5f1');
    }
  }, []);

  useEffect(() => {
    applyThemeToDom(theme, false);
  }, [theme, applyThemeToDom]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem('sr-theme');
      } catch {
        saved = null;
      }
      if (!saved) {
        const next = event.matches ? 'dark' : 'light';
        setTheme(next);
        applyThemeToDom(next, true);
      }
    };
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, [applyThemeToDom]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('sr-theme', next);
    } catch {
      // ignore
    }
    setSpinning(true);
    window.setTimeout(() => setSpinning(false), 520);
    setTheme(next);
    applyThemeToDom(next, true);
  }, [theme, applyThemeToDom]);

  return { theme, spinning, toggleTheme };
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(ratio);
      setShowBackTop(window.scrollY > 700);
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { progress, showBackTop };
}

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -55% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sectionIds]);

  return activeId;
}

export function useRevealObserver(triggerKey) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const staggerGroups = [
      '.case',
      '.also-row',
      '.node-row',
      '.hire article',
      '.niches-grid article',
      '.toolbox > div',
      '.record article',
      '.steps li',
      '#faq details',
      '.stats > div',
    ];

    staggerGroups.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.classList.add('rise');
        el.style.setProperty('--d', `${(i % 6) * 90}ms`);
      });
    });

    const revealEls = document.querySelectorAll('.reveal, .rise, .steps');
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px 80px 0px' }
    );

    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, [triggerKey]);
}
