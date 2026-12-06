(function () {
  var each = function (selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  };

  // The badge hangs from its lanyard, so it behaves like a hanging thing: one
  // damped pendulum. It gets a push on load, when the card is turned, when the
  // page scrolls while it is in view, and it can be pulled by the lanyard.
  var card = document.querySelector('.card');
  var rig = document.querySelector('.rig');
  var front = card && card.querySelector('.front');
  var back = card && card.querySelector('.back');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  var swing = (function () {
    var STIFFNESS = 28;   // about 0.85 swings a second
    var DAMPING = 2.3;    // settles in roughly three seconds
    var angle = 0;        // degrees
    var speed = 0;        // degrees per second
    var held = false;
    var frame = null;
    var then = 0;

    var narrow = function () { return window.innerWidth <= 800; };

    var draw = function () {
      rig.style.rotate = angle.toFixed(3) + 'deg';
    };

    var tick = function (now) {
      var dt = Math.min((now - then) / 1000, 0.032);
      then = now;
      if (!held) {
        speed += (-STIFFNESS * angle - DAMPING * speed) * dt;
        angle += speed * dt;
      }
      if (held || Math.abs(angle) > 0.01 || Math.abs(speed) > 0.05) {
        draw();
        frame = window.requestAnimationFrame(tick);
      } else {
        angle = 0;
        speed = 0;
        rig.style.rotate = '';
        rig.style.willChange = '';
        frame = null;
      }
    };

    var run = function () {
      if (frame === null) {
        then = window.performance.now();
        rig.style.willChange = 'rotate';
        frame = window.requestAnimationFrame(tick);
      }
    };

    return {
      // A push, in degrees per second. Capped so the card stays on screen.
      push: function (amount) {
        if (!rig || calm.matches || held) return;
        var limit = narrow() ? 5 : 13;
        speed = Math.max(-limit, Math.min(limit, speed + amount));
        run();
      },
      hold: function () {
        if (!rig || calm.matches) return false;
        held = true;
        speed = 0;
        run();
        return true;
      },
      pull: function (to) {
        var limit = narrow() ? 2.5 : 7;
        angle = Math.max(-limit, Math.min(limit, to));
      },
      release: function (withSpeed) {
        held = false;
        speed = Math.max(-40, Math.min(40, withSpeed || 0));
        run();
      },
      angle: function () { return angle; }
    };
  })();

  if (rig) {
    // On load: as if it had just been hung up.
    swing.push(window.innerWidth <= 800 ? 5 : 12);

    // Scrolling jostles it a little while it is in view.
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      var moved = y - lastY;
      lastY = y;
      if (rig.getBoundingClientRect().bottom > 0) {
        swing.push(moved * 0.03);
      }
    }, { passive: true });

    // The lanyard can be pulled sideways and let go.
    var grip = null;
    var onPull = function (event) {
      if (!grip) return;
      var now = window.performance.now();
      // A positive angle turns the rig clockwise about a point above it, which
      // carries the card to the left, so pulling right needs a negative angle.
      var to = grip.from - ((event.clientX - grip.x) / grip.length) * 57.3;
      var before = swing.angle();
      swing.pull(to);
      var dt = Math.max((now - grip.time) / 1000, 0.008);
      grip.speed = (swing.angle() - before) / dt;
      grip.time = now;
    };
    var onLetGo = function () {
      if (!grip) return;
      rig.classList.remove('is-held');
      window.removeEventListener('pointermove', onPull);
      window.removeEventListener('pointerup', onLetGo);
      window.removeEventListener('pointercancel', onLetGo);
      swing.release(grip.speed);
      grip = null;
    };
    each('.strap, .clip', function (part) {
      part.addEventListener('pointerdown', function (event) {
        if (event.button !== 0 || !swing.hold()) return;
        event.preventDefault();
        // The lanyard hangs from a point far above the page.
        var pivot = rig.getBoundingClientRect().top - window.innerHeight * 0.9;
        grip = {
          x: event.clientX,
          from: swing.angle(),
          length: Math.max(event.clientY - pivot, 200),
          time: window.performance.now(),
          speed: 0
        };
        rig.classList.add('is-held');
        window.addEventListener('pointermove', onPull);
        window.addEventListener('pointerup', onLetGo);
        window.addEventListener('pointercancel', onLetGo);
      });
    });
  }

  // Turn the badge over to the contact card and back.
  if (card && rig && front && back) {
    var opener = front.querySelector('.turn');

    var turn = function (flipped) {
      card.classList.toggle('is-flipped', flipped);
      front.inert = flipped;
      back.inert = !flipped;
      opener.setAttribute('aria-expanded', flipped ? 'true' : 'false');
      swing.push(flipped ? 6 : -6);

      // Focus goes to the card itself, so a screen reader announces what it
      // is and reads on into the QR code and the download link.
      (flipped ? back : opener).focus({ preventScroll: true });
    };

    card.addEventListener('click', function (event) {
      if (event.target.closest('.turn')) {
        turn(!card.classList.contains('is-flipped'));
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && card.classList.contains('is-flipped')) {
        turn(false);
      }
    });
  }

  // "Show less" at the end of an open section closes it and returns to its heading.
  each('.more__close', function (button) {
    button.addEventListener('click', function () {
      var details = button.closest('details');
      var summary = details.querySelector('summary');
      details.open = false;
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'center' });
    });
  });

  // The language links keep the reader in the same section.
  each('a[data-lang]', function (link) {
    link.addEventListener('click', function () {
      if (location.hash && location.hash !== '#top') {
        link.href = link.getAttribute('href').split('#')[0] + location.hash;
      }
    });
  });

  // The printed CV carries everything, so closed sections open for printing.
  var opened = [];
  var printing = false;
  window.addEventListener('beforeprint', function () {
    printing = true;
    opened = Array.prototype.slice.call(document.querySelectorAll('details:not([open])'));
    opened.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    opened.forEach(function (d) { d.open = false; });
    opened = [];
  });

  // Some in-app browsers ignore print requests. If nothing happens, say so.
  var hint = document.querySelector('.print-hint');
  each('[data-print]', function (button) {
    button.addEventListener('click', function () {
      printing = false;
      window.print();
      window.setTimeout(function () {
        if (!printing && hint) {
          hint.hidden = false;
          hint.scrollIntoView({ block: 'center' });
        }
      }, 800);
    });
  });
})();
