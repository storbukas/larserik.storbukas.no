(function () {
  var each = function (selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  };

  // The badge hangs from its lanyard, so it behaves like a hanging thing: one
  // damped pendulum. It gets a push on load, when the card is turned, when the
  // page scrolls while it is in view, and it can be pulled by the lanyard. On a
  // phone it also follows the phone: it leans when tilted and swings when shaken.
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
    var rest = 0;         // where it hangs still; off zero when the phone is tilted
    var held = false;
    var frame = null;
    var then = 0;

    var SWING = Math.sqrt(STIFFNESS);   // its own rhythm, in radians a second
    var reach = null;     // degrees it may travel on its own before it meets an edge

    var narrow = function () { return window.innerWidth <= 800; };

    // How far the card can swing before it leaves the screen or meets the text
    // beside it. Read from the layout, so a moving card does not change it.
    var room = function () {
      if (reach === null) {
        var parent = rig.offsetParent;
        var left = rig.offsetLeft +
          (parent ? parent.getBoundingClientRect().left + parent.clientLeft : 0);
        var right = left + rig.offsetWidth;
        var edge = document.documentElement.clientWidth;
        var beside = rig.nextElementSibling;
        if (beside && beside.getBoundingClientRect().left >= right) {
          edge = beside.getBoundingClientRect().left;
        }
        var gap = Math.max(0, Math.min(left, edge - right));
        var lever = window.innerHeight * 0.9 + rig.offsetHeight;
        reach = Math.min(2.45, Math.asin(Math.min(1, gap / lever)) * 57.3 * 0.92);
      }
      return reach;
    };
    window.addEventListener('resize', function () { reach = null; });

    var draw = function () {
      rig.style.rotate = angle.toFixed(3) + 'deg';
    };

    var tick = function (now) {
      var dt = Math.min((now - then) / 1000, 0.032);
      then = now;
      if (!held) {
        speed += (-STIFFNESS * (angle - rest) - DAMPING * speed) * dt;
        angle += speed * dt;
      }
      if (held || Math.abs(angle - rest) > 0.01 || Math.abs(speed) > 0.05) {
        draw();
        frame = window.requestAnimationFrame(tick);
      } else {
        angle = rest;
        speed = 0;
        if (rest) { draw(); } else { rig.style.rotate = ''; }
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
      // A push, in degrees per second. It is held back so the whole swing that
      // follows stays within the room there is. A badge already swinging wider,
      // after a pull, is not fed further.
      push: function (amount) {
        if (!rig || calm.matches || held) return;
        var span = room() - Math.abs(rest);
        var off = angle - rest;
        var most = span > Math.abs(off) ? SWING * Math.sqrt(span * span - off * off) : 0;
        most = Math.max(most, Math.abs(speed));
        speed = Math.max(-most, Math.min(most, speed + amount));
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
      // Hang off to one side instead of straight down: from -1 to 1, where 1 is
      // half the room there is. The other half is left for swinging.
      lean: function (share) {
        if (!rig || calm.matches) return;
        var limit = room() / 2;
        var next = Math.max(-1, Math.min(1, share));
        // Small changes are a hand trembling, not a phone being tilted.
        if (Math.abs(next) < 0.12) next = 0;
        next *= limit;
        if (next === rest || (next !== 0 && Math.abs(next - rest) < limit * 0.12)) return;
        rest = next;
        run();
      },
      angle: function () { return angle; },
      speed: function () { return speed; }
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

    // A phone reports how it is held and moved. Tilted, the badge leans a
    // little toward the real down; shaken or carried, it is set swinging.
    var inView = true;
    if ('IntersectionObserver' in window) {
      new window.IntersectionObserver(function (entries) {
        inView = entries[entries.length - 1].isIntersecting;
        if (!inView) swing.lean(0);
      }).observe(rig);
    }

    var level = { x: 0, y: 0, up: 1, stir: 0, time: 0 };
    var onMotion = function (event) {
      var g = event.accelerationIncludingGravity;
      if (!inView || !g || typeof g.x !== 'number' || typeof g.y !== 'number') return;

      // Sideways and upward on the page as shown, whichever way the phone is turned.
      var turned = window.screen && window.screen.orientation &&
        typeof window.screen.orientation.angle === 'number'
        ? window.screen.orientation.angle
        : (window.orientation || 0);
      var x = g.x;
      var y = g.y;
      if (turned === 90) { x = -g.y; y = g.x; }
      else if (turned === 180) { x = -g.x; y = -g.y; }
      else if (turned === 270 || turned === -90) { x = g.y; y = -g.x; }

      var now = window.performance.now();
      var dt = Math.min((now - level.time) / 1000, 0.05);
      var first = level.time === 0;
      level.time = now;
      if (first) {
        level.x = x;
        level.y = y;
        return;
      }

      // The slow part of the reading is gravity, the quick part is the hand.
      var blend = 1 - Math.exp(-dt / 0.3);
      level.x += (x - level.x) * blend;
      level.y += (y - level.y) * blend;

      // Browsers disagree on the sign of these readings. The page is shown the
      // right way up, so whichever way gravity runs along it is down.
      if (Math.abs(level.y) > 3) level.up = level.y > 0 ? 1 : -1;

      // Leaning as far as it goes takes a tilt of about nine degrees. While the
      // phone is being shaken there is no telling which way it is tilted.
      var jolt = level.up * (x - level.x);
      level.stir += (Math.abs(jolt) - level.stir) * blend;
      var tilt = Math.asin(Math.max(-1, Math.min(1, level.up * level.x / 9.81))) * 57.3;
      if (level.stir < 1) swing.lean(tilt / 9);

      if (Math.abs(jolt) > 0.3) {
        var kick = jolt * 30 * dt;
        // A hard shake goes back and forth too fast to add up, so it feeds
        // whichever way the badge is already going.
        if (Math.abs(jolt) > 4 && swing.speed() * kick < 0) kick = -kick;
        swing.push(kick);
      }
    };

    // iPhone and iPad only report motion after the reader has agreed to it in a
    // system dialog. The page never asks, so there the badge stays as it is.
    if (window.DeviceMotionEvent) {
      window.addEventListener('devicemotion', onMotion);
    }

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

  // The language links keep the reader in the same section, and the choice is
  // remembered so the front page does not send them back.
  each('a[data-lang]', function (link) {
    link.addEventListener('click', function () {
      try {
        window.localStorage.setItem('lang', link.getAttribute('hreflang'));
      } catch (e) {}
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
