"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface BrochureReaderProps {
  pdfUrl: string;
}

interface PageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

type PDFDocumentProxy = import("pdfjs-dist").PDFDocumentProxy;

const ZOOM_STEPS = [1, 1.25, 1.5, 1.85] as const;

function padPage(n: number): string {
  return String(Math.max(1, n)).padStart(2, "0");
}

export function BrochureReader({ pdfUrl }: BrochureReaderProps) {
  const [stage, setStage] = useState<"intro" | "reader">("intro");

  const [numPages, setNumPages] = useState<number>(12);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageRatio, setPageRatio] = useState<number>(1.414);
  const [pageImages, setPageImages] = useState<Record<number, string>>({});
  const [loadingDoc, setLoadingDoc] = useState<boolean>(true);
  const [fallbackMode, setFallbackMode] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [zoomIndex, setZoomIndex] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [bookSize, setBookSize] = useState<PageDimensions>({
    width: 520,
    height: 368,
    isMobile: false,
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const bookHostRef = useRef<HTMLDivElement>(null);
  const pageFlipRef = useRef<import("page-flip").PageFlip | null>(null);
  const pageNodesRef = useRef<Record<number, HTMLDivElement>>({});
  const pdfDocRef = useRef<PDFDocumentProxy | null>(null);
  const renderedSetRef = useRef<Set<number>>(new Set());
  const renderingSetRef = useRef<Set<number>>(new Set());
  const currentPageRef = useRef<number>(1);
  const openingFlipRef = useRef<boolean>(false);
  const pageImagesRef = useRef<Record<number, string>>({});

  const totalFlipPages = bookSize.isMobile ? numPages * 2 : numPages;
  const activePdfPage = bookSize.isMobile
    ? Math.ceil(currentPage / 2)
    : currentPage;

  const zoom = ZOOM_STEPS[zoomIndex];

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    pageImagesRef.current = pageImages;
  }, [pageImages]);

  // 1. Load PDF document and compute exact aspect ratio
  useEffect(() => {
    let cancelled = false;
    let loadingTask: {
      destroy: () => Promise<void>;
      promise: Promise<PDFDocumentProxy>;
    } | null = null;

    async function initPdf() {
      try {
        setLoadingDoc(true);
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        loadingTask = pdfjs.getDocument({ url: pdfUrl });
        const doc = await loadingTask.promise;
        if (cancelled) return;

        pdfDocRef.current = doc;
        setNumPages(doc.numPages);

        const firstPage = await doc.getPage(1);
        const vp = firstPage.getViewport({ scale: 1 });
        if (!cancelled && vp.width > 0 && vp.height > 0) {
          setPageRatio(vp.width / vp.height);
        }
        setLoadingDoc(false);
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error ? err.message : "Unable to load PDF brochure."
          );
          setFallbackMode(true);
          setLoadingDoc(false);
        }
      }
    }

    initPdf();

    return () => {
      cancelled = true;
      pdfDocRef.current = null;
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [pdfUrl]);

  // 2. Render a single PDF page progressively onto an offscreen canvas
  const renderPage = useCallback(async (pageNumber: number) => {
    const doc = pdfDocRef.current;
    if (
      !doc ||
      pageNumber < 1 ||
      pageNumber > doc.numPages ||
      renderedSetRef.current.has(pageNumber) ||
      renderingSetRef.current.has(pageNumber)
    ) {
      return;
    }

    renderingSetRef.current.add(pageNumber);
    try {
      const page = await doc.getPage(pageNumber);
      const baseVp = page.getViewport({ scale: 1 });
      const targetWidth = Math.min(1800, Math.max(1000, window.innerWidth * 1.15));
      const scale = targetWidth / baseVp.width;
      const vp = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(vp.width);
      canvas.height = Math.round(vp.height);
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      await page.render({ canvasContext: ctx, viewport: vp, canvas }).promise;
      const dataUrl = canvas.toDataURL("image/webp", 0.92);

      renderedSetRef.current.add(pageNumber);
      setPageImages((prev) => ({ ...prev, [pageNumber]: dataUrl }));
    } catch {
      // Keep placeholder if individual page render fails
    } finally {
      renderingSetRef.current.delete(pageNumber);
    }
  }, []);

  // 3. Progressive queue: prioritize current page ± 2, then remaining pages
  useEffect(() => {
    if (loadingDoc || fallbackMode || !pdfDocRef.current) return;

    let cancelled = false;
    const priority: number[] = [];
    for (let offset = 0; offset <= numPages; offset++) {
      const forward = activePdfPage + offset;
      const backward = activePdfPage - offset;
      if (forward >= 1 && forward <= numPages && !priority.includes(forward)) {
        priority.push(forward);
      }
      if (backward >= 1 && backward <= numPages && !priority.includes(backward)) {
        priority.push(backward);
      }
    }

    async function processQueue() {
      for (const p of priority) {
        if (cancelled) break;
        if (!renderedSetRef.current.has(p)) {
          await renderPage(p);
          await new Promise((r) => setTimeout(r, 25));
        }
      }
    }

    processQueue();
    return () => {
      cancelled = true;
    };
  }, [activePdfPage, numPages, loadingDoc, fallbackMode, renderPage]);

  // 4. Sync newly rendered PDF page images into PageFlip DOM nodes
  useEffect(() => {
    for (const [key, src] of Object.entries(pageImages)) {
      const pdfNum = Number(key);
      const targetIndices = bookSize.isMobile
        ? [pdfNum * 2 - 1, pdfNum * 2]
        : [pdfNum];
      for (const idx of targetIndices) {
        const node = pageNodesRef.current[idx];
        if (!node) continue;
        const img = node.querySelector<HTMLImageElement>("img[data-page-img]");
        const placeholder = node.querySelector<HTMLElement>(
          "[data-page-placeholder]"
        );
        if (img && img.src !== src) {
          img.src = src;
          img.style.opacity = "1";
        }
        if (placeholder) {
          placeholder.style.display = "none";
        }
      }
    }
  }, [pageImages, bookSize.isMobile]);

  // 5. Compute responsive flipbook dimensions preserving exact PDF aspect ratio
  useEffect(() => {
    if (stage !== "reader") return;

    const updateSize = () => {
      const vp = viewportRef.current;
      const vw = vp ? vp.clientWidth : window.innerWidth;
      const vh = vp ? vp.clientHeight : window.innerHeight;
      const isMobile = window.innerWidth < 768;

      const horizontalPad = isMobile ? 20 : 96;
      const verticalPad = isMobile ? 116 : 120;
      const availW = Math.min(1100, Math.max(260, vw - horizontalPad));
      const availH = Math.max(200, vh - verticalPad);

      const targetRatio = isMobile ? pageRatio / 2 : pageRatio;
      let spreadW = availW;
      let spreadH = spreadW / targetRatio;

      if (spreadH > availH) {
        spreadH = availH;
        spreadW = spreadH * targetRatio;
      }

      setBookSize({
        width: Math.max(220, Math.floor(spreadW)),
        height: Math.max(200, Math.floor(spreadH)),
        isMobile,
      });
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", updateSize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, [stage, pageRatio]);

  // 6. Mount PageFlip imperatively inside bookHostRef (never fights React reconciliation)
  useEffect(() => {
    if (stage !== "reader" || fallbackMode || loadingDoc || !bookHostRef.current) {
      return;
    }

    let destroyed = false;
    let instance: import("page-flip").PageFlip | null = null;
    const host = bookHostRef.current;

    async function mountFlip() {
      try {
        const { PageFlip } = await import("page-flip");
        if (destroyed || !host) return;

        host.innerHTML = "";
        const bookRoot = document.createElement("div");
        host.appendChild(bookRoot);

        const nodes: HTMLDivElement[] = [];
        const newMap: Record<number, HTMLDivElement> = {};

        for (let i = 1; i <= totalFlipPages; i++) {
          const pdfNum = bookSize.isMobile ? Math.ceil(i / 2) : i;
          const isRightHalf = bookSize.isMobile && i % 2 === 0;

          const pageDiv = document.createElement("div");
          pageDiv.style.width = `${bookSize.width}px`;
          pageDiv.style.height = `${bookSize.height}px`;
          pageDiv.style.position = "relative";
          pageDiv.style.overflow = "hidden";
          pageDiv.style.backgroundColor = "#111315";

          const existingSrc = pageImagesRef.current[pdfNum];

          const placeholder = document.createElement("div");
          placeholder.setAttribute("data-page-placeholder", "true");
          placeholder.style.cssText =
            "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#6B7280;font-family:monospace;font-size:12px;letter-spacing:0.1em;";
          placeholder.textContent = `${padPage(i)} / ${padPage(totalFlipPages)}`;
          if (existingSrc) placeholder.style.display = "none";

          const img = document.createElement("img");
          img.setAttribute("data-page-img", String(i));
          img.alt = `QuenoXa Company Profile — Page ${i}`;
          img.draggable = false;
          img.style.cssText = bookSize.isMobile
            ? `position:absolute;top:0;left:${isRightHalf ? "-100%" : "0"};width:200%;max-width:none;height:100%;object-fit:fill;display:block;user-select:none;transition:opacity 0.2s ease;`
            : "width:100%;height:100%;object-fit:contain;display:block;user-select:none;transition:opacity 0.2s ease;";
          if (existingSrc) {
            img.src = existingSrc;
            img.style.opacity = "1";
          } else {
            img.style.opacity = "0";
          }

          const spine = document.createElement("div");
          spine.setAttribute("aria-hidden", "true");
          spine.style.cssText = bookSize.isMobile
            ? `position:absolute;inset-block:0;${isRightHalf ? "left:0" : "right:0"};width:18px;pointer-events:none;background:linear-gradient(to ${isRightHalf ? "right" : "left"},rgba(0,0,0,0.35),transparent);`
            : "position:absolute;inset:0;pointer-events:none;background:linear-gradient(to right,rgba(0,0,0,0.18) 0%,transparent 3%,transparent 46.5%,rgba(0,0,0,0.38) 49.4%,rgba(0,0,0,0.62) 50%,rgba(255,255,255,0.06) 50.2%,rgba(0,0,0,0.38) 50.8%,transparent 53.5%,transparent 97%,rgba(0,0,0,0.18) 100%);";

          pageDiv.appendChild(placeholder);
          pageDiv.appendChild(img);
          pageDiv.appendChild(spine);
          bookRoot.appendChild(pageDiv);

          nodes.push(pageDiv);
          newMap[i] = pageDiv;
        }

        pageNodesRef.current = newMap;

        instance = new PageFlip(bookRoot, {
          width: bookSize.width,
          height: bookSize.height,
          size: "fixed",
          minWidth: 200,
          maxWidth: 1600,
          minHeight: 160,
          maxHeight: 1400,
          drawShadow: true,
          maxShadowOpacity: 0.55,
          showCover: false,
          mobileScrollSupport: false,
          usePortrait: true,
          flippingTime: 700,
          useMouseEvents: true,
          swipeDistance: 30,
          showPageCorners: true,
          startPage: Math.min(
            Math.max(0, currentPageRef.current - 1),
            Math.max(0, totalFlipPages - 1)
          ),
        });

        instance.loadFromHTML(nodes);
        instance.on("flip", (e: { data: number }) => {
          setCurrentPage(e.data + 1);
        });

        pageFlipRef.current = instance;

        if (openingFlipRef.current) {
          openingFlipRef.current = false;
          window.setTimeout(() => {
            if (!destroyed && instance && totalFlipPages > 1) {
              instance.flipNext("bottom");
            }
          }, 260);
        }
      } catch {
        if (!destroyed) {
          setFallbackMode(true);
        }
      }
    }

    mountFlip();

    return () => {
      destroyed = true;
      if (instance) {
        instance.destroy();
      }
      pageFlipRef.current = null;
      pageNodesRef.current = {};
      if (host) {
        host.innerHTML = "";
      }
    };
  }, [stage, bookSize.width, bookSize.height, bookSize.isMobile, fallbackMode, loadingDoc, totalFlipPages]);

  // Navigation helpers
  const goPrev = useCallback(() => {
    pageFlipRef.current?.flipPrev("top");
  }, []);

  const goNext = useCallback(() => {
    pageFlipRef.current?.flipNext("top");
  }, []);

  const goFirst = useCallback(() => {
    pageFlipRef.current?.flip(0, "top");
  }, []);

  const goLast = useCallback(() => {
    pageFlipRef.current?.flip(Math.max(0, totalFlipPages - 1), "top");
  }, [totalFlipPages]);

  // Keyboard navigation
  useEffect(() => {
    if (stage !== "reader" || fallbackMode) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Home") {
        e.preventDefault();
        goFirst();
      } else if (e.key === "End") {
        e.preventDefault();
        goLast();
      } else if (e.key === "Escape" && zoomIndex > 0) {
        setZoomIndex(0);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage, fallbackMode, goPrev, goNext, goFirst, goLast, zoomIndex]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!rootRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await rootRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by browser
    }
  };

  const handleOpenBrochure = () => {
    openingFlipRef.current = true;
    setStage("reader");
  };

  // Intro screen
  if (stage === "intro") {
    return (
      <div
        ref={rootRef}
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#090A0B] px-6 text-white select-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 45% at 50% 42%, rgba(109, 255, 51, 0.10) 0%, rgba(109, 255, 51, 0.02) 48%, transparent 75%)",
          }}
        />

        <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
          <div className="mb-8 inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white px-5 py-3 shadow-2xl shadow-black/60">
            <img
              src="/images/quenoxa-brand-logo.png"
              alt="QuenoXa Global Technologies"
              className="h-9 w-auto object-contain sm:h-11"
              draggable={false}
            />
          </div>

          <p className="font-mono text-xs font-medium tracking-[0.28em] text-[#6DFF33] uppercase">
            Official Digital Edition · {padPage(numPages)} Pages
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            COMPANY PROFILE
          </h1>

          <p className="mt-4 max-w-md text-base text-[#A3A8B0] sm:text-lg">
            &ldquo;Building technology. Empowering tomorrow.&rdquo;
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={handleOpenBrochure}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#6DFF33] px-8 py-4 text-sm font-bold tracking-[0.14em] text-[#090A0B] uppercase shadow-[0_0_32px_rgba(109,255,51,0.35)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#84FF52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6DFF33]"
            >
              OPEN BROCHURE
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </button>
          </div>

          <div className="mt-8 flex items-center gap-5 text-xs text-[#7D838C]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to QUENOXA IDENTITY
            </Link>
            <span aria-hidden="true" className="text-white/15">
              |
            </span>
            <a
              href={pdfUrl}
              download="QuenoXa-Company-Profile.pdf"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#6DFF33]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Fallback native PDF viewer if PDF.js or PageFlip fails
  if (fallbackMode) {
    return (
      <div
        ref={rootRef}
        className="flex h-screen w-full flex-col bg-[#090A0B] text-white"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#6DFF33]/60 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              QUENOXA IDENTITY
            </Link>
            <span className="text-xs font-semibold tracking-wider text-[#6DFF33] uppercase">
              Company Profile
            </span>
          </div>
          <a
            href={pdfUrl}
            download="QuenoXa-Company-Profile.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6DFF33] px-4 py-1.5 text-xs font-bold text-[#090A0B] transition-colors hover:bg-[#84FF52]"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>

        <div className="flex-1 p-3 sm:p-5">
          {errorMessage && (
            <p className="mb-2 text-center text-xs text-[#9CA3AF]">
              Interactive flipbook unavailable ({errorMessage}). Showing standard PDF viewer.
            </p>
          )}
          <iframe
            src={pdfUrl}
            title="QUENOXA Company Profile PDF"
            className="h-full w-full rounded-xl border border-white/10 bg-[#141619]"
          />
        </div>
      </div>
    );
  }

  // 3D Flipbook Reader
  return (
    <div
      ref={rootRef}
      className="relative flex h-screen w-full flex-col overflow-hidden bg-[#090A0B] text-white select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 55% at 50% 48%, rgba(255,255,255,0.04) 0%, rgba(9,10,11,0) 70%)",
        }}
      />

      {/* Top minimal bar */}
      <div className="relative z-20 flex items-center justify-between gap-2 px-3 pt-3 pb-1 sm:px-6">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#141619]/80 px-2.5 py-1.5 text-[11px] font-medium text-[#D1D5DB] backdrop-blur-md transition-colors hover:border-[#6DFF33]/50 hover:text-white sm:px-3 sm:text-xs"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#6DFF33]" />
          <span className="hidden sm:inline">Return to</span> QUENOXA
          <span className="hidden sm:inline"> IDENTITY</span>
        </Link>

        <div className="truncate font-mono text-[11px] tracking-[0.18em] text-[#9CA3AF] uppercase sm:text-xs sm:tracking-[0.2em]">
          Company Profile
        </div>

        <a
          href={pdfUrl}
          download="QuenoXa-Company-Profile.pdf"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#141619]/80 px-2.5 py-1.5 text-xs font-medium text-[#D1D5DB] backdrop-blur-md transition-colors hover:border-[#6DFF33]/60 hover:text-[#6DFF33] sm:px-3"
        >
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Download PDF</span>
        </a>
      </div>

      {/* Main Flipbook Stage */}
      <div
        ref={viewportRef}
        className={`relative z-10 flex flex-1 items-center justify-center ${
          zoom > 1 ? "overflow-auto" : "overflow-hidden"
        } px-2 pb-20 sm:px-6`}
      >
        {loadingDoc && (
          <div className="flex flex-col items-center gap-3 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#6DFF33]" />
            <p className="font-mono text-xs tracking-widest text-[#9CA3AF] uppercase">
              Loading Company Profile...
            </p>
          </div>
        )}

        {/* Clickable Left Edge Arrow (desktop) */}
        {!loadingDoc && currentPage > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous page"
            className="absolute left-3 z-20 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#141619]/85 text-white/80 shadow-lg backdrop-blur-md transition-all hover:border-[#6DFF33]/60 hover:text-[#6DFF33] md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        {/* Imperatively managed Book Container */}
        <div
          className="relative flex items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "center center",
            opacity: loadingDoc ? 0 : 1,
          }}
        >
          <div
            ref={bookHostRef}
            className="rounded-sm shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.07)]"
            style={{
              width: bookSize.width,
              height: bookSize.height,
            }}
          />
        </div>

        {/* Clickable Right Edge Arrow (desktop) */}
        {!loadingDoc && currentPage < totalFlipPages && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next page"
            className="absolute right-3 z-20 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#141619]/85 text-white/80 shadow-lg backdrop-blur-md transition-all hover:border-[#6DFF33]/60 hover:text-[#6DFF33] md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Minimal Floating Reader Toolbar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-2 sm:px-3">
        <div className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-white/12 bg-[#141619]/92 px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:gap-1.5 sm:px-3.5">
          <button
            type="button"
            onClick={goFirst}
            disabled={currentPage <= 1}
            aria-label="First page"
            title="First page"
            className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33] disabled:cursor-not-allowed disabled:opacity-30 sm:inline-flex"
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={goPrev}
            disabled={currentPage <= 1}
            aria-label="Previous page"
            title="Previous page"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="min-w-[56px] px-1 text-center font-mono text-xs font-medium tracking-wider text-white sm:min-w-[64px] sm:px-1.5">
            {padPage(currentPage)}{" "}
            <span className="text-[#6B7280]">/ {padPage(totalFlipPages)}</span>
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={currentPage >= totalFlipPages}
            aria-label="Next page"
            title="Next page"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={goLast}
            disabled={currentPage >= totalFlipPages}
            aria-label="Last page"
            title="Last page"
            className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33] disabled:cursor-not-allowed disabled:opacity-30 sm:inline-flex"
          >
            <ChevronsRight className="h-4 w-4" />
          </button>

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-white/12" />

          <button
            type="button"
            onClick={() => setZoomIndex((z) => Math.max(0, z - 1))}
            disabled={zoomIndex <= 0}
            aria-label="Zoom out"
            title="Zoom out"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <span className="hidden min-w-[40px] text-center font-mono text-[11px] text-[#9CA3AF] sm:inline-block">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() =>
              setZoomIndex((z) => Math.min(ZOOM_STEPS.length - 1, z + 1))
            }
            disabled={zoomIndex >= ZOOM_STEPS.length - 1}
            aria-label="Zoom in"
            title="Zoom in"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33]"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-white/12" />

          <a
            href={pdfUrl}
            download="QuenoXa-Company-Profile.pdf"
            aria-label="Download PDF"
            title="Download PDF"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#6DFF33]"
          >
            <Download className="h-4 w-4" />
          </a>

          <Link
            href="/"
            aria-label="Return to QUENOXA IDENTITY"
            title="Return to QUENOXA IDENTITY"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-[#6DFF33]/12 px-2.5 text-[11px] font-semibold text-[#6DFF33] transition-colors hover:bg-[#6DFF33] hover:text-[#090A0B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Identity</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
