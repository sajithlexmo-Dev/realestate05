export interface RichTextStyle {
  fontFamily?: string;
  fontSize?: string;
  textAlign?: 'left' | 'center' | 'right';
}

export type RichNode =
  | { type: 'text'; text: string }
  | {
      type: 'element';
      tag:
        | 'p'
        | 'br'
        | 'h2'
        | 'h3'
        | 'h4'
        | 'strong'
        | 'em'
        | 'u'
        | 'blockquote'
        | 'ul'
        | 'ol'
        | 'li'
        | 'figure'
        | 'figcaption'
        | 'img'
        | 'span'
        | 'div'
        | 'a';
      attrs: {
        src?: string;
        alt?: string;
        href?: string;
        style?: RichTextStyle;
      };
      children: RichNode[];
    };

export const WYSIWYG_FONT_OPTIONS: { label: string; value: string }[] = [
  { label: 'Default Sans (Jakarta)', value: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' },
  { label: 'Display (Space Grotesk)', value: 'var(--font-space-grotesk), "Space Grotesk", sans-serif' },
  { label: 'Editorial Serif (Georgia)', value: 'Georgia, "Times New Roman", serif' },
  { label: 'Monospace', value: '"Courier New", Courier, monospace' },
];

export const WYSIWYG_SIZE_OPTIONS: { label: string; value: string }[] = [
  { label: 'Small (14px)', value: '14px' },
  { label: 'Normal (16px)', value: '16px' },
  { label: 'Medium (18px)', value: '18px' },
  { label: 'Large (22px)', value: '22px' },
  { label: 'XL (28px)', value: '28px' },
];

const ALLOWED_FONT_VALUES = new Set(WYSIWYG_FONT_OPTIONS.map((f) => f.value.toLowerCase()));
const ALLOWED_SIZE_VALUES = new Set(['12px', '14px', '15px', '16px', '18px', '20px', '22px', '24px', '28px', '32px']);

const SAFE_IMAGE_SRC = /^(https?:\/\/|\/[a-zA-Z0-9_\-./]+|data:image\/(?:png|jpe?g|webp|gif);base64,[a-zA-Z0-9+/=]+)$/i;
const SAFE_LINK_HREF = /^(https?:\/\/|\/[a-zA-Z0-9_\-./?#=&%]*|#[a-zA-Z0-9_\-]*)$/i;

export function isSafeRichImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  return SAFE_IMAGE_SRC.test(trimmed);
}

export function isSafeRichLinkUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  return SAFE_LINK_HREF.test(trimmed);
}

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function decodeEntities(val: string): string {
  return val
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&');
}

function sanitizeFontFamily(raw: string): string | undefined {
  const clean = raw.trim().replace(/['"]/g, '').toLowerCase();
  if (!clean) return undefined;
  if (clean.includes('georgia') || clean.includes('serif')) {
    return 'Georgia, "Times New Roman", serif';
  }
  if (clean.includes('space grotesk') || clean.includes('font-space-grotesk')) {
    return 'var(--font-space-grotesk), "Space Grotesk", sans-serif';
  }
  if (clean.includes('courier') || clean.includes('monospace')) {
    return '"Courier New", Courier, monospace';
  }
  if (clean.includes('jakarta') || clean.includes('sans') || ALLOWED_FONT_VALUES.has(clean)) {
    return 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif';
  }
  return undefined;
}

function parseStyleAttr(styleStr: string): RichTextStyle | undefined {
  const style: RichTextStyle = {};
  const parts = styleStr.split(';');
  for (const part of parts) {
    const colonIdx = part.indexOf(':');
    if (colonIdx === -1) continue;
    const prop = part.slice(0, colonIdx).trim().toLowerCase();
    const val = part.slice(colonIdx + 1).trim();
    if (!val) continue;

    if (prop === 'font-family') {
      const ff = sanitizeFontFamily(val);
      if (ff) style.fontFamily = ff;
    } else if (prop === 'font-size') {
      const fs = val.toLowerCase();
      if (ALLOWED_SIZE_VALUES.has(fs)) style.fontSize = fs;
    } else if (prop === 'text-align') {
      const ta = val.toLowerCase();
      if (ta === 'left' || ta === 'center' || ta === 'right') {
        style.textAlign = ta;
      }
    }
  }
  return Object.keys(style).length > 0 ? style : undefined;
}

function styleToString(style?: RichTextStyle): string {
  if (!style) return '';
  const chunks: string[] = [];
  if (style.fontFamily) chunks.push(`font-family: ${style.fontFamily}`);
  if (style.fontSize) chunks.push(`font-size: ${style.fontSize}`);
  if (style.textAlign) chunks.push(`text-align: ${style.textAlign}`);
  return chunks.join('; ');
}

function getAttr(attrString: string, name: string): string | undefined {
  const regex = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const match = attrString.match(regex);
  if (!match) return undefined;
  return decodeEntities(match[1] ?? match[2] ?? match[3] ?? '');
}

function mapLegacyFontSize(sizeAttr?: string): string | undefined {
  switch (sizeAttr?.trim()) {
    case '1':
    case '2':
      return '14px';
    case '3':
      return '16px';
    case '4':
      return '18px';
    case '5':
      return '22px';
    case '6':
    case '7':
      return '28px';
    default:
      return undefined;
  }
}

const VOID_TAGS = new Set(['br', 'img', 'hr', 'input', 'meta', 'link']);
const STRIP_WITH_CONTENT_TAGS = new Set(['script', 'style', 'iframe', 'object', 'embed', 'svg', 'noscript']);

function normalizeTagName(rawTag: string): RichNode['type'] extends never ? never : string {
  const t = rawTag.toLowerCase();
  if (t === 'b') return 'strong';
  if (t === 'i') return 'em';
  if (t === 'h1') return 'h2';
  if (t === 'font') return 'span';
  return t;
}

const ALLOWED_ELEMENT_TAGS = new Set([
  'p',
  'br',
  'h2',
  'h3',
  'h4',
  'strong',
  'em',
  'u',
  'blockquote',
  'ul',
  'ol',
  'li',
  'figure',
  'figcaption',
  'img',
  'span',
  'div',
  'a',
]);

/**
 * Deterministic isomorphic HTML-to-AST parser with strict allowlist sanitization.
 * Works identically in Node SSR, unit tests, and client React hydration without dangerouslySetInnerHTML.
 */
export function parseRichHtmlToNodes(rawHtml: string): RichNode[] {
  const cleanedInput = (rawHtml ?? '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|iframe|object|embed|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '');

  const root: { tag: string; children: RichNode[] } = { tag: '__root__', children: [] };
  const stack: { tag: string; rawTag: string; node?: RichNode; children: RichNode[]; skipContent?: boolean }[] = [
    { tag: '__root__', rawTag: '__root__', children: root.children },
  ];

  const tokenRegex = /(<\/?[a-zA-Z][a-zA-Z0-9-]*\b[^>]*\/?>)|([^<]+)/g;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(cleanedInput)) !== null) {
    const tagToken = match[1];
    const textToken = match[2];

    const currentParent = stack[stack.length - 1];

    if (textToken !== undefined) {
      if (!currentParent.skipContent) {
        const text = decodeEntities(textToken);
        if (text) {
          currentParent.children.push({ type: 'text', text });
        }
      }
      continue;
    }

    if (!tagToken) continue;

    const isClosing = tagToken.startsWith('</');
    const nameMatch = tagToken.match(/^<\/?([a-zA-Z][a-zA-Z0-9-]*)/);
    if (!nameMatch) continue;
    const rawTag = nameMatch[1].toLowerCase();

    if (isClosing) {
      for (let idx = stack.length - 1; idx > 0; idx--) {
        if (stack[idx].rawTag === rawTag) {
          stack.length = idx;
          break;
        }
      }
      continue;
    }

    const isSelfClosing = tagToken.endsWith('/>') || VOID_TAGS.has(rawTag);

    if (STRIP_WITH_CONTENT_TAGS.has(rawTag)) {
      if (!isSelfClosing) {
        stack.push({ tag: rawTag, rawTag, children: [], skipContent: true });
      }
      continue;
    }

    if (currentParent.skipContent) {
      continue;
    }

    const normalized = normalizeTagName(rawTag);
    const attrPart = tagToken.slice(nameMatch[0].length, tagToken.endsWith('/>') ? -2 : -1);

    if (!ALLOWED_ELEMENT_TAGS.has(normalized)) {
      // Unwrap disallowed structural tags like <section> or <article> by pushing virtual passthrough container
      if (!isSelfClosing) {
        stack.push({ tag: '__unwrap__', rawTag, children: currentParent.children });
      }
      continue;
    }

    const attrs: Extract<RichNode, { type: 'element' }>['attrs'] = {};
    const styleStr = getAttr(attrPart, 'style');
    const parsedStyle = styleStr ? parseStyleAttr(styleStr) : undefined;

    if (rawTag === 'font') {
      const faceAttr = getAttr(attrPart, 'face');
      const sizeAttr = getAttr(attrPart, 'size');
      const fontStyle: RichTextStyle = { ...(parsedStyle ?? {}) };
      if (faceAttr) {
        const ff = sanitizeFontFamily(faceAttr);
        if (ff) fontStyle.fontFamily = ff;
      }
      if (sizeAttr) {
        const mappedSize = mapLegacyFontSize(sizeAttr);
        if (mappedSize) fontStyle.fontSize = mappedSize;
      }
      if (Object.keys(fontStyle).length > 0) {
        attrs.style = fontStyle;
      }
    } else if (parsedStyle) {
      attrs.style = parsedStyle;
    }

    if (normalized === 'img') {
      const src = getAttr(attrPart, 'src') ?? '';
      if (!isSafeRichImageUrl(src)) {
        continue;
      }
      attrs.src = src.trim();
      attrs.alt = (getAttr(attrPart, 'alt') ?? 'Article architectural photo').trim();
    }

    if (normalized === 'a') {
      const href = getAttr(attrPart, 'href') ?? '';
      if (isSafeRichLinkUrl(href)) {
        attrs.href = href.trim();
      }
    }

    const elementNode: Extract<RichNode, { type: 'element' }> = {
      type: 'element',
      tag: normalized as Extract<RichNode, { type: 'element' }>['tag'],
      attrs,
      children: [],
    };

    currentParent.children.push(elementNode);

    if (!isSelfClosing) {
      stack.push({
        tag: normalized,
        rawTag,
        node: elementNode,
        children: elementNode.children,
      });
    }
  }

  return root.children;
}

function serializeRichNodes(nodes: RichNode[]): string {
  return nodes
    .map((node) => {
      if (node.type === 'text') {
        return escapeText(node.text);
      }
      const { tag, attrs, children } = node;
      const attrParts: string[] = [];
      if (attrs.src) attrParts.push(`src="${escapeAttr(attrs.src)}"`);
      if (attrs.alt !== undefined && tag === 'img') attrParts.push(`alt="${escapeAttr(attrs.alt)}"`);
      if (attrs.href && tag === 'a') attrParts.push(`href="${escapeAttr(attrs.href)}"`);
      const styleVal = styleToString(attrs.style);
      if (styleVal) attrParts.push(`style="${escapeAttr(styleVal)}"`);

      const attrSql = attrParts.length > 0 ? ` ${attrParts.join(' ')}` : '';
      if (tag === 'br' || tag === 'img') {
        return `<${tag}${attrSql} />`;
      }
      return `<${tag}${attrSql}>${serializeRichNodes(children)}</${tag}>`;
    })
    .join('');
}

export function sanitizeRichHtml(rawHtml: string): string {
  const nodes = parseRichHtmlToNodes(rawHtml);
  return serializeRichNodes(nodes);
}

export function stripRichHtmlToPlainText(rawHtml: string): string {
  const nodes = parseRichHtmlToNodes(rawHtml);
  const extract = (list: RichNode[]): string =>
    list
      .map((n) => (n.type === 'text' ? n.text : n.tag === 'br' ? ' ' : `${extract(n.children)} `))
      .join('');
  return extract(nodes).replace(/\s+/g, ' ').trim();
}

export interface LegacyBlogFields {
  subHeading: string;
  fullContent: string[];
  quote: { text: string; author: string };
  secondaryHeading: string;
  secondaryIntro: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  takeaways: string[];
  contentHtml?: string;
}

export function getUnifiedBlogHtml(post: LegacyBlogFields): string {
  if (post.contentHtml && stripRichHtmlToPlainText(post.contentHtml).length > 0) {
    return sanitizeRichHtml(post.contentHtml);
  }

  const parts: string[] = [];
  if (post.subHeading.trim()) {
    parts.push(`<h2>${escapeText(post.subHeading)}</h2>`);
  }
  for (const para of post.fullContent) {
    if (para.trim()) {
      parts.push(`<p>${escapeText(para)}</p>`);
    }
  }
  if (post.quote.text.trim()) {
    parts.push(
      `<blockquote><p>${escapeText(post.quote.text)}</p><p><strong>— ${escapeText(
        post.quote.author
      )}</strong></p></blockquote>`
    );
  }
  if (post.secondaryHeading.trim()) {
    parts.push(`<h3>${escapeText(post.secondaryHeading)}</h3>`);
  }
  if (post.secondaryIntro.trim()) {
    parts.push(`<p>${escapeText(post.secondaryIntro)}</p>`);
  }
  if (post.secondaryImage.trim() && isSafeRichImageUrl(post.secondaryImage)) {
    const alt = post.secondaryImageAlt.trim() || 'Architectural interior view';
    parts.push(
      `<figure><img src="${escapeAttr(post.secondaryImage)}" alt="${escapeAttr(
        alt
      )}" /><figcaption>${escapeText(alt)}</figcaption></figure>`
    );
  }
  const cleanTakeaways = post.takeaways.filter((t) => t.trim());
  if (cleanTakeaways.length > 0) {
    parts.push(`<ol>${cleanTakeaways.map((t) => `<li>${escapeText(t)}</li>`).join('')}</ol>`);
  }
  return parts.join('');
}
