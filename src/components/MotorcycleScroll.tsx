import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

export function MotorcycleScroll() {
	const containerRef = useRef<HTMLDivElement>(null);
	const videoRef = useRef<HTMLVideoElement>(null);
	const loadingRef = useRef<HTMLDivElement>(null);
	
	// Refs for text elements
	const text1Ref = useRef<HTMLDivElement>(null);
	const text2Ref = useRef<HTMLDivElement>(null);
	const text3Ref = useRef<HTMLDivElement>(null);
	const text4Ref = useRef<HTMLDivElement>(null);

	const [isLoading, setIsLoading] = useState(true);
	const [isReducedMotion, setIsReducedMotion] = useState(false);
	const [performanceTier, setPerformanceTier] = useState<"high" | "low">("high");
	const [progressPercent, setProgressPercent] = useState(0);
	
	const isMobile = useMediaQuery({ maxWidth: 767 });
	
	useGSAP(() => {
        // Detect reduced motion preference
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        setIsReducedMotion(mediaQuery.matches);

        // Performance evaluation for low-end devices
        const checkPerformance = () => {
            const cores = navigator.hardwareConcurrency || 4;
            const mobileDetect = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                navigator.userAgent
            );
            // If mobile or has less than 4 CPU cores, classify as low performance tier
            if (mobileDetect || cores < 4) {
                setPerformanceTier("low");
            }
        };
        checkPerformance();

        const video = videoRef.current;
        const container = containerRef.current;
        if (!video || !container) return;

        // If user prefers reduced motion, jump directly to final frame and exit animations
        if (mediaQuery.matches) {
            const setVideoToEnd = () => {
                if (isFinite(video.duration)) {
                    video.currentTime = video.duration;
                }
            };
            if (isFinite(video.duration)) {
                setVideoToEnd();
            } else {
                video.addEventListener("loadedmetadata", setVideoToEnd, { once: true });
            }
            setIsLoading(false);
            return;
        }

        // Force video preload
        video.load();

        // Handle video metadata/canplay loading states
        const handleLoadedMetadata = () => {
            if (isFinite(video.duration)) {
                // Initialize playhead at 0 and start playback
                video.currentTime = 0;
                video.play().catch(() => {});
            }
        };
        const handleCanPlay = () => {
            setIsLoading(false);
        };
        video.addEventListener("loadedmetadata", handleLoadedMetadata);
        video.addEventListener("canplay", handleCanPlay);
        if (video.readyState >= 1) {
            handleLoadedMetadata();
        }
        if (video.readyState >= 3) {
            handleCanPlay();
        }

        // ----------------------------------------------------
        // 1. DECODER-SAFE THROTTLED VIDEO SCRUBBING (Low-End Optimized)
        // ----------------------------------------------------
        let animationFrameId: number;
        let lastAppliedProgress = -1;
        const targetProgressRef = { current: 0 };
        const updateVideoPlayhead = () => {
            const currentTarget = targetProgressRef.current;
            if (video && !video.seeking && currentTarget !== lastAppliedProgress) {
                const duration = isFinite(video.duration) && video.duration > 0 ? video.duration : 10;
                video.currentTime = currentTarget * duration;
                lastAppliedProgress = currentTarget;
            }
            animationFrameId = requestAnimationFrame(updateVideoPlayhead);
        };
        animationFrameId = requestAnimationFrame(updateVideoPlayhead);

        // ----------------------------------------------------
        // 2. GSAP SCROLLTRIGGER FOR TEXT & SCRUB MAPPING
        // ----------------------------------------------------
        const startValue = isMobile ? "top 50%" : "center 60%";
        const endValue = isMobile ? "120% top" : "bottom top";
        const scrollTriggerInstance = ScrollTrigger.create({
            trigger: container,
            start: startValue,
            end: endValue,
            scrub: performanceTier === "low" ? true : 1.2,
            pin: true,
            onUpdate: (self) => {
                const progress = self.progress;
                targetProgressRef.current = progress;
                if (video && isFinite(video.duration) && !video.seeking) {
                    video.currentTime = progress * video.duration;
                }
                setProgressPercent(Math.round(progress * 100));
            },
        });

        // Animate narrative text overlays in sync with scroll (unchanged)
        const ctx = gsap.context(() => {
            // Title 1: "APEX X. Pure Performance." (0% - 25%)
            gsap.fromTo(
                text1Ref.current,
                { opacity: 1, y: 0 },
                {
                    opacity: 0,
                    y: -30,
                    ease: "power1.inOut",
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: "15% top",
                        scrub: true,
                    },
                }
            );

            // Title 2: "Precision Engineering." (25% - 50%)
            gsap.fromTo(
                text2Ref.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    ease: "power1.inOut",
                    scrollTrigger: {
                        trigger: container,
                        start: "18% top",
                        end: "28% top",
                        scrub: true,
                    },
                }
            );
            gsap.to(text2Ref.current, {
                opacity: 0,
                y: -30,
                ease: "power1.inOut",
                scrollTrigger: {
                    trigger: container,
                    start: "38% top",
                    end: "48% top",
                    scrub: true,
                },
            });

            // Title 3: "Titanium & Carbon Fiber." (50% - 75%)
            gsap.fromTo(
                text3Ref.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    ease: "power1.inOut",
                    scrollTrigger: {
                        trigger: container,
                        start: "48% top",
                        end: "58% top",
                        scrub: true,
                    },
                }
            );
            gsap.to(text3Ref.current, {
                opacity: 0,
                y: -30,
                ease: "power1.inOut",
                scrollTrigger: {
                    trigger: container,
                    start: "68% top",
                    end: "78% top",
                    scrub: true,
                },
            });

            // Title 4 & CTA: "Ride Without Limits." (75% - 100%)
            gsap.fromTo(
                text4Ref.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: container,
                        start: "75% top",
                        end: "88% top",
                        scrub: true,
                    },
                }
            );
        }, container);

        return () => {
            ctx.revert();
            scrollTriggerInstance.kill();
            cancelAnimationFrame(animationFrameId);
            video.removeEventListener("loadedmetadata", handleLoadedMetadata);
            video.removeEventListener("canplay", handleCanPlay);
        };
    }, [performanceTier, isMobile]);

	return (
		<section ref={containerRef} className="relative h-[400vh] bg-[#FAFAFA]" id="scrollytelling-experience">
			{/* Sticky Viewport */}
			<div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
				
				{/* 1. Loading Overlay */}
				{isLoading && !isReducedMotion && (
					<div 
						ref={loadingRef}
						className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAFAFA] z-40 transition-opacity duration-700 ease-out"
					>
						<div className="flex flex-col items-center gap-6 max-w-sm px-6 text-center">
							<div className="relative h-16 w-16 flex items-center justify-center">
								{/* Outer pulsing ring */}
								<div className="absolute inset-0 rounded-full border border-[#FF3B00] animate-ping opacity-25" />
								{/* Core spinning indicator */}
								<div className="h-10 w-10 animate-spin rounded-full border-2 border-[#FF3B00] border-t-transparent" />
							</div>
							<div className="space-y-1">
								<p className="text-xs uppercase tracking-widest text-[#FF3B00] font-bold">Configuring APEX X</p>
								<p className="text-sm font-medium text-[#666666]">Preloading precision mechanics...</p>
							</div>
						</div>
					</div>
				)}

				{/* 2. Responsive Sticky Video Element */}
				<video
					ref={videoRef}
					className="h-full w-full object-contain pointer-events-none z-10 max-h-[85vh] md:max-h-[90vh]"
					playsInline
					muted
					preload="auto"
				>
					<source src="/apex-explode.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>

				{/* 3. Narrative Text Overlays (Floating UI) */}
				<div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center px-6 md:px-12">
					
					{/* Story Beat 1: Intro (0-25% scroll) */}
					<div ref={text1Ref} className="absolute flex flex-col items-center text-center max-w-4xl opacity-1">
						<span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-[#FF3B00] mb-3">APEX X DESIGN</span>
						<h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-[#111111] leading-none">
							Pure <span className="text-[#FF3B00]">Performance</span>
						</h1>
						<p className="mt-4 text-sm md:text-lg text-[#666666] max-w-md font-medium tracking-normal">
							Experience engineering uncompromised. Scroll to dismantle.
						</p>
					</div>

					{/* Story Beat 2: Left Beat (25-50% scroll) */}
					<div ref={text2Ref} className="absolute left-6 md:left-24 max-w-md md:max-w-xl opacity-0">
						<span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-[#FF3B00] block mb-3">01 / DYNAMICS</span>
						<h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#111111] leading-none mb-4">
							Precision<br />Engineering
						</h2>
						<p className="text-sm md:text-base text-[#666666] leading-relaxed font-medium tracking-normal">
							Every screw, link, and cylinder calibrated to absolute tolerances. 
							Watch as the chassis detaches, exposing the core power cell.
						</p>
					</div>

					{/* Story Beat 3: Right Beat (50-75% scroll) */}
					<div ref={text3Ref} className="absolute right-6 md:right-24 max-w-md md:max-w-xl text-right opacity-0">
						<span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-[#FF3B00] block mb-3">02 / MATERIALS</span>
						<h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#111111] leading-none mb-4">
							Titanium &<br />Carbon Fiber
						</h2>
						<p className="text-sm md:text-base text-[#666666] leading-relaxed font-medium tracking-normal ml-auto">
							Ultra-light alloys meet carbon-weave structural loops. 
							Achieving the ultimate strength-to-weight ratio in motorcycle history.
						</p>
					</div>

					{/* Story Beat 4: Finale & CTA (75-100% scroll) */}
					<div ref={text4Ref} className="absolute flex flex-col items-center text-center max-w-2xl opacity-0">
						<span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-[#FF3B00] mb-3">03 / HARMONY</span>
						<h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[#111111] leading-none mb-4">
							Ride Without <span className="text-[#FF3B00]">Limits</span>
						</h2>
						<p className="text-sm md:text-base text-[#666666] max-w-md font-medium tracking-normal mb-8 leading-relaxed">
							Reassembled and ready. Re-engineered from the inside out to redefine control and speed.
						</p>
						<a 
							href="#reserve-section" 
							className="pointer-events-auto rounded-full bg-[#FF3B00] px-8 py-4 text-xs md:text-sm uppercase tracking-widest font-black text-[#FFFFFF] shadow-lg shadow-[#FF3B00]/20 transition-all duration-300 hover:bg-[#111111] hover:scale-105 hover:shadow-[#111111]/25"
						>
							Reserve APEX X
						</a>
					</div>

				</div>

				{/* 4. Scroll Progress Indicator (Bottom Left) */}
				<div className="absolute bottom-8 left-8 z-30 hidden md:flex items-center gap-4 pointer-events-none">
					<div className="h-[2px] w-24 bg-[#E5E5E5] relative overflow-hidden">
						<div 
							className="absolute top-0 left-0 h-full bg-[#FF3B00] transition-transform duration-200"
							style={{ width: `${progressPercent}%` }}
						/>
					</div>
					<span className="text-[10px] uppercase tracking-widest font-bold text-[#FF3B00] w-12">
						{String(progressPercent).padStart(3, "0")}%
					</span>
				</div>

				{/* Performance indicator (for debug/dev showcase, optionally styled beautifully) */}
				<div className="absolute bottom-8 right-8 z-30 hidden md:flex items-center gap-2 pointer-events-none">
					<div className={`h-1.5 w-1.5 rounded-full ${performanceTier === "high" ? "bg-emerald-500" : "bg-amber-500"}`} />
					<span className="text-[9px] uppercase tracking-widest font-bold text-[#666666]">
						{performanceTier === "high" ? "Decoder Standard Mode" : "Decoder Optimized Mode"}
					</span>
				</div>

			</div>
		</section>
	);
}
