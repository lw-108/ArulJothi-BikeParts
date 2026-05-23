"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
	const videoRef = useRef<HTMLVideoElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isReducedMotion, setIsReducedMotion] = useState(false);
	const [videoError, setVideoError] = useState(false);
	const [scrollProgress, setScrollProgress] = useState(0);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

	useEffect(() => {
		console.log("HeroSection mounted, initializing ScrollTrigger");
		const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		setIsReducedMotion(mediaQuery.matches);

		const video = videoRef.current;
		const container = containerRef.current;

		if (!video || !container) {
			console.log("Video or container ref not found");
			return;
		}

		console.log("Video and container refs found");

		let scrollTrigger: ScrollTrigger | null = null;

		const handleVideoError = () => {
			console.log("Video error occurred");
			setVideoError(true);
			setIsLoading(false);
		};

		const handleLoadedMetadata = () => {
			console.log("Video metadata loaded, duration:", video.duration);
			
			if (isReducedMotion && isFinite(video.duration)) {
				video.currentTime = video.duration;
				video.pause();
				setIsLoading(false);
				return;
			}

			setIsLoading(false);

			// Initialize ScrollTrigger regardless of video loading
			// This ensures the scroll interaction works even without video
			console.log("Creating ScrollTrigger");
			const startValue = isMobile ? "top 50%" : "center 60%";
			const endValue = isMobile ? "120% top" : "bottom top";
			scrollTrigger = ScrollTrigger.create({
				trigger: container,
				start: startValue,
				end: endValue,
				scrub: 1.5,
				pin: true,
				onUpdate: (self: any) => {
					console.log("ScrollTrigger update, progress:", self.progress);
					setScrollProgress(self.progress);
					
					// Only scrub video if it has valid duration
					if (isFinite(video.duration) && video.duration > 0) {
						const duration = video.duration;
						const currentTime = self.progress * duration;
						
						if (isFinite(currentTime)) {
							if (typeof (video as any).requestVideoFrameCallback === "function") {
								(video as any).requestVideoFrameCallback(() => {
									if (isFinite(currentTime)) {
										video.currentTime = currentTime;
									}
								});
							} else {
								video.currentTime = currentTime;
							}
						}
					}
				},
				onEnter: () => {
					console.log("ScrollTrigger onEnter");
					if (isFinite(video.duration)) {
						video.play().catch(() => {});
					}
				},
				onLeave: () => {
					console.log("ScrollTrigger onLeave");
					video.pause();
				},
				onEnterBack: () => {
					console.log("ScrollTrigger onEnterBack");
					if (isFinite(video.duration)) {
						video.play().catch(() => {});
					}
				},
				onLeaveBack: () => {
					console.log("ScrollTrigger onLeaveBack");
					video.pause();
				},
			});
			console.log("ScrollTrigger created successfully");
		};

		video.addEventListener("loadedmetadata", handleLoadedMetadata);
		video.addEventListener("error", handleVideoError);

		video.load();

		return () => {
			console.log("Cleaning up ScrollTrigger");
			if (scrollTrigger) {
				scrollTrigger.kill();
			}
			video.removeEventListener("loadedmetadata", handleLoadedMetadata);
			video.removeEventListener("error", handleVideoError);
			ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
		};
	}, [isReducedMotion]);

	return (
		<section ref={containerRef} className="relative h-[400vh]">
			<div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-background">
				{isLoading && !videoError && (
					<div className="absolute inset-0 flex items-center justify-center bg-background z-20">
						<div className="flex flex-col items-center gap-4">
							<div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
							<p className="text-sm font-medium text-muted-foreground">Loading Experience...</p>
						</div>
					</div>
				)}
				
				{videoError ? (
					<div className="absolute inset-0 flex items-center justify-center bg-background z-10">
						<div className="flex flex-col items-center gap-4 text-center px-4">
							<p className="text-muted-foreground">Video not found. Please add apex-explode.mp4 and apex-explode.webm to the public folder.</p>
							<div className="mt-4 p-4 bg-muted rounded-lg">
								<p className="text-xs text-muted-foreground">Scroll progress: {(scrollProgress * 100).toFixed(0)}%</p>
								<p className="text-xs text-muted-foreground">ScrollTrigger is working - video files just need to be added</p>
							</div>
						</div>
					</div>
				) : (
					<video
						ref={videoRef}
						className="h-full w-full object-contain"
						playsInline
						muted
						preload="auto"
					>
						<source src="/apex-explode.mp4" type="video/mp4" />
						<source src="/apex-explode.webm" type="video/webm" />
						Your browser does not support the video tag.
					</video>
				)}

				<div className="absolute inset-0 pointer-events-none">
					<div className="absolute inset-0 flex items-center justify-center">
						<h1 ref={titleRef} className="text-center text-5xl font-bold tracking-tight text-primary md:text-7xl lg:text-8xl">
							APEX X. Pure Performance.
						</h1>
					</div>

					<div className="absolute inset-0 flex items-center justify-start px-8 md:px-16">
						<h2 className="max-w-md text-left text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
							Precision Engineering.
						</h2>
					</div>

					<div className="absolute inset-0 flex items-center justify-end px-8 md:px-16">
						<h2 className="max-w-md text-right text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
							Titanium & Carbon Fiber.
						</h2>
					</div>

					<div className="absolute inset-0 flex items-center justify-center">
						<div className="flex flex-col items-center gap-6">
							<h2 className="text-center text-5xl font-bold tracking-tight text-primary md:text-7xl lg:text-8xl">
								Ride Without Limits.
							</h2>
							<button className="rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-lg">
								Experience APEX X
							</button>
						</div>
					</div>
				</div>

				{/* Debug scroll progress indicator */}
				<div className="fixed bottom-4 right-4 z-50 bg-background/90 backdrop-blur-sm border rounded-lg p-2 text-xs">
					Scroll: {(scrollProgress * 100).toFixed(0)}%
				</div>
			</div>
		</section>
	);
}
