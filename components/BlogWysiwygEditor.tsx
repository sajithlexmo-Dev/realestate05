'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  Heading3,
  Quote,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  ImagePlus,
  Undo2,
  RemoveFormatting,
  Upload,
} from 'lucide-react';
import {
  WYSIWYG_FONT_OPTIONS,
  WYSIWYG_SIZE_OPTIONS,
  isSafeRichImageUrl,
  sanitizeRichHtml,
} from '@/lib/rich-text';

const PRESET_INLINE_IMAGES = [
  {
    label: 'Living Interior',
    src: '/images/luxury_living_interior_1796794162387.jpg',
    alt: 'Double-height travertine living interior',
  },
  {
    label: 'Solar Residence',
    src: '/images/eco_solar_residence_1796794161626.jpg',
    alt: 'Modern timber and stone residence',
  },
  {
    label: 'Twilight Villa',
    src: '/images/hero_modern_villa_1796794162444.jpg',
    alt: 'Architectural villa courtyard at twilight',
  },
];

export default function BlogWysiwygEditor({
  value,
  onChange,
  editorId = 'blog-wysiwyg-editor',
}: {
  value: string;
  onChange: (cleanHtml: string) => void;
  editorId?: string;
}) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const lastEmittedRef = useRef<string>('');

  const [selectedFont, setSelectedFont] = useState(WYSIWYG_FONT_OPTIONS[0].value);
  const [selectedSize, setSelectedSize] = useState('16px');
  const [imagePanelOpen, setImagePanelOpen] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageCaptionInput, setImageCaptionInput] = useState('');
  const [imageError, setImageError] = useState<string | null>(null);

  // Sync external initial value (e.g. when opening Edit on a blog post) without jumping cursor on normal typing
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (value !== lastEmittedRef.current) {
      el.innerHTML = value || '<p></p>';
      lastEmittedRef.current = value;
    }
  }, [value]);

  const emitCleaned = () => {
    const el = editorRef.current;
    if (!el) return;
    const sanitized = sanitizeRichHtml(el.innerHTML);
    lastEmittedRef.current = sanitized;
    onChange(sanitized);
  };

  const focusEditor = () => {
    editorRef.current?.focus();
  };

  const execFormat = (command: string, commandVal?: string) => {
    focusEditor();
    try {
      document.execCommand(command, false, commandVal);
    } catch {
      // ignore unsupported browser command
    }
    emitCleaned();
  };

  const applyInlineStyleToSelection = (cssProp: 'fontFamily' | 'fontSize', cssVal: string) => {
    focusEditor();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed && editorRef.current?.contains(sel.anchorNode)) {
      const range = sel.getRangeAt(0);
      const span = document.createElement('span');
      span.style[cssProp] = cssVal;
      try {
        range.surroundContents(span);
      } catch {
        const fragment = range.extractContents();
        span.appendChild(fragment);
        range.insertNode(span);
      }
      sel.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      sel.addRange(newRange);
      emitCleaned();
      return;
    }

    // Fallback when collapsed or caret not inside selection: apply via fontName/fontSize or wrap whole active block
    if (cssProp === 'fontFamily') {
      execFormat('fontName', cssVal);
    } else {
      const mapNum =
        cssVal === '14px'
          ? '2'
          : cssVal === '16px'
          ? '3'
          : cssVal === '18px'
          ? '4'
          : cssVal === '22px'
          ? '5'
          : '6';
      execFormat('fontSize', mapNum);
    }
  };

  const insertImageIntoEditor = (src: string, altText: string) => {
    if (!isSafeRichImageUrl(src)) {
      setImageError('Use a valid image URL (https://, /images/...) or upload a PNG/JPG/WebP file.');
      return;
    }
    focusEditor();
    const el = editorRef.current;
    if (!el) return;

    const cleanAlt = (altText.trim() || 'Architectural article view').replace(/[<>"&]/g, '');
    const figure = document.createElement('figure');
    const img = document.createElement('img');
    img.src = src;
    img.alt = cleanAlt;
    figure.appendChild(img);

    if (altText.trim()) {
      const cap = document.createElement('figcaption');
      cap.textContent = cleanAlt;
      figure.appendChild(cap);
    }

    const trailingP = document.createElement('p');
    trailingP.innerHTML = '<br />';

    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && el.contains(sel.anchorNode)) {
      const range = sel.getRangeAt(0);
      range.collapse(false);
      range.insertNode(trailingP);
      range.insertNode(figure);
    } else {
      el.appendChild(figure);
      el.appendChild(trailingP);
    }

    setImageUrlInput('');
    setImageCaptionInput('');
    setImageError(null);
    setImagePanelOpen(false);
    emitCleaned();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        insertImageIntoEditor(
          reader.result,
          imageCaptionInput || file.name.replace(/\.[^.]+$/, '')
        );
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="rounded-xl border border-slate-300 bg-white overflow-hidden">
      {/* Toolbar */}
      <div
        role="toolbar"
        aria-label="Blog WYSIWYG formatting toolbar"
        className="flex flex-wrap items-center gap-1.5 bg-[#F4F7FA] border-b border-slate-200 px-3 py-2.5"
      >
        {/* Font Family Selector */}
        <label htmlFor={`${editorId}-font`} className="sr-only">
          Font family
        </label>
        <select
          id={`${editorId}-font`}
          aria-label="Font family"
          value={selectedFont}
          onChange={(e) => {
            const val = e.target.value;
            setSelectedFont(val);
            applyInlineStyleToSelection('fontFamily', val);
          }}
          className="h-8 rounded-lg border border-slate-300 bg-white px-2 text-xs font-medium text-[#1A252E] focus:outline-none focus:border-[#1A252E] cursor-pointer"
        >
          {WYSIWYG_FONT_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Font Size Selector */}
        <label htmlFor={`${editorId}-size`} className="sr-only">
          Font size
        </label>
        <select
          id={`${editorId}-size`}
          aria-label="Font size"
          value={selectedSize}
          onChange={(e) => {
            const val = e.target.value;
            setSelectedSize(val);
            applyInlineStyleToSelection('fontSize', val);
          }}
          className="h-8 rounded-lg border border-slate-300 bg-white px-2 text-xs font-medium text-[#1A252E] focus:outline-none focus:border-[#1A252E] cursor-pointer"
        >
          {WYSIWYG_SIZE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <span className="w-px h-5 bg-slate-300 mx-0.5" aria-hidden="true" />

        {/* Bold / Italic / Underline */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('bold')}
          aria-label="Bold"
          title="Bold"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <Bold className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('italic')}
          aria-label="Italic"
          title="Italic"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <Italic className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('underline')}
          aria-label="Underline"
          title="Underline"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <Underline className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-slate-300 mx-0.5" aria-hidden="true" />

        {/* Block Headings & Quote */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('formatBlock', '<h2>')}
          aria-label="Heading 2"
          title="Heading 2"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <Heading2 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('formatBlock', '<h3>')}
          aria-label="Heading 3"
          title="Heading 3"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <Heading3 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('formatBlock', '<blockquote>')}
          aria-label="Blockquote"
          title="Blockquote"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <Quote className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('formatBlock', '<p>')}
          aria-label="Normal Paragraph"
          title="Paragraph"
          className="px-2 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-xs font-semibold text-[#1A252E] cursor-pointer"
        >
          P
        </button>

        <span className="w-px h-5 bg-slate-300 mx-0.5" aria-hidden="true" />

        {/* Lists */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('insertUnorderedList')}
          aria-label="Bulleted list"
          title="Bulleted list"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <List className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('insertOrderedList')}
          aria-label="Numbered list"
          title="Numbered list"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <ListOrdered className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-slate-300 mx-0.5" aria-hidden="true" />

        {/* Alignment */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('justifyLeft')}
          aria-label="Align left"
          title="Align left"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <AlignLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('justifyCenter')}
          aria-label="Align center"
          title="Align center"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <AlignCenter className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('justifyRight')}
          aria-label="Align right"
          title="Align right"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <AlignRight className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-slate-300 mx-0.5" aria-hidden="true" />

        {/* Insert Image */}
        <button
          type="button"
          onClick={() => setImagePanelOpen((prev) => !prev)}
          aria-expanded={imagePanelOpen}
          aria-label="Insert image in article"
          className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            imagePanelOpen
              ? 'bg-[#1A252E] text-white border-[#1A252E]'
              : 'bg-white border-slate-300 text-[#1A252E] hover:border-[#1A252E]'
          }`}
        >
          <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Insert Image</span>
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('removeFormat')}
          aria-label="Clear formatting"
          title="Clear formatting"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer ml-auto"
        >
          <RemoveFormatting className="w-4 h-4" />
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => execFormat('undo')}
          aria-label="Undo edit"
          title="Undo"
          className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-300 text-[#1A252E] flex items-center justify-center cursor-pointer"
        >
          <Undo2 className="w-4 h-4" />
        </button>
      </div>

      {/* Inline Image Insertion Panel */}
      {imagePanelOpen && (
        <div className="bg-[#EEF3F7] border-b border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1A252E]">
              Insert Photo Into Article Body
            </span>
            <label className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#1A252E] px-3 py-1.5 text-xs font-semibold text-[#1A252E] cursor-pointer">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload Image File</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="url"
              aria-label="Article inline image URL"
              value={imageUrlInput}
              onChange={(e) => {
                setImageUrlInput(e.target.value);
                if (imageError) setImageError(null);
              }}
              placeholder="Paste image URL (https://... or /images/...)"
              className="sm:col-span-6 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#1A252E]"
            />
            <input
              type="text"
              aria-label="Article inline image caption"
              value={imageCaptionInput}
              onChange={(e) => setImageCaptionInput(e.target.value)}
              placeholder="Caption / alt description (optional)"
              className="sm:col-span-4 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#1A252E]"
            />
            <button
              type="button"
              onClick={() => insertImageIntoEditor(imageUrlInput, imageCaptionInput)}
              className="sm:col-span-2 rounded-lg bg-[#1A252E] hover:bg-[#273642] text-white text-xs font-semibold px-3 py-2 cursor-pointer"
            >
              Add Image
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-[#4A5E6D]">Quick presets:</span>
            {PRESET_INLINE_IMAGES.map((preset) => (
              <button
                key={preset.src}
                type="button"
                onClick={() => insertImageIntoEditor(preset.src, imageCaptionInput || preset.alt)}
                className="text-[11px] rounded-md bg-white border border-slate-300 hover:border-[#1A252E] px-2.5 py-1 text-[#1A252E] cursor-pointer"
              >
                + {preset.label}
              </button>
            ))}
          </div>

          {imageError && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {imageError}
            </p>
          )}
        </div>
      )}

      {/* Visual WYSIWYG Editable Canvas */}
      <div
        id={editorId}
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Blog article rich text editor"
        onInput={emitCleaned}
        onBlur={emitCleaned}
        className="min-h-[280px] max-h-[520px] overflow-y-auto p-5 text-sm sm:text-base text-[#1A252E] leading-relaxed focus:outline-none [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-4 [&_h2]:mb-2 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-3 [&_h3]:mb-1.5 [&_blockquote]:border-l-4 [&_blockquote]:border-[#1A252E] [&_blockquote]:bg-[#F2F6F9] [&_blockquote]:px-4 [&_blockquote]:py-3 [&_blockquote]:my-3 [&_blockquote]:rounded-r-lg [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-2 [&_figure]:my-4 [&_figure_img]:rounded-xl [&_figure_img]:max-h-60 [&_figure_img]:w-full [&_figure_img]:object-cover [&_figcaption]:text-xs [&_figcaption]:text-slate-500 [&_figcaption]:text-center [&_figcaption]:mt-1"
      />
    </div>
  );
}
