// Whole-site Bangla/English switch using Google's free page translator
const isBanglaCookie = () => document.cookie.includes('googtrans=/en/bn');

export function toggleSiteLanguage() {
  if (isBanglaCookie()) {
    document.cookie = 'googtrans=; max-age=0; path=/';
    window.location.reload(); // back to the original English text
  } else {
    document.cookie = 'googtrans=/en/bn; path=/';
    startTranslator(); // translate the current page straight away
  }
}

export function startTranslator() {
  if (!isBanglaCookie() || document.getElementById('gt-script')) return;

  // Icon fonts are written as words ("eco", "search"), so they must not be translated
  const protect = () =>
    document.querySelectorAll('.material-symbols-outlined:not(.notranslate)').forEach((el) => el.classList.add('notranslate'));
  protect();
  new MutationObserver(protect).observe(document.body, { childList: true, subtree: true });

  // The translator moves text nodes; without this React can crash while updating
  const { removeChild, insertBefore } = Node.prototype;
  Node.prototype.removeChild = function (child) {
    return child.parentNode === this ? removeChild.call(this, child) : child;
  };
  Node.prototype.insertBefore = function (node, ref) {
    return insertBefore.call(this, node, ref && ref.parentNode !== this ? null : ref);
  };

  const holder = document.body.appendChild(document.createElement('div'));
  holder.id = 'gt-holder';
  holder.style.display = 'none';
  window.googleTranslateElementInit = () =>
    new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'bn' }, 'gt-holder');
  const script = document.createElement('script');
  script.id = 'gt-script';
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.body.appendChild(script);
}
