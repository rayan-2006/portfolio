/**
 * Shared layout loader.
 *
 * Shared components are optional.
 * They are loaded only when their placeholders exist.
 *
 * Preloader is intentionally NOT loaded here.
 */
(function () {
  'use strict';

  var COMPONENTS = [
    {
      id: 'hero',
      src: 'components/hero.html'
    },
    {
      id: 'about',
      src: 'components/about.html'
    },
    {
      id: 'projects',
      src: 'components/projects.html'
    },
    {
      id: 'project-card',
      src: 'components/project-card.html'
    },
    {
      id: 'skills',
      src: 'components/skills.html'
    },
    {
      id: 'experience',
      src: 'components/experience.html'
    },
    {
      id: 'testimonials',
      src: 'components/testimonials.html'
    },
    {
      id: 'testimonial-card',
      src: 'components/testimonial-card.html'
    },
    {
      id: 'contact-form',
      src: 'components/contact-form.html'
    },
    {
      id: 'resume',
      src: 'components/resume.html'
    },
    {
      id: 'services',
      src: 'components/services.html'
    },
    {
      id: 'cta',
      src: 'components/cta.html'
    }
  ];

  function loadComponent(id, src) {
    var target = document.getElementById(id);

    if (!target) {
      return Promise.resolve();
    }

    return fetch(src)
      .then(function (res) {
        if (!res.ok) {
          throw new Error(
            'Failed to fetch ' +
            src +
            ' (HTTP ' +
            res.status +
            ')'
          );
        }

        return res.text();
      })
      .then(function (html) {
        target.innerHTML = html;
      })
      .catch(function (err) {
        console.error(
          '[layout.js] Could not load ' + src + ':',
          err
        );
      });
  }

  function initFooterYear() {
    var yearEl = document.getElementById('footer-year');

    if (yearEl) {
      yearEl.textContent =
        String(new Date().getFullYear());
    }
  }

  function init() {
    Promise.all(
      COMPONENTS.map(function (component) {
        return loadComponent(
          component.id,
          component.src
        );
      })
    ).then(initFooterYear);
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      init
    );
  } else {
    init();
  }
})();
