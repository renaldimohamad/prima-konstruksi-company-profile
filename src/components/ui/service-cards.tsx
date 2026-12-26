"use client";

import { ArrowLeft, ArrowRight, Building2, Check, Factory, Settings, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, TransitionEvent as ReactTransitionEvent } from "react";
import type { Service } from "@/types/content";

interface ServiceCardsProps {
  services: readonly Service[];
}

interface ServiceCardProps {
  service: Service;
  index: number;
  Icon: LucideIcon;
  interactive?: boolean;
  className?: string;
}

interface PointerSession {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastAt: number;
  horizontalIntent: boolean;
}

const serviceIcons: readonly LucideIcon[] = [Building2, Factory, Settings, Wrench];
const serviceCardTransition = "transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 280ms ease";

function ServiceCard({ service, index, Icon, interactive = true, className }: ServiceCardProps) {
  const featured = service.visualVariant === "featured";
  const tone = featured
    ? "relative flex h-full flex-col overflow-hidden rounded-[var(--radius-feature)] border border-brand-dark bg-brand-dark p-5 text-brand-white shadow-[0_16px_34px_rgba(24,24,36,0.13)] sm:p-6 lg:-translate-y-2"
    : "relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-brand-dark/10 bg-brand-white p-5 text-brand-dark sm:p-6";
  const mutedTone = featured ? "text-brand-white/70" : "text-brand-dark/65";

  return (
    <article
      aria-hidden={interactive ? undefined : true}
      className={className ? `${tone} ${className}` : tone}
    >
      {featured ? <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand-orange" /> : null}
      <div className="flex items-center justify-between gap-4">
        <span className={featured ? "inline-flex h-10 w-10 items-center justify-center bg-brand-white/10 text-brand-orange" : "inline-flex h-10 w-10 items-center justify-center bg-brand-dark/[0.045] text-brand-orange"}>
          <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
        </span>
        <span className={featured ? "type-ui font-semibold tabular-nums text-brand-white/55" : "type-ui font-semibold tabular-nums text-brand-dark/40"}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {service.demoLabel ? (
        <p className={featured ? "type-ui mt-4 font-semibold uppercase tracking-[0.08em] text-brand-orange" : "type-ui mt-4 font-semibold uppercase tracking-[0.08em] text-brand-dark/45"}>
          {service.demoLabel}
        </p>
      ) : null}
      <h3 className="type-subheading mt-2 uppercase">{service.title}</h3>
      {service.description ? (
        <p className={`type-body mt-2 line-clamp-3 ${mutedTone}`}>{service.description}</p>
      ) : null}

      <a
        className={featured
          ? "type-ui mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-brand-orange px-4 py-2 font-bold text-brand-dark transition-[filter] hover:brightness-95"
          : "type-ui mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-brand-dark/15 px-4 py-2 font-bold text-brand-dark transition-colors hover:border-brand-orange hover:text-brand-dark"
        }
        href="#contact"
        tabIndex={interactive ? undefined : -1}
      >
        Discuss this service
        <ArrowRight aria-hidden="true" size={15} />
      </a>

      {service.scope && service.scope.length > 0 ? (
        <ul className={featured ? "mt-5 flex-1 space-y-2.5 border-t border-brand-white/15 pt-4" : "mt-5 flex-1 space-y-2.5 border-t border-brand-dark/10 pt-4"}>
          {service.scope.map((item) => (
            <li className={`type-ui flex items-start gap-2.5 ${mutedTone}`} key={item}>
              <Check aria-hidden="true" className="mt-0.5 shrink-0 text-brand-orange" size={15} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function ServiceCards({ services }: ServiceCardsProps) {
  const [orderedIds, setOrderedIds] = useState(() => services.map((service) => service.id));
  const [swipePhase, setSwipePhase] = useState<"idle" | "dragging" | "exiting" | "resetting">("idle");
  const [dragOffset, setDragOffset] = useState(0);
  const [exitDirection, setExitDirection] = useState<-1 | 0 | 1>(0);
  const [resettingServiceId, setResettingServiceId] = useState<string | null>(null);
  const pointerSessionRef = useRef<PointerSession | null>(null);
  const exitingServiceIdRef = useRef<string | null>(null);
  const suppressClickRef = useRef(false);
  const servicesById = new Map(services.map((service) => [service.id, service]));
  const originalIndexById = new Map(services.map((service, index) => [service.id, index]));
  const orderedServices = orderedIds
    .map((id) => servicesById.get(id))
    .filter((service): service is Service => service !== undefined);
  const activeService = orderedServices[0];


  const finishExit = useCallback((serviceId: string) => {
    if (exitingServiceIdRef.current !== serviceId) return;

    exitingServiceIdRef.current = null;
    setOrderedIds((current) => current[0] === serviceId && current.length > 1
      ? [...current.slice(1), serviceId]
      : current);
    setDragOffset(0);
    setExitDirection(0);
    setResettingServiceId(serviceId);
    setSwipePhase("resetting");
  }, []);

  useEffect(() => {
    if (swipePhase !== "exiting" || !orderedIds[0]) return;
    const timeoutId = window.setTimeout(() => finishExit(orderedIds[0]), 420);
    return () => window.clearTimeout(timeoutId);
  }, [finishExit, orderedIds, swipePhase]);

  useEffect(() => {
    if (swipePhase !== "resetting") return;
    const frameId = window.requestAnimationFrame(() => {
      setResettingServiceId(null);
      setSwipePhase("idle");
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [swipePhase]);

  const beginExit = useCallback((serviceId: string, direction: -1 | 1) => {
    if (exitingServiceIdRef.current) return;
    exitingServiceIdRef.current = serviceId;
    setExitDirection(direction);
    setSwipePhase("exiting");
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (swipePhase !== "idle" || exitingServiceIdRef.current || !event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    pointerSessionRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastAt: event.timeStamp,
      horizontalIntent: false,
    };
    suppressClickRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    setSwipePhase("dragging");
    setDragOffset(0);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const session = pointerSessionRef.current;
    if (!session || session.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - session.startX;
    const deltaY = event.clientY - session.startY;
    if (!session.horizontalIntent && Math.abs(deltaY) > 10 && Math.abs(deltaY) > Math.abs(deltaX)) {
      pointerSessionRef.current = null;
      setDragOffset(0);
      setSwipePhase("idle");
      return;
    }

    if (!session.horizontalIntent && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
      session.horizontalIntent = true;
    }
    if (session.horizontalIntent) {
      setDragOffset(deltaX);
      suppressClickRef.current = true;
    }
    session.lastX = event.clientX;
    session.lastAt = event.timeStamp;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>, serviceId: string) => {
    const session = pointerSessionRef.current;
    if (session?.pointerId !== event.pointerId) return;
    pointerSessionRef.current = null;
    if (session.horizontalIntent) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 250);
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const deltaX = event.clientX - session.startX;
    const elapsed = Math.max(1, event.timeStamp - session.lastAt);
    const velocity = (event.clientX - session.lastX) / elapsed;
    const passedDistance = Math.abs(deltaX) >= 72;
    const passedVelocity = Math.abs(deltaX) >= 32 && Math.abs(velocity) >= 0.55;

    if (session.horizontalIntent && (passedDistance || passedVelocity)) {
      setDragOffset(deltaX);
      beginExit(serviceId, deltaX < 0 ? -1 : 1);
      return;
    }

    setDragOffset(0);
    setSwipePhase("idle");
  };

  const handlePointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerSessionRef.current?.pointerId !== event.pointerId) return;
    pointerSessionRef.current = null;
    setDragOffset(0);
    setSwipePhase("idle");
  };

  const handleCardClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const handleTransitionEnd = (event: ReactTransitionEvent<HTMLDivElement>, serviceId: string) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (swipePhase === "exiting") finishExit(serviceId);
  };

  if (services.length === 0) return null;

  return (
    <>
      <div className="hidden items-stretch gap-5 lg:grid lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = serviceIcons[index % serviceIcons.length];
          return (
            <div className="h-full" data-aos="fade-up" key={service.id}>
              <ServiceCard
                Icon={Icon}
                index={index}
                service={service}
              />
            </div>
          );
        })}
      </div>

      {activeService ? (
        <div aria-label="Swipe left or right to rotate service cards" className="mx-auto max-w-[36rem] lg:hidden" data-aos="fade-up" role="region">
          <div className="grid w-full touch-pan-y [grid-template-areas:'service-stack']">
            {orderedServices.map((service, stackIndex) => {
              const Icon = serviceIcons[(originalIndexById.get(service.id) ?? stackIndex) % serviceIcons.length];
              const isFront = stackIndex === 0;
              const isExiting = isFront && swipePhase === "exiting";
              const transform = isFront
                ? isExiting
                  ? `translate3d(${exitDirection * 120}vw, 0, 0) rotate(${exitDirection * 9}deg) scale(0.94)`
                  : `translate3d(${dragOffset}px, 0, 0) rotate(${Math.max(-5, Math.min(5, dragOffset * 0.045))}deg) scale(1)`
                : `translate3d(${stackIndex * 12}px, ${stackIndex * 4}px, 0) rotate(0deg) scale(${1 - stackIndex * 0.035})`;
              const isResetting = service.id === resettingServiceId;

              return (
                <div
                  aria-hidden={isFront ? undefined : true}
                  aria-label={isFront ? `${service.title}, front service card` : undefined}
                  className="col-start-1 row-start-1 mr-8 min-h-[27rem] touch-pan-y select-none [transform-origin:center_top]"
                  key={service.id}
                  onClickCapture={isFront ? handleCardClickCapture : undefined}
                  onPointerCancel={isFront ? handlePointerCancel : undefined}
                  onPointerDown={isFront ? handlePointerDown : undefined}
                  onPointerMove={isFront ? handlePointerMove : undefined}
                  onPointerUp={isFront ? (event) => handlePointerUp(event, service.id) : undefined}
                  onTransitionEnd={(event) => handleTransitionEnd(event, service.id)}
                  role={isFront ? "group" : undefined}
                  style={{
                    opacity: isExiting ? 0.12 : 1 - stackIndex * 0.025,
                    transform,
                    transition: isResetting || (isFront && swipePhase === "dragging") ? "none" : serviceCardTransition,
                    zIndex: orderedServices.length - stackIndex,
                  }}
                >
                  <ServiceCard
                    className="h-full"
                    Icon={Icon}
                    index={originalIndexById.get(service.id) ?? stackIndex}
                    interactive={isFront}
                    service={service}
                  />
                </div>
              );
            })}
          </div>

          {orderedServices.length > 1 ? (
            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                aria-label="Rotate service stack left"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-brand-dark/15 text-brand-dark transition-colors hover:border-brand-orange hover:text-brand-orange focus-visible:outline-brand-orange disabled:opacity-50"
                disabled={swipePhase !== "idle"}
                onClick={() => beginExit(orderedServices[0].id, -1)}
                type="button"
              >
                <ArrowLeft aria-hidden="true" size={18} />
              </button>
              <p aria-hidden="true" className="type-ui text-center text-brand-dark/60">Swipe to rotate services</p>
              <button
                aria-label="Rotate service stack right"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-brand-dark/15 text-brand-dark transition-colors hover:border-brand-orange hover:text-brand-orange focus-visible:outline-brand-orange disabled:opacity-50"
                disabled={swipePhase !== "idle"}
                onClick={() => beginExit(orderedServices[0].id, 1)}
                type="button"
              >
                <ArrowRight aria-hidden="true" size={18} />
              </button>
            </div>
          ) : null}
          <p aria-live="polite" className="sr-only">
            {activeService.title}, {orderedServices.length} service cards in the stack.
          </p>
        </div>
      ) : null}
    </>
  );
}






