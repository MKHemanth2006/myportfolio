// jQuery features: smooth scroll, scroll progress bar, back-to-top button, contact form checks
$(function () {
  // Smooth scrolling for links that point to a section on the same page
  $('a[href^="#"], a[href^="index.html#"]').on('click', function (e) {
    var id = this.hash, $t = id ? $(id) : $();
    if ($t.length) { e.preventDefault(); $('html, body').animate({ scrollTop: $t.offset().top }, 500); }
  });

  // Scroll progress bar and back-to-top button
  $('body').append('<div id="progress"></div><button id="toTop" type="button" aria-label="Back to top">&uarr;</button>');
  $(window).on('scroll', function () {
    var h = $(document).height() - $(window).height(), y = $(window).scrollTop();
    $('#progress').css('width', (h > 0 ? y / h * 100 : 0) + '%');
    $('#toTop').toggleClass('on', y > 300);
  });
  $('#toTop').on('click', function () { $('html, body').animate({ scrollTop: 0 }, 500); });

  // Contact form: check the fields in the browser before anything is sent
  $('#cf').on('submit', function (e) {
    var name = $.trim($('[name=name]', this).val()), email = $.trim($('[name=email]', this).val()),
        msg = $.trim($('[name=message]', this).val()), err = '';
    if (!name) err = 'Please enter your name.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err = 'Enter a valid email.';
    else if (msg.length < 10) err = 'Message must be at least 10 characters.';
    if (err) {
      e.preventDefault(); e.stopImmediatePropagation();
      $('#cs').addClass('err').text(err);
      $(this).addClass('shake'); setTimeout(function () { $('#cf').removeClass('shake'); }, 500);
    }
  });
});
