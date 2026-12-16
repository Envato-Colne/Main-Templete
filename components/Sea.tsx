"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, type PointerEvent } from "react";
import type { createSea } from "@/lib/sea";

type SeaScene = ReturnType<typeof createSea>;

const floatClass =
  "absolute left-0 top-0 cursor-grab touch-none select-none rounded-full border border-white/60 bg-white/85 px-6 py-3 font-semibold text-ink opacity-0 shadow-lg backdrop-blur-sm active:cursor-grabbing";

const glassClass =
  "rounded-full border border-white/30 bg-navy/55 px-5 py-2.5 font-medium backdrop-blur-md hover:bg-navy/80";

export default function Sea() {
  const t = useTranslations("notFound");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const homeRef = useRef<HTMLAnchorElement>(null);
  const templatesRef = useRef<HTMLAnchorElement>(null);
  const scene = useRef<SeaScene | null>(null);
  const start = useRef({ x: 0, y: 0, moved: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const home = homeRef.current;
    const templates = templatesRef.current;
    if (!canvas || !home || !templates) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = [home, templates];
    let closed = false;
    let stop = () => {};

    async function open(canvas: HTMLCanvasElement) {
      const { createSea } = await import("@/lib/sea");
      if (closed) return;

      const sea = createSea(canvas, links, still);
      const sizes = new ResizeObserver(() => sea.resize());
      const visible = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) sea.play();
        else sea.pause();
      });
      const keepDrag = (event: TouchEvent) => {
        const box = canvas.getBoundingClientRect();
        const touch = event.touches[0];
        if (sea.isOnDigit(touch.clientX - box.left, touch.clientY - box.top)) {
          event.preventDefault();
        }
      };

      scene.current = sea;
      sizes.observe(canvas);
      visible.observe(canvas);
      canvas.addEventListener("touchstart", keepDrag, { passive: false });

      stop = () => {
        sizes.disconnect();
        visible.disconnect();
        canvas.removeEventListener("touchstart", keepDrag);
        sea.pause();
        sea.close();
      };
    }

    open(canvas).catch((error) => {
      console.error(error);
      links.forEach((link, index) => {
        link.style.opacity = "1";
        link.style.top = "60%";
        link.style.left = index === 0 ? "20%" : "60%";
      });
    });

    return () => {
      closed = true;
      scene.current = null;
      stop();
    };
  }, []);

  function place(event: PointerEvent<HTMLElement>) {
    const box = canvasRef.current!.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  function handleDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0) return;
    const { x, y } = place(event);
    const isCanvas = event.currentTarget === canvasRef.current;
    start.current = { x, y, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
    scene.current?.grab(x, y, isCanvas ? undefined : event.currentTarget);
  }

  function handleMove(event: PointerEvent<HTMLElement>) {
    const { x, y } = place(event);
    if (Math.hypot(x - start.current.x, y - start.current.y) > 6) {
      start.current.moved = true;
    }
    scene.current?.movePointer(x, y);
  }

  function handleUp() {
    scene.current?.release();
  }

  function handleLeave() {
    scene.current?.leavePointer();
  }

  const drag = {
    onPointerDown: handleDown,
    onPointerMove: handleMove,
    onPointerUp: handleUp,
    onPointerCancel: handleUp,
  };

  const floating = {
    ...drag,
    draggable: false,
    className: floatClass,
    onClick: (event: React.MouseEvent) => {
      if (event.detail > 0 && start.current.moved) event.preventDefault();
    },
  };

  return (
    <section
      data-dark
      className="relative h-svh min-h-[660px] overflow-hidden bg-[linear-gradient(#090e34,#1b2870)] text-white"
    >
      <div className="container-page pt-28 text-center lg:pt-32">
        <h1 className="text-3xl font-bold leading-[1.4] sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-[#d3d9f2]">
          <span className="pointer-coarse:hidden">{t("text")}</span>
          <span className="hidden pointer-coarse:inline">{t("textTouch")}</span>
        </p>
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 size-full touch-pan-y"
        onPointerLeave={handleLeave}
        {...drag}
      />

      <Link ref={homeRef} href="/" {...floating}>
        {t("home")}
      </Link>
      <Link ref={templatesRef} href="/templates" {...floating}>
        {t("templates")}
      </Link>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-2.5 p-4 [&>*]:pointer-events-auto">
        <button
          type="button"
          onClick={() => scene.current?.wave()}
          className={glassClass}
        >
          {t("wave")}
        </button>
        <button
          type="button"
          onClick={() => scene.current?.shake(680)}
          className={glassClass}
        >
          {t("shake")}
        </button>
        <label className={`flex items-center gap-3 ${glassClass}`}>
          {t("level")}
          <input
            type="range"
            min={35}
            max={65}
            defaultValue={50}
            onChange={(event) =>
              scene.current?.setLevel(Number(event.target.value) / 100)
            }
            className="w-24 accent-[#8ff0e4] sm:w-32"
          />
        </label>
      </div>
    </section>
  );
}
