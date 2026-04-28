$(document).ready(function () {
  $('.layout-button').hover(function () {
    $(this).addClass('no_anim');
  });
  setTimeout(() => {
    $('.layout-button').addClass('no_anim');
  }, 1000);

  function updateScrollbar($scrollContent, $scrollbar, $scrollbarThumb) {
    const contentScrollHeight = $scrollContent[0].scrollHeight;
    const contentPadding = $($scrollContent[0]).innerHeight() - $($scrollContent[0]).height();
    const contentHeight = contentScrollHeight - contentPadding;
    const containerHeight = $scrollContent.height();
    const scrollbarHeight = $scrollbar.height();
    let scrollSpeed = 0.2;
    if ($scrollContent.data('scrollspeed')) {
      scrollSpeed = $scrollContent.data('scrollspeed');
    }

    const thumbHeight = Math.max((containerHeight / contentHeight) * scrollbarHeight, 30);

    $scrollbarThumb.height(thumbHeight);

    $scrollContent.off('wheel scroll');
    $scrollbarThumb.off('mousedown');
    $scrollbar.off('click');
    $(document).off('mousemove');
    $(document).off('mouseup');

    function wheelHandler(event) {
      const deltaY = event.originalEvent.deltaY;
      const scrollTop = $scrollContent.scrollTop();
      const newScrollTop = scrollTop + deltaY * scrollSpeed;
      $scrollContent.scrollTop(newScrollTop);
      event.preventDefault();
    }
    if ($scrollContent[0].scrollHeight > $scrollContent[0].clientHeight + 5) {
      $scrollbar.show();
      $scrollContent.on('wheel', wheelHandler);
      $scrollContent.on('scroll', function () {
        const scrollTop = $scrollContent.scrollTop();
        const thumbTop = (scrollTop / contentHeight) * scrollbarHeight;
        $scrollbarThumb.css('top', thumbTop + 'px');
      });

      $scrollbar.on('click', function (e) {
        if (e.target !== $scrollbarThumb[0]) {
          const clickY = e.offsetY;
          const thumbHeight = $scrollbarThumb.height();
          const newScrollTop = (clickY - thumbHeight / 2) * (contentHeight / scrollbarHeight);

          $scrollContent.scrollTop(newScrollTop);
          $scrollbarThumb.css('top', clickY - thumbHeight / 2 + 'px');
        }
      });

      var $isDragging = false;
      let startY, startThumbTop;
      $scrollbarThumb.on('mousedown', function (e) {
        $isDragging = true;
        startY = e.pageY;
        startThumbTop = parseFloat($scrollbarThumb.css('top')) || 0;

        $(document)
          .on('mousemove.thumbDrag', function (e) {
            if ($isDragging) {
              const deltaY = e.pageY - startY;
              let newThumbTop = startThumbTop + deltaY;
              newThumbTop = Math.max(0, Math.min(newThumbTop, scrollbarHeight - thumbHeight));
              const newScrollTop = (newThumbTop / scrollbarHeight) * contentHeight;
              $scrollbarThumb.css('top', newThumbTop + 'px');
              $scrollContent.scrollTop(newScrollTop);
            }
          })
          .on('mouseup.thumbDrag', function () {
            isDragging = false;
            $(document).off('.thumbDrag');
          });
        e.preventDefault();
      });
    } else {
      $scrollbar.hide();
    }

    const $wheelEvent = new WheelEvent('wheel', { deltaX: 0, deltaY: 0, deltaMode: 0 });
    $scrollContent.get(0).dispatchEvent($wheelEvent);
  }

  function handleMediaQueryChange() {
    $('.layout-content .scrollbar, .layout-secondary .scrollbar').hide();
    $('.general-section > .scrollbar').show();
  }

  handleMediaQueryChange();

  function resizeUpdateScrollbar() {
    handleMediaQueryChange();
    updateScrollbar(
      $('.general-section'),
      $('.general-section > .scrollbar'),
      $('.general-section > .scrollbar > .scrollbar-thumb'),
      'general'
    );
  }

  window.resizeUpdateScrollbar = resizeUpdateScrollbar;

  window.addEventListener('resize', resizeUpdateScrollbar);
  $(window).on('load', resizeUpdateScrollbar);

  resizeUpdateScrollbar();
});
