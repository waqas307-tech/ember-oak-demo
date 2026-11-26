// Ember & Oak — small helpers: mobile menu, today's hours,
// scroll animations, and the contact form thank-you note.

// 1) Mobile menu: the three-line button opens and closes the links.
var menuButton = document.getElementById('menu-button');
var mainNav = document.getElementById('main-nav');

menuButton.addEventListener('click', function () {
  var isOpen = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Close the menu after a link is tapped (nicer on phones).
mainNav.addEventListener('click', function (event) {
  if (event.target.tagName === 'A') {
    mainNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

// 2) Today's hours: pick the right row for the real day of the week.
// getDay() gives 0 = Sunday, 1 = Monday, ... 6 = Saturday.
var hoursByDay = {
  0: '10:00 AM – 9:00 PM',   // Sunday
  1: '11:00 AM – 10:00 PM',  // Monday
  2: '11:00 AM – 10:00 PM',  // Tuesday
  3: '11:00 AM – 10:00 PM',  // Wednesday
  4: '11:00 AM – 10:00 PM',  // Thursday
  5: '11:00 AM – 11:00 PM',  // Friday
  6: '11:00 AM – 11:00 PM'   // Saturday
};

var today = new Date().getDay();
document.getElementById('today-hours').textContent = hoursByDay[today];

// Highlight today's row in the hours table and add a friendly note.
var rows = document.querySelectorAll('#hours-table tr');
rows.forEach(function (row) {
  var days = row.getAttribute('data-days').split(',');
  if (days.indexOf(String(today)) !== -1) {
    row.classList.add('today');
    document.getElementById('today-note').textContent =
      'That first row is today — we are open ' + hoursByDay[today] + '.';
  }
});

// 3) Reveal on scroll: sections fade up gently as they appear on screen.
// The hidden starting state is added here, by JavaScript itself — the CSS
// keeps .reveal content visible, so nothing disappears if JavaScript fails.
var revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  revealItems.forEach(function (item) { item.classList.add('reveal-hidden'); });
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-hidden');
        entry.target.classList.add('visible');
        watcher.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { watcher.observe(item); });
}
// No IntersectionObserver (very old browser): the items were never hidden,
// so everything simply stays visible.

// 4) Contact form: there is no server behind this demo,
// so we thank the visitor on the page instead of sending anything.
var form = document.getElementById('contact-form');
form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading
  var name = document.getElementById('name').value.trim();
  document.getElementById('form-note').textContent =
    'Thank you' + (name ? ', ' + name : '') + '! Your message is on its way — we reply within one working day.';
  form.reset();
});
