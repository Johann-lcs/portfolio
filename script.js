(() => {
    'use strict';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover)').matches;

    /* ---------- Ombre du header au scroll ---------- */
    const header = document.querySelector('.site-header');
    const onScroll = () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- Menu burger (mobile) ---------- */
    const burger = document.querySelector('.burger');
    const nav = document.getElementById('site-nav');

    const setMenu = (open) => {
        if (!burger || !nav) return;
        nav.classList.toggle('open', open);
        burger.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
    };

    if (burger && nav) {
        burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
        nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
        document.addEventListener('click', (e) => { if (header && !header.contains(e.target)) setMenu(false); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
        window.matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));
    }

    /* ---------- Changement de langue : on garde la section courante (#ancre) ---------- */
    document.querySelectorAll('.lang-switch a').forEach((link) => {
        link.addEventListener('click', () => {
            link.href = link.getAttribute('href').split('#')[0] + window.location.hash;
        });
    });

    /* ---------- Cartes de compétences : un tap les retourne sur écran tactile ---------- */
    document.querySelectorAll('.card').forEach((card) => {
        card.addEventListener('click', () => {
            if (!canHover) card.classList.toggle('flipped');
        });
    });

    /* ---------- Bandeau des technologies : on duplique la piste pour une boucle continue ---------- */
    const marquee = document.querySelector('.marquee');
    const track = document.querySelector('.marquee-track');
    if (marquee && track && !reducedMotion) {
        Array.from(track.children).forEach((slide) => {
            const copy = slide.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            track.appendChild(copy);
        });
        marquee.classList.add('is-ready');
    }

    /* ---------- Animations d'apparition (AOS) ---------- */
    if (window.AOS && !reducedMotion) {
        window.AOS.init({ duration: 700, once: true });
    } else {
        // AOS absent (réseau bloqué) ou animations réduites : on affiche tout directement
        document.querySelectorAll('[data-aos]').forEach((el) => el.removeAttribute('data-aos'));
    }
})();
