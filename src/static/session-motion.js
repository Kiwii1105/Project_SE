(() => {
  'use strict';

  function loginFrame(x, y, width, height, radius, angle = 0){
    return {
      width: `${width}px`,
      height: `${height}px`,
      borderRadius: radius,
      transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) perspective(700px) rotate3d(.35, .75, .5, ${angle}deg)`
    };
  }

  function loginSurface(element){
    const { x, y, width, height } = element.getBoundingClientRect();
    const limit = element.id === 'auth' ? 146 : 112;
    return {
      x: x + width / 2, y: y + height / 2, width, height,
      diameter: Math.min(limit, width * .8, height * .8),
      radius: getComputedStyle(element).borderTopLeftRadius,
    };
  }

  window.animateSessionChange = async function(signingIn, updateSession){
    const $ = selector => document.querySelector(selector);
    const auth = $('#auth');
    const app = $('#app');
    const tabs = $('#tabs');
    const heading = $('.workspace-heading');
    const content = $('#content');
    const userbox = $('#userbox');
    const flight = $('.session-flight');
    const mark = flight.querySelector('img');
    const root = document.documentElement;
    const animations = [];
    const easing = 'cubic-bezier(.22, .78, .22, 1)';
    const origin = signingIn ? auth : tabs;
    const destination = signingIn ? tabs : auth;
    const source = loginSurface(origin);
    const start = loginFrame(source.x, source.y, source.width, source.height, source.radius);
    const circle = loginFrame(source.x, source.y, source.diameter, source.diameter, '50%');
    const turn = signingIn ? 360 : -360;
    const fadeOut = [{ opacity: 1 }, { opacity: 0 }];
    const fadeIn = [{ opacity: 0 }, { opacity: 1 }];

    function play(element, frames, duration, options = {}){
      const animation = element.animate(frames, { duration, easing, fill: 'both', ...options });
      animations.push(animation);
      return animation.finished;
    }

    const header = $('header');
    app.inert = true;
    auth.inert = true;
    header.inert = true;
    try {
      const outgoing = signingIn ? Array.from(auth.children) : [...tabs.children, heading, content, userbox];
      await Promise.all(outgoing.map(element => play(element, fadeOut, 165)));

      root.dataset.loginMotion = 'collapse';
      flight.hidden = false;
      const collapse = Promise.all([
        play(flight, [start, circle], 385),
        play(mark, fadeIn, 210, { delay: 115 })
      ]);
      const ready = updateSession();
      window.scrollTo({ top: 0, behavior: 'instant' });
      await Promise.all([collapse, ready]);
      if (destination.hidden) return;

      root.dataset.loginMotion = 'roll';
      const landing = loginSurface(destination);
      const middleDiameter = (landing.diameter + source.diameter) / 2;
      const atDestination = loginFrame(landing.x, landing.y, landing.diameter, landing.diameter, '50%', turn);
      await play(flight, [
        { ...circle, easing: 'cubic-bezier(.32, .025, .70, .68)' },
        {
          ...loginFrame((source.x + landing.x) / 2, (source.y + landing.y) / 2 - 32,
            middleDiameter, middleDiameter, '50%', turn / 2),
          offset: .48,
          easing: 'cubic-bezier(.29, .35, .36, 1)',
        },
        atDestination
      ], 720, { easing: 'linear' });

      const end = loginSurface(destination);
      const endFrame = loginFrame(end.x, end.y, end.width, end.height, end.radius, turn);
      const overshoot = loginFrame(end.x, end.y, end.width * 1.012, end.height * 1.018, end.radius, turn);
      const expansion = play(flight, [
        { ...atDestination, easing: 'cubic-bezier(.24, .06, .29, 1)' },
        { ...overshoot, offset: .76, easing: 'cubic-bezier(.32, 0, .45, 1)' },
        endFrame,
      ], 490, { easing: 'linear' });

      const revealEase = 'cubic-bezier(.28, .12, .28, 1)';
      const fromBelow = [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }];
      const incomingGroups = signingIn ? [
        { elements: tabs.children, delay: 345 },
        { elements: [heading, ...content.children], delay: 372 },
      ] : [
        { elements: [$('.auth-story'), $('#authTitle'), $('.auth-intro')], delay: 320 },
        { elements: [...$('#loginForm').children, $('.auth-switch')], delay: 385 },
      ];
      const reveal = [
        play(mark, fadeOut, 200, { delay: 80, easing: revealEase }),
        play(flight, fadeOut, 290, { delay: 295, easing: revealEase }),
        play(destination, fadeIn, 315, { delay: 245, easing: revealEase }),
        ...incomingGroups.flatMap(({ elements, delay }) => Array.from(elements, (element, index) =>
          play(element, fromBelow, 355, { delay: delay + Math.min(index, 5) * 36, easing: revealEase })
        )),
      ];
      if (signingIn) {
        reveal.push(play(userbox, fadeIn, 360, { delay: 340, easing: revealEase }));
      }
      root.dataset.loginMotion = 'expand';
      await expansion;
      root.dataset.loginMotion = 'reveal';
      await Promise.all(reveal);
    } finally {
      flight.hidden = true;
      for (const animation of animations) animation.cancel();
      delete root.dataset.loginMotion;
      app.inert = false;
      auth.inert = false;
      header.inert = false;
    }
  };
})();
