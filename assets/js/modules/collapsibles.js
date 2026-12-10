import { CollapsibleConstants } from '../constants';
import { CollapsibleGroupCommand, CollapsibleBlock } from '../shortcodes';

const collapsibleBlocks = [];
const collapsibleGroupCommands = [];

/**
 * Initializes all the collapsibles.
 */
export function initializeCollapsibles() {
  document.querySelectorAll(CollapsibleConstants.collapsibleBlockSelector).forEach(collapsibleBlockElement => {
    collapsibleBlocks.push(new CollapsibleBlock(collapsibleBlockElement));
  });

  document.querySelectorAll(CollapsibleConstants.collapsibleGroupCommandSelector).forEach(collapsibleGroupCommandElement => {
    const groupId = collapsibleGroupCommandElement.getAttribute(CollapsibleConstants.groupIdAttribute);
    const filteredCollapsibleBlocks = collapsibleBlocks.filter(item => item.groupId === groupId);
    collapsibleGroupCommands.push(new CollapsibleGroupCommand(collapsibleGroupCommandElement, filteredCollapsibleBlocks));
  });

  openLinkedBlock();
  window.addEventListener('hashchange', openLinkedBlock);
}

/**
 * Öffnet den Aufklappblock, auf dessen Inhalt die Sprungmarke der Adresse zeigt (z. B. …/chop--faq/#faq-0005 aus
 * einem Treffer der Suche, Entscheid 6.5 A vom 10.12.2026), zeigt ihn mit der Frage oben an und setzt den Fokus auf
 * den Knopf der Frage. Der Browser kann zu einem geschlossenen Block nicht selbst springen.
 */
function openLinkedBlock() {
  let id = '';
  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return;
  }
  const block = id ? collapsibleBlocks.find(item => item.contentId === id) : undefined;
  if (!block) {
    return;
  }
  block.expand();
  const zeigen = () => {
    block.element.scrollIntoView({ block: 'start' });
    block.button.focus({ preventScroll: true });
  };
  // Beim Laden springt der Browser selbst zur Sprungmarke und setzt den Fokus dabei auf die Seite zurück;
  // deshalb erst nach dem Laden anzeigen und fokussieren.
  if (document.readyState === 'complete') {
    zeigen();
  } else {
    window.addEventListener('load', () => setTimeout(zeigen, 0), { once: true });
  }
}

/**
 * Opens all collapsible blocks.
 */
export function openAllBlocks() {
  collapsibleGroupCommands.forEach(groupCommand => {
    groupCommand.expandAll();
  });
}

/**
 * Closes all collapsible blocks.
 */
export function closeAllBlocks() {
  collapsibleGroupCommands.forEach(groupCommand => {
    groupCommand.collapseAll();
  });
}