import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Quote } from 'lucide-react';
import { parseRichHtmlToNodes, type RichNode } from '@/lib/rich-text';

function renderNode(node: RichNode, key: string): React.ReactNode {
  if (node.type === 'text') {
    return node.text;
  }

  const { tag, attrs, children } = node;
  const renderedChildren = children.map((child, idx) => renderNode(child, `${key}-${idx}`));

  const inlineStyle: React.CSSProperties | undefined = attrs.style
    ? {
        fontFamily: attrs.style.fontFamily,
        fontSize: attrs.style.fontSize,
        textAlign: attrs.style.textAlign,
      }
    : undefined;

  switch (tag) {
    case 'br':
      return <br key={key} />;
    case 'h2':
      return (
        <h2
          key={key}
          style={inlineStyle}
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A252E] leading-snug pt-3"
        >
          {renderedChildren}
        </h2>
      );
    case 'h3':
      return (
        <h3
          key={key}
          style={inlineStyle}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1A252E] leading-snug pt-2"
        >
          {renderedChildren}
        </h3>
      );
    case 'h4':
      return (
        <h4
          key={key}
          style={inlineStyle}
          className="font-display text-lg font-bold text-[#1A252E] pt-1"
        >
          {renderedChildren}
        </h4>
      );
    case 'p':
      return (
        <p key={key} style={inlineStyle} className="text-sm sm:text-base text-[#2F404E] leading-relaxed">
          {renderedChildren}
        </p>
      );
    case 'div':
      return (
        <div key={key} style={inlineStyle} className="text-sm sm:text-base text-[#2F404E] leading-relaxed">
          {renderedChildren}
        </div>
      );
    case 'span':
      return (
        <span key={key} style={inlineStyle}>
          {renderedChildren}
        </span>
      );
    case 'strong':
      return (
        <strong key={key} style={inlineStyle} className="font-bold text-[#1A252E]">
          {renderedChildren}
        </strong>
      );
    case 'em':
      return (
        <em key={key} style={inlineStyle} className="italic">
          {renderedChildren}
        </em>
      );
    case 'u':
      return (
        <u key={key} style={inlineStyle} className="underline underline-offset-4">
          {renderedChildren}
        </u>
      );
    case 'blockquote':
      return (
        <blockquote
          key={key}
          style={inlineStyle}
          className="my-4 rounded-2xl border border-[#1A252E]/15 bg-[#C5D1DA]/75 p-6 sm:p-8 space-y-3 text-base sm:text-lg font-medium text-[#1A252E] leading-relaxed"
        >
          <Quote className="w-7 h-7 text-[#1A252E]" aria-hidden="true" />
          <div className="space-y-2">{renderedChildren}</div>
        </blockquote>
      );
    case 'ul':
      return (
        <ul
          key={key}
          style={inlineStyle}
          className="list-disc pl-6 space-y-2 text-sm sm:text-base text-[#2F404E] leading-relaxed"
        >
          {renderedChildren}
        </ul>
      );
    case 'ol':
      return (
        <ol
          key={key}
          style={inlineStyle}
          className="list-decimal pl-6 space-y-2 text-sm sm:text-base text-[#2F404E] leading-relaxed marker:font-bold marker:text-[#1A252E]"
        >
          {renderedChildren}
        </ol>
      );
    case 'li':
      return (
        <li key={key} style={inlineStyle}>
          {renderedChildren}
        </li>
      );
    case 'figure':
      return (
        <figure key={key} className="my-5 space-y-2.5">
          {renderedChildren}
        </figure>
      );
    case 'figcaption':
      return (
        <figcaption key={key} className="text-xs text-[#2F404E] italic text-center">
          {renderedChildren}
        </figcaption>
      );
    case 'img': {
      if (!attrs.src) return null;
      return (
        <span
          key={key}
          className="relative block w-full h-64 sm:h-[360px] rounded-2xl overflow-hidden bg-[#121B22] shadow-md"
        >
          <Image
            src={attrs.src}
            alt={attrs.alt || 'Article photo'}
            fill
            sizes="(max-width: 1024px) 100vw, 780px"
            referrerPolicy="no-referrer"
            unoptimized={attrs.src.startsWith('data:') || attrs.src.startsWith('http')}
            className="object-cover"
          />
        </span>
      );
    }
    case 'a': {
      const href = attrs.href ?? '#';
      const external = href.startsWith('http');
      if (external) {
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={inlineStyle}
            className="text-[#1A252E] font-semibold underline hover:text-[#334A5C]"
          >
            {renderedChildren}
          </a>
        );
      }
      return (
        <Link
          key={key}
          href={href}
          style={inlineStyle}
          className="text-[#1A252E] font-semibold underline hover:text-[#334A5C]"
        >
          {renderedChildren}
        </Link>
      );
    }
    default:
      return <React.Fragment key={key}>{renderedChildren}</React.Fragment>;
  }
}

export default function SafeRichContent({ html }: { html: string }) {
  const nodes = parseRichHtmlToNodes(html);

  return (
    <div className="space-y-4">
      {nodes.map((node, idx) => renderNode(node, `rich-${idx}`))}
    </div>
  );
}
