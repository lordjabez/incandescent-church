// The Church of the Incandescent Filaments. A few small behaviors, no dependencies.

// 1. The light: warm by default, fluorescent on request (and regretted).
const root = document.documentElement;
const notice = document.querySelector('.panel-notice');
const nav = document.querySelector('.nav');
for (const control of document.querySelectorAll('.js-light')) {
  control.addEventListener('click', () => {
    const fluorescent = root.classList.toggle('fluorescent');
    notice.style.minHeight = `${nav.offsetHeight}px`;
    notice.hidden = !fluorescent;
  });
}

// 2. The test of the room.
const verdicts = [
  'A dark room. The dark room is honest; it is a room one knows to leave. Take your candle.',
  'One filament present is not the faith. Hung alone, it is a costume. Do not be deceived by it.',
  'Two is not yet the faith. Read the room’s creed, if it has one.',
  'Three are lit. Notice which have dimmed, and attend to them.',
  'Four, and one flickering. The tending is not glamorous. The tending is the work.',
  'All five are glowing. This is the room of the faith. Stay in this hour; the hour is willing to be stayed in. Amen, and cheers.',
];
const test = document.querySelector('.room-test');
const boxes = [...test.querySelectorAll('input[type=checkbox]')];
const updateVerdict = () => {
  const lit = boxes.filter((box) => box.checked).length;
  test.querySelector('.js-count').textContent = lit;
  test.querySelector('.js-verdict').textContent = verdicts[lit];
  test.classList.toggle('all-lit', lit === boxes.length);
};
test.addEventListener('change', updateVerdict);
updateVerdict();

// 3. Mark the next fixed observance on the calendar.
const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const dated = [...document.querySelectorAll('.calendar li[data-month]')].map((item) => {
  const date = new Date(today.getFullYear(), item.dataset.month - 1, Number(item.dataset.day));
  if (date < today) date.setFullYear(date.getFullYear() + 1);
  return { item, date };
});
dated.sort((a, b) => a.date - b.date);
const next = dated[0].item;
next.classList.add('next');
next.querySelector('.when').insertAdjacentHTML('beforeend', ' <span class="badge">next observance</span>');
