import { createElement, Fragment } from 'react';

const TAGS = { P: 'p', BR: 'br', STRONG: 'strong', B: 'strong', EM: 'em', I: 'em', U: 'u', MARK: 'mark', UL: 'ul', OL: 'ol', LI: 'li', H1: 'h3', H2: 'h3', H3: 'h3', H4: 'h4', H5: 'h4', H6: 'h4', DIV: 'div', BLOCKQUOTE: 'blockquote', A: 'a', IMG: 'img', TABLE: 'table', THEAD: 'thead', TBODY: 'tbody', TR: 'tr', TH: 'th', TD: 'td' };
const DROPPED = ['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'TEMPLATE', 'NOSCRIPT', 'FORM', 'SVG'];
const BLOCKS = ['P', 'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'DIV', 'BLOCKQUOTE', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'BR'];
const NO_TEXT = ['UL', 'OL', 'TABLE', 'THEAD', 'TBODY', 'TR'];

const isBlock = (node) => !node || BLOCKS.includes(node.nodeName);

function safeUrl(value, protocols) {
  try {
    const url = new URL(value, window.location.origin);
    return protocols.includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

// Texts from WooCommerce use plain line breaks, except around blocks.
function renderText(node) {
  if (NO_TEXT.includes(node.parentNode.nodeName)) return null;
  let text = node.textContent.replace(/\r\n?/g, '\n');
  if (isBlock(node.previousSibling)) text = text.replace(/^\s+/, '');
  if (isBlock(node.nextSibling)) text = text.replace(/\s+$/, '');
  return text.split('\n').map((line, index) => <Fragment key={index}>{index > 0 && <br />}{line}</Fragment>);
}

function render(node, key) {
  if (node.nodeType === Node.TEXT_NODE) return <Fragment key={key}>{renderText(node)}</Fragment>;
  if (node.nodeType !== Node.ELEMENT_NODE || DROPPED.includes(node.nodeName.toUpperCase())) return null;

  const tag = TAGS[node.nodeName];
  const props = { key };
  if (tag === 'br') return <br key={key} />;
  if (tag === 'img') {
    const src = safeUrl(node.getAttribute('src'), ['http:', 'https:']);
    return src ? <img key={key} src={src} alt={node.getAttribute('alt') || ''} loading="lazy" /> : null;
  }
  if (tag === 'a') {
    props.href = safeUrl(node.getAttribute('href'), ['http:', 'https:', 'mailto:', 'tel:']);
    props.rel = 'noopener noreferrer';
  }
  // Tags that are not known are left out, their text is kept.
  return createElement(tag || Fragment, props, ...Array.from(node.childNodes).map(render));
}

/**
 * Shows a product text with its formatting. The HTML is never put on the page
 * as it is: only the harmless tags above are built again.
 */
export default function RichText({ html, className = '' }) {
  if (!html) return null;
  const { body } = new DOMParser().parseFromString(html, 'text/html');
  return <div className={`rich-text ${className}`.trim()}>{Array.from(body.childNodes).map(render)}</div>;
}
