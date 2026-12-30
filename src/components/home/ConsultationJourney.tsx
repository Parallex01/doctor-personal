"use client";

import { useCallback, useState } from "react";

import {
  CalendarDays,
  Stethoscope,
  ClipboardCheck,
  HeartPulse,
  RotateCcw,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ConsultationPath from "@/components/animations/ConsultationPath";

const stages = [
  {
    title: "Book a visit",
    icon: CalendarDays,

    description:
      "Choose your preferred consultation type, appointment date and available time through our booking interface.",
  },

  {
    title: "Meet your doctor",
    icon: Stethoscope,

    description:
      "Discuss your health concerns, medical history and symptoms during a personalised consultation.",
  },

  {
    title: "Understand your care plan",
    icon: ClipboardCheck,

    description:
      "Discuss the recommended next steps, appropriate investigations and treatment options with your doctor.",
  },

  {
    title: "Continue your care",
    icon: HeartPulse,

    description:
      "Schedule follow-up consultations when appropriate to review your progress and ongoing healthcare needs.",
  },
];

export default function ConsultationJourney() {
  const [activeStage, setActiveStage] = useState(0);

  const [replayKey, setReplayKey] = useState(0);

  const [completed, setCompleted] = useState(false);

  const handleStageChange = useCallback(
    (stage: number) => {
      setActiveStage(stage);
    },
    []
  );

  const handleComplete = useCallback(() => {
    setCompleted(true);
  }, []);

  function replayAnimation() {
    setActiveStage(0);
    setCompleted(false);

    setReplayKey((value) => value + 1);
  }

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24 lg:py-28">
      <Container>

        {/* Heading */}

        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-[36px] leading-[1.2] tracking-[-0.045em] text-primary-dark sm:text-[46px] lg:text-[54px]">
            From your first visit to better health.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            A connected healthcare experience,
            from scheduling your appointment
            to continuing your care.
          </p>
        </div>

        {/* Desktop animated journey */}

        <div className="mt-12 hidden md:block lg:mt-20">
          <ConsultationPath
            onStageChange={handleStageChange}
            onComplete={handleComplete}
            replayKey={replayKey}
          />

          {/* Active stage information */}

          <div className="mx-auto mt-4 max-w-2xl text-center">
            <h3 className="font-heading text-2xl text-primary-dark">
              {stages[activeStage].title}
            </h3>

            <p className="mx-auto mt-4 min-h-[65px] max-w-lg text-sm leading-[1.9] text-muted">
              {stages[activeStage].description}
            </p>

            <div className="mt-5 flex items-center justify-center gap-3">
              {stages.map((stage, index) => (
                <span
                  key={stage.title}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === activeStage
                      ? "w-10 bg-primary"
                      : index < activeStage
                        ? "w-5 bg-sage"
                        : "w-5 bg-sage-light"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={replayAnimation}
              disabled={!completed}
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-primary disabled:cursor-default disabled:opacity-0"
            >
              <RotateCcw size={14} />

              Replay journey
            </button>
          </div>
        </div>

        {/* Mobile journey */}

        <div className="relative mt-12 md:hidden">
          <div className="absolute bottom-10 left-[31px] top-8 w-px bg-line" />

          <div className="space-y-10">
            {stages.map((stage) => {
              const Icon = stage.icon;

              return (
                <div
                  key={stage.title}
                  className="relative flex items-start gap-5"
                >
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-primary">
                    <Icon
                      size={28}
                      strokeWidth={1.4}
                    />
                  </div>

                  <div className="pt-2">
                    <h3 className="font-heading text-xl text-primary-dark">
                      {stage.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {stage.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Appointment action */}

        <div className="mt-10 text-center lg:mt-12">
          <Button
            href="/appointments"
            size="lg"
          >
            Schedule Your Consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}