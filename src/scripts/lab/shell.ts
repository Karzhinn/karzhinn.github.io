/** Lab pages keep the navigation and theme switch, without the home page's cursor, fluid or scroll effects. */
import { initSheen } from '../cursor';
import { initNav } from '../nav';
import { initThemeToggle } from '../theme';

initNav(null);
initThemeToggle();
initSheen();

/* On phones the topics are one sideways row: bring the open one into view. */
const side = document.querySelector<HTMLElement>('.lab-side');
const open = side?.querySelector<HTMLElement>('[aria-current="page"]');
if (side && open && side.scrollWidth > side.clientWidth) {
  side.scrollLeft += open.getBoundingClientRect().left - side.getBoundingClientRect().left - 60;
}
