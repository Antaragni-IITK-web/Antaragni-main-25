"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStore } from "@repo/store";

gsap.registerPlugin(ScrollTrigger);

export function useLenisScroll() {
	const lenis = useStore((state) => state.lenis);

	useEffect(() => {
		if (!lenis) return;

		ScrollTrigger.scrollerProxy(document.body, {
			scrollTop(value) {
				if (value !== undefined) {
					lenis.scrollTo(value, {duration: 0, immediate: true});
				}
				return lenis.scroll;
			},
			getBoundingClientRect() {
				return {
					top: 0,
					left: 0,
					width: window.innerWidth,
					height: window.innerHeight,
				};
			},
			pinType: document.body.style.transform ? "transform" : "fixed",
		});

		const onScroll = () => ScrollTrigger.update();
		lenis.on("scroll", onScroll);

		let rafId: number;
		const raf = (time: number) => {
			lenis.raf(time);
			rafId = requestAnimationFrame(raf);
		};
		rafId = requestAnimationFrame(raf);

		ScrollTrigger.refresh();
		ScrollTrigger.update()

		return () => {
			cancelAnimationFrame(rafId);
			lenis.off("scroll", onScroll);
			ScrollTrigger.getAll().forEach(trigger => trigger.kill());
		};
	}, [lenis]);
}
