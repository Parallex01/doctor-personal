"use client";

import { useRef } from "react";
import gsap from "gsap";

import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ConsultationPathProps {
  onStageChange: (stage: number) => void;
  onComplete: () => void;
  replayKey: number;
}

export default function ConsultationPath({
  onStageChange,
  onComplete,
  replayKey,
}: ConsultationPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const paths =
        container.querySelectorAll<SVGPathElement>(
          ".journey-segment"
        );

      const illustrations =
        container.querySelectorAll<SVGGElement>(
          ".journey-illustration"
        );

      const nodes =
        container.querySelectorAll<SVGCircleElement>(
          ".journey-node"
        );

      const labels =
        container.querySelectorAll<SVGGElement>(
          ".journey-label"
        );

      const drawingElements =
        container.querySelectorAll<SVGGeometryElement>(
          ".drawing-stroke"
        );

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) {
        onStageChange(3);
        onComplete();
        return;
      }

      paths.forEach((path) => {
        const length = path.getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      drawingElements.forEach((element) => {
        const length = element.getTotalLength();

        gsap.set(element, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      gsap.set(illustrations, {
        opacity: 0,
      });

      gsap.set(nodes, {
        scale: 0.5,
        transformOrigin: "center",
        opacity: 0,
      });

      gsap.set(labels, {
        opacity: 0.35,
      });

      const timeline = gsap.timeline({
        paused: true,
        onComplete,
      });

      illustrations.forEach((illustration, index) => {
        const strokes =
          illustration.querySelectorAll(
            ".drawing-stroke"
          );

        if (index > 0) {
          timeline.to(paths[index - 1], {
            strokeDashoffset: 0,
            duration: 1.15,
            ease: "power1.inOut",
          });
        }

        timeline
          .call(() => onStageChange(index))
          .to(nodes[index], {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: "back.out(1.7)",
          })
          .to(
            illustrations[index],
            {
              opacity: 1,
              duration: 0.15,
            },
            "<"
          )
          .to(
            strokes,
            {
              strokeDashoffset: 0,
              duration: 0.7,
              stagger: 0.045,
              ease: "power1.inOut",
            },
            "<"
          )
          .to(
            labels[index],
            {
              opacity: 1,
              duration: 0.3,
            },
            "<"
          )
          .to({}, { duration: 0.65 });
      });

      if (replayKey > 0) {
        timeline.play();
      } else {
        ScrollTrigger.create({
          trigger: container,
          start: "top 85%",
          once: true,
          onEnter: () => timeline.play(),
        });
      }
    },
    {
      scope: containerRef,
      dependencies: [replayKey],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className="w-full"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 340"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full overflow-visible"
        fill="none"
      >
        {/* Background connecting path */}

        <g
          stroke="#D5E2D9"
          strokeWidth="2"
          strokeDasharray="5 9"
          strokeLinecap="round"
        >
          <path d="M120 220 C220 220 340 270 440 220" />

          <path d="M440 220 C540 170 660 170 760 220" />

          <path d="M760 220 C860 270 980 220 1080 220" />
        </g>

        {/* Animated connecting path */}

        <g
          stroke="#294C42"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path
            className="journey-segment"
            d="M120 220 C220 220 340 270 440 220"
          />

          <path
            className="journey-segment"
            d="M440 220 C540 170 660 170 760 220"
          />

          <path
            className="journey-segment"
            d="M760 220 C860 270 980 220 1080 220"
          />
        </g>

        {/* Stage 1: Appointment calendar */}

        <g
          className="journey-illustration"
          transform="translate(60 35)"
          stroke="#294C42"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect
            className="drawing-stroke"
            x="8"
            y="20"
            width="104"
            height="115"
            rx="12"
          />

          <path
            className="drawing-stroke"
            d="M8 50 H112"
          />

          <path
            className="drawing-stroke"
            d="M32 8 V34 M88 8 V34"
          />

          <path
            className="drawing-stroke"
            d="M27 68 H37 M55 68 H65 M83 68 H93"
          />

          <path
            className="drawing-stroke"
            d="M27 88 H37 M55 88 H65 M83 88 H93"
          />

          <path
            className="drawing-stroke"
            d="M27 108 H37 M55 108 H65"
          />

          <circle
            className="drawing-stroke"
            cx="88"
            cy="108"
            r="12"
            fill="#E7EEE9"
          />

          <path
            className="drawing-stroke"
            d="M82 108 L87 113 L95 103"
          />
        </g>

        {/* Stage 2: Stethoscope */}

        <g
          className="journey-illustration"
          transform="translate(375 30)"
          stroke="#294C42"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="drawing-stroke"
            d="M20 16 V55 C20 99 84 99 84 55 V16"
          />

          <path
            className="drawing-stroke"
            d="M13 16 H27 M77 16 H91"
          />

          <path
            className="drawing-stroke"
            d="M52 88 V110 C52 151 116 151 116 110 V78"
          />

          <circle
            className="drawing-stroke"
            cx="116"
            cy="65"
            r="14"
            fill="#E7EEE9"
          />

          <circle
            className="drawing-stroke"
            cx="116"
            cy="65"
            r="6"
          />
        </g>

        {/* Stage 3: Care plan */}

        <g
          className="journey-illustration"
          transform="translate(700 28)"
          stroke="#294C42"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect
            className="drawing-stroke"
            x="12"
            y="20"
            width="96"
            height="130"
            rx="10"
          />

          <rect
            className="drawing-stroke"
            x="37"
            y="9"
            width="46"
            height="23"
            rx="5"
            fill="#E7EEE9"
          />

          <path
            className="drawing-stroke"
            d="M29 53 L34 58 L42 48 M53 53 H88"
          />

          <path
            className="drawing-stroke"
            d="M29 77 L34 82 L42 72 M53 77 H88"
          />

          <path
            className="drawing-stroke"
            d="M29 101 L34 106 L42 96 M53 101 H88"
          />

          <path
            className="drawing-stroke"
            d="M29 125 H70"
          />
        </g>

        {/* Stage 4: Continued care */}

        <g
          className="journey-illustration"
          transform="translate(1010 38)"
          stroke="#294C42"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="drawing-stroke"
            d="M70 137
               C48 116 9 91 9 53
               C9 15 49 4 70 39
               C91 4 131 15 131 53
               C131 91 92 116 70 137 Z"
          />

          <path
            className="drawing-stroke"
            d="M10 75 H43 L56 52 L73 98 L87 75 H130"
          />
        </g>

        {/* Stage nodes */}

        {[120, 440, 760, 1080].map((x) => (
          <g key={x}>
            <circle
              cx={x}
              cy="220"
              r="10"
              fill="#E7EEE9"
            />

            <circle
              className="journey-node"
              cx={x}
              cy="220"
              r="6"
              fill="#294C42"
            />
          </g>
        ))}

        {/* Stage labels */}

        {[
          {
            x: 120,
            title: "Book a visit",
            subtitle: "Choose your preferred time",
          },
          {
            x: 440,
            title: "Consultation",
            subtitle: "Discuss your health concerns",
          },
          {
            x: 760,
            title: "Care plan",
            subtitle: "Understand the next steps",
          },
          {
            x: 1080,
            title: "Follow-up",
            subtitle: "Review your progress",
          },
        ].map((stage) => (
          <g
            key={stage.title}
            className="journey-label"
            textAnchor="middle"
          >
            <text
              x={stage.x}
              y="270"
              fill="#294C42"
              fontSize="21"
              fontWeight="600"
            >
              {stage.title}
            </text>

            <text
              x={stage.x}
              y="297"
              fill="#66736D"
              fontSize="13"
            >
              {stage.subtitle}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}