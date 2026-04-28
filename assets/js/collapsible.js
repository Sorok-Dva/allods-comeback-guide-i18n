$(document).ready(function () {
  $('.collapsible').each(function () {
    const $collapsible = $(this);
    const $border = $collapsible.find('.collapsible-border');
    const $button = $collapsible.find('.collapsible-button');
    const $header = $collapsible.find('.collapsible-title');
    const $content = $collapsible.find('.collapsible-content');

    if ($collapsible.hasClass('open')) {
      const fullHeight = $content[0].scrollHeight;
      $content.css('max-height', fullHeight + 'px');
      $button.text('Скрыть');
    }

    $border.on('click', function (e) {
      const isTargetingToggle = $(e.target).is($button) || $(e.target).is($header);
      const isOpen = $collapsible.hasClass('open');

      if (isOpen && !isTargetingToggle) return;

      if (isOpen) {
        $collapsible.removeClass('open');
        $content.css('max-height', '');
        $button.text('Раскрыть');
        animateScrollbarUpdate();
      } else {
        const fullHeight = $content[0].scrollHeight;
        $collapsible.addClass('open');
        $content.css('max-height', fullHeight + 'px');
        $button.text('Скрыть');
        animateScrollbarUpdate();
      }
    });
  });

  function animateScrollbarUpdate(duration = 500, interval = 50) {
    const steps = Math.ceil(duration / interval);
    let current = 0;

    const updater = setInterval(() => {
      if (typeof window.resizeUpdateScrollbar === 'function') {
        window.resizeUpdateScrollbar();
      }

      current++;
      if (current >= steps) {
        clearInterval(updater);
      }
    }, interval);
  }

  $('.collapsible-content').on('transitionend', function (e) {
    if (e.originalEvent.propertyName === 'max-height') {
      if (typeof window.resizeUpdateScrollbar === 'function') {
        window.resizeUpdateScrollbar();
      }
    }
  });

  function resizeUpdateCollapsibles() {
    $('.collapsible').each(function () {
      const $collapsible = $(this);
      const $content = $collapsible.find('.collapsible-content');

      if ($collapsible.hasClass('open')) {
        const fullHeight = $content[0].scrollHeight;
        $content.css('max-height', fullHeight + 'px');
      }
    });
  }

  window.addEventListener('resize', resizeUpdateCollapsibles);
});
