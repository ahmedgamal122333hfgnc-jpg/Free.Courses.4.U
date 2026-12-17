/* FREE COURSES 4 U — show / hide password.
   Puts an eye button inside every password field so what was typed can be
   checked before it is sent. The button only switches the input between
   password and text: the value, the validation and the submit stay the same.
   Fields the site creates later (sign up, set a new password) get the button
   too, because the page is watched for new password inputs. */
(function () {
  "use strict";

  var EYE_SHOW = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.6 12S6.1 5.9 12 5.9 21.4 12 21.4 12 17.9 18.1 12 18.1 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="3.1"/></svg>';
  var EYE_HIDE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3.2 3.2l17.6 17.6"/><path d="M10.7 6.2A9.7 9.7 0 0 1 12 6.1c5.9 0 9.4 5.9 9.4 5.9a17.7 17.7 0 0 1-2.8 3.6"/><path d="M6.5 7.8A17.5 17.5 0 0 0 2.6 12s3.5 5.9 9.4 5.9a9.5 9.5 0 0 0 3.4-.6"/><path d="M9.9 10a3.1 3.1 0 0 0 4.3 4.3"/></svg>';

  var STYLE = [
    '.fcu-pw{position:relative;display:block;direction:ltr}',
    '.fcu-pw input{padding-right:46px}',
    '.fcu-pw-btn{position:absolute;top:50%;right:6px;transform:translateY(-50%);width:34px;height:34px;display:flex;align-items:center;justify-content:center;padding:0;margin:0;border:0;border-radius:9px;background:transparent;color:#a99ea1;cursor:pointer;transition:color .18s ease,background .18s ease}',
    '.fcu-pw-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
    '.fcu-pw-btn:hover,.fcu-pw-btn:focus-visible{color:#e33b50;background:rgba(227,59,80,.1);outline:none}',
    '.fcu-pw-btn[aria-pressed="true"]{color:#e33b50}',
    'body.light .fcu-pw-btn{color:#8b7d7f}',
    'body.light .fcu-pw-btn:hover,body.light .fcu-pw-btn:focus-visible{color:#9B2030;background:rgba(139,13,26,.08)}',
    'body.light .fcu-pw-btn[aria-pressed="true"]{color:#9B2030}'
  ].join('\n');

  function arabic() {
    var dir = (document.body && document.body.getAttribute('dir')) ||
              document.documentElement.getAttribute('dir') || '';
    if (dir.toLowerCase() === 'rtl') return true;
    return (document.documentElement.getAttribute('lang') || '').toLowerCase().indexOf('ar') === 0;
  }

  function label(showing) {
    if (arabic()) return showing ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور';
    return showing ? 'Hide password' : 'Show password';
  }

  function addStyle() {
    if (document.getElementById('fcuPwStyle')) return;
    var style = document.createElement('style');
    style.id = 'fcuPwStyle';
    style.textContent = STYLE;
    document.head.appendChild(style);
  }

  function paint(button, showing) {
    button.innerHTML = showing ? EYE_HIDE : EYE_SHOW;
    button.setAttribute('aria-pressed', showing ? 'true' : 'false');
    button.setAttribute('aria-label', label(showing));
    button.title = label(showing);
  }

  function decorate(input) {
    if (!input || input.dataset.fcuPw === '1') return;
    if ((input.getAttribute('type') || '').toLowerCase() !== 'password') return;
    if (!input.parentNode) return;

    var wrap = document.createElement('span');
    wrap.className = 'fcu-pw';
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'fcu-pw-btn';
    button.tabIndex = 0;
    paint(button, false);
    /* Keep the caret in the field while the eye is pressed. */
    button.addEventListener('mousedown', function (event) { event.preventDefault(); });
    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      var showing = (input.getAttribute('type') || '').toLowerCase() === 'password';
      input.setAttribute('type', showing ? 'text' : 'password');
      paint(button, showing);
    });

    wrap.appendChild(button);
    input.dataset.fcuPw = '1';
  }

  function scan(root) {
    var list = (root || document).querySelectorAll('input[type="password"]');
    for (var i = 0; i < list.length; i++) decorate(list[i]);
  }

  function start() {
    addStyle();
    scan(document);
    if (!window.MutationObserver) return;
    var observer = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (node.nodeType !== 1) continue;
          if (node.matches && node.matches('input[type="password"]')) decorate(node);
          if (node.querySelectorAll) scan(node);
        }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });

    /* The site switches between English and Arabic: keep the button words
       in the language the page is showing. */
    var refresh = function () {
      var buttons = document.querySelectorAll('.fcu-pw-btn');
      for (var i = 0; i < buttons.length; i++) {
        paint(buttons[i], buttons[i].getAttribute('aria-pressed') === 'true');
      }
    };
    new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });
    if (document.body) new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['dir', 'lang'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
