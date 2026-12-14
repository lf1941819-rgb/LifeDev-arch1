import { siteCopy } from '@/src/data/siteCopy';
import { useId, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Cpu,
  Bot,
  Workflow,
  Code2,
  BarChart3,
  Network,
} from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import type { SiteSettings } from '@/src/hooks/useSiteSettings';
import { BrandMark } from '@/src/components/brand/BrandMark';
import { Button } from '@/src/components/ui/Button';
import { AmbientParticleCanvas } from '@/src/components/ui/AmbientParticleCanvas';
import { AI_AGENTS, AgentProfile } from '@/src/data/agents';
import { cn } from '@/src/lib/utils';

interface CinematicAgentsHeroProps {
  settings: SiteSettings | null;
  onSelectAgent: (agent: AgentProfile) => void;
}

interface HeroAgentSlot {
  id: AgentProfile['id'];
  posClass: string;
  sizeClass: string;
  labelPosClass: string;
  zClass: string;
  depthToneClass: string;
  parallaxFactor: number;
  anchorX: number;
  anchorY: number;
}

const HERO_SLOTS: HeroAgentSlot[] = [
  {
    id: 'kronos',
    posClass: 'left-[7%] top-[4%]',
    sizeClass: 'w-[min(210px,33cqw)] xl:w-[min(238px,34cqw)]',
    labelPosClass: '-left-3 top-[4%]',
    zClass: 'z-10',
    depthToneClass: 'brightness-[0.94] contrast-[1.03]',
    parallaxFactor: 9,
    anchorX: 25,
    anchorY: 28,
  },
  {
    id: 'lara',
    posClass: 'right-[6%] top-[3%]',
    sizeClass: 'w-[min(215px,34cqw)] xl:w-[min(244px,35cqw)]',
    labelPosClass: '-right-1 top-[2%]',
    zClass: 'z-10',
    depthToneClass: 'brightness-[0.94] contrast-[1.03]',
    parallaxFactor: 10,
    anchorX: 75,
    anchorY: 27,
  },
  {
    id: 'rango',
    posClass: 'left-[-2%] bottom-[2%]',
    sizeClass: 'w-[min(192px,31cqw)] xl:w-[min(218px,32cqw)]',
    labelPosClass: 'left-1 bottom-[14%]',
    zClass: 'z-20',
    depthToneClass: 'brightness-[0.98]',
    parallaxFactor: 17,
    anchorX: 16,
    anchorY: 64,
  },
  {
    id: 'linda',
    posClass: 'right-[9%] bottom-[14%]',
    sizeClass: 'w-[min(178px,31cqw)] xl:w-[min(200px,30cqw)]',
    labelPosClass: 'left-[19%] bottom-[19%]',
    zClass: 'z-[25]',
    depthToneClass: 'brightness-[0.99]',
    parallaxFactor: 19,
    anchorX: 74,
    anchorY: 53,
  },
  {
    id: 'gravity',
    posClass: 'right-[-4%] xl:right-[-7%] bottom-[-3%]',
    sizeClass: 'w-[min(175px,26cqw)] xl:w-[min(196px,29cqw)]',
    labelPosClass: 'right-1 bottom-[10%]',
    zClass: 'z-20',
    depthToneClass: 'brightness-[0.97]',
    parallaxFactor: 15,
    anchorX: 90,
    anchorY: 70,
  },
  {
    id: 'lyra',
    posClass: 'left-1/2 -translate-x-1/2 bottom-[0%]',
    sizeClass: 'w-[min(258px,43cqw)] xl:w-[min(296px,44cqw)]',
    labelPosClass: 'left-1/2 -translate-x-1/2 bottom-[6%]',
    zClass: 'z-30',
    depthToneClass: 'brightness-100',
    parallaxFactor: 25,
    anchorX: 50,
    anchorY: 62,
  },
];

const HERO_DOCK_ITEMS = [
  { label: 'Modelos Proprietários', icon: Cpu, href: '#modelos-proprietarios' },
  { label: 'Agentes Autônomos', icon: Bot, href: '#equipe-agentes' },
  { label: 'IA Especializada por Negócio', icon: Network, href: '#arquitetura-ia' },
  { label: 'Automação Operacional', icon: Workflow, href: '#solucoes-empresariais' },
  { label: 'Sistemas e Plataformas', icon: Code2, href: '#solucoes-empresariais' },
  { label: 'Inteligência de Negócios', icon: BarChart3, href: '#solucoes-empresariais' },
];

export function CinematicAgentsHero({ settings, onSelectAgent }: CinematicAgentsHeroProps) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const [hoveredId, setHoveredId] = useState<AgentProfile['id'] | null>('lyra');
  const coreUid = useId().replace(/:/g, '');
  const coreClipId = `hero-ld-clip-${coreUid}`;
  const coreGradId = `hero-ld-sheen-${coreUid}`;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 85, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 85, damping: 24 });

  const coreShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const coreShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const activeAgent = AI_AGENTS.find((a) => a.id === hoveredId) || AI_AGENTS[0];

  return (
    <section
      id="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-dark text-white border-b border-graphite-border overflow-hidden"
    >
      {/* Unified Ambient Atmosphere, Subtle Architectural Grid & Live Particles */}
      <div
        className="absolute inset-0 arch-grid-dark opacity-55 pointer-events-none"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 85% at 62% 45%, #000 35%, transparent 95%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 85% at 62% 45%, #000 35%, transparent 95%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 66% 38%, rgba(227, 28, 45, 0.22) 0%, rgba(160, 14, 28, 0.08) 32%, rgba(7, 7, 9, 0.94) 72%)',
        }}
      />
      {/* Left-side editorial negative space vignette for clean reading contrast */}
      <div
        className="absolute inset-y-0 left-0 w-full lg:w-[52%] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.62) 68%, transparent 100%)',
        }}
      />
      <AmbientParticleCanvas className="absolute inset-0 w-full h-full pointer-events-none opacity-75" />

      <div className="section-container relative z-10 pt-10 pb-8 lg:pt-16 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-6 items-center">
          {/* LEFT EDITORIAL COLUMN — SLIM, CLEAN, GOOGLE-GRADE HIERARCHY */}
          <div className="lg:col-span-5 space-y-8 z-30">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Slim Kicker Eyebrow */}
              <div className="inline-flex items-center gap-2.5 text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#E31C2D]" aria-hidden="true" />
                <span>IA · Agentes Autônomos · Tecnologia Proprietária</span>
              </div>

              {/* Refined Editorial Headline */}
              <h1 className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.08] tracking-[-0.025em] text-white">
                {settings?.hero_headline?.trim() && settings.hero_headline.trim() !== siteCopy.hero_headline
                  ? settings.hero_headline.trim() : (
                  <>
                    <span className="font-normal text-zinc-100 block">Criamos</span>
                <span className="font-semibold text-primary block">
                  agentes inteligentes
                </span>
                <span className="font-normal text-zinc-100 block">
                  para operações reais.
                </span>
                  </>
                )}
              </h1>

              {/* Clean, Balanced Subheadline */}
              <p className="text-[15px] sm:text-[17px] font-light text-zinc-300/90 leading-[1.68] max-w-[445px]">
                {settings?.hero_subheadline?.trim() || siteCopy.hero_subheadline}
              </p>
            </motion.div>

            {/* Refined CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Button asChild size="lg" variant="primary">
                <a href="#equipe-agentes">
                <span className="inline-flex items-center">
                  {settings?.cta_primary_text?.trim() || siteCopy.cta_primary_text}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </span>
              </a>
              </Button>
              <Button asChild size="lg" variant="outline-dark">
                <a href="#arquitetura-ia">
                  <Play className="mr-2 w-3.5 h-3.5 text-primary" />
                  {settings?.cta_secondary_text?.trim() || siteCopy.cta_secondary_text}
                </a>
              </Button>
              <Link
                to="/orcamento"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Solicitar diagnóstico</span>
                <ArrowUpRight className="w-4 h-4 text-primary" />
              </Link>
            </motion.div>

            {/* Minimal Hairline Agent Inspector Strip (Desktop & Tablet) */}
            <div className="hidden sm:flex items-center justify-between gap-4 pt-5 border-t border-white/10 max-w-[445px]">
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-primary font-semibold">{activeAgent.code}</span>
                  <span className="text-zinc-600">/</span>
                  <span className="text-white font-semibold tracking-wide">
                    {activeAgent.name}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 truncate">{activeAgent.specialty}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectAgent(activeAgent)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 bg-white/[0.03] text-xs font-medium text-zinc-200 hover:text-white hover:border-primary/70 transition-colors shrink-0 cursor-pointer"
              >
                <span>Abrir Dossiê</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
              </button>
            </div>
          </div>

          {/* RIGHT UNIFIED 3D ARCHITECTURAL SCENE (Desktop & Tablet) */}
          <div className="lg:col-span-7 relative">
            <div className="hidden md:block relative h-[510px] lg:h-[580px] w-full select-none [container-type:inline-size]">
              {/* Shared Volumetric Horizon & Floor Grounding Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[6%] bottom-[2%] h-[170px] rounded-full blur-3xl pointer-events-none z-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 60%, rgba(227, 28, 45, 0.24) 0%, rgba(227, 28, 45, 0.05) 55%, transparent 80%)',
                }}
              />

              {/* Central Holographic LD Core Backdrop */}
              <motion.div
                style={{ x: coreShiftX, y: coreShiftY }}
                className="absolute left-1/2 top-[22%] -translate-x-1/2 -translate-y-1/2 w-[310px] h-[310px] flex items-center justify-center z-[1]"
              >
                <div className="absolute inset-0 rounded-full border border-primary/20 animate-slow-orbit" />
                <div className="absolute inset-6 rounded-full border border-dashed border-primary/35 animate-slow-orbit-reverse" />
                <div className="absolute inset-14 rounded-full border border-white/10" />
                <div
                  className="ld-brand-mark w-40 h-40 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(227,28,45,0.34) 0%, rgba(227,28,45,0.08) 58%, transparent 100%)',
                  }}
                >
                  <svg
                    width="72"
                    height="72"
                    viewBox="0 0 36 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="ld-anim-svg"
                  >
                    <defs>
                      <clipPath id={coreClipId}>
                        <path d="M10 10V25H19V21.5H13.8V10H10ZM19 10H23.5C25.9 10 27.5 11.7 27.5 14.5V20.5C27.5 23.3 25.9 25 23.5 25H21V21.5H22.8C23.7 21.5 24 21 24 20V15C24 14 23.7 13.5 22.8 13.5H19V10Z" />
                      </clipPath>
                      <linearGradient id={coreGradId} x1="0" y1="0" x2="1" y2="0.35">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.48" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M10 10V25H19V21.5H13.8V10H10Z"
                      fill="#FFFFFF"
                      fillOpacity="0.92"
                      className="ld-anim-l"
                    />
                    <path
                      d="M19 10H23.5C25.9 10 27.5 11.7 27.5 14.5V20.5C27.5 23.3 25.9 25 23.5 25H21V21.5H22.8C23.7 21.5 24 21 24 20V15C24 14 23.7 13.5 22.8 13.5H19V10Z"
                      fill="#E31C2D"
                      className="ld-anim-d"
                    />
                    <g clipPath={`url(#${coreClipId})`} pointerEvents="none">
                      <polygon
                        points="8,4 20,4 8,32 -4,32"
                        fill={`url(#${coreGradId})`}
                        className="ld-anim-sweep"
                      />
                      <polygon
                        points="8,4 20,4 8,32 -4,32"
                        fill={`url(#${coreGradId})`}
                        className="ld-hover-sweep opacity-0"
                      />
                    </g>
                  </svg>
                </div>
              </motion.div>

              {/* Unified Neural Mesh SVG: Core -> Agents & Lyra -> Specialists */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-[4]"
                aria-hidden="true"
              >
                {HERO_SLOTS.map((slot) => {
                  const isHighlighted = hoveredId === slot.id;
                  const isSpecialist = slot.id !== 'lyra';
                  return (
                    <g key={slot.id}>
                      {/* Line from Holographic LD Core (50,22) to Agent */}
                      <line
                        x1="50"
                        y1="22"
                        x2={slot.anchorX}
                        y2={slot.anchorY}
                        stroke={
                          isHighlighted
                            ? 'rgba(227, 28, 45, 0.85)'
                            : 'rgba(255, 255, 255, 0.08)'
                        }
                        strokeWidth={isHighlighted ? '0.4' : '0.18'}
                      />
                      {/* Coordination Mesh from Lyra (50,62) to each specialist */}
                      {isSpecialist && (
                        <line
                          x1="50"
                          y1="62"
                          x2={slot.anchorX}
                          y2={slot.anchorY}
                          stroke={
                            isHighlighted || hoveredId === 'lyra'
                              ? 'rgba(227, 28, 45, 0.36)'
                              : 'rgba(255, 255, 255, 0.05)'
                          }
                          strokeWidth="0.18"
                          strokeDasharray="1.2 1.2"
                        />
                      )}
                      {isHighlighted && (
                        <line
                          x1="50"
                          y1="22"
                          x2={slot.anchorX}
                          y2={slot.anchorY}
                          stroke="#FF6B77"
                          strokeWidth="0.55"
                          className="animate-signal-flow"
                        />
                      )}
                      <circle
                        cx={slot.anchorX}
                        cy={slot.anchorY}
                        r={isHighlighted ? '0.9' : '0.45'}
                        fill={isHighlighted ? '#E31C2D' : 'rgba(255,255,255,0.22)'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* 6 True-Alpha Cutout Characters Layered in Unified 3D Space */}
              {HERO_SLOTS.map((slot, idx) => {
                const agent = AI_AGENTS.find((a) => a.id === slot.id)!;
                const isActive = hoveredId === agent.id;
                const isDimmed = hoveredId !== null && hoveredId !== agent.id;

                return (
                  <div key={agent.id} className="contents">
                    <HeroAgentCharacter
                      agent={agent}
                      slot={slot}
                      index={idx}
                      isActive={isActive}
                      isDimmed={isDimmed}
                      smoothX={smoothX}
                      smoothY={smoothY}
                      onHover={() => setHoveredId(agent.id)}
                      onClick={() => onSelectAgent(agent)}
                    />
                  </div>
                );
              })}

              {/* Unified Floor Shadow Plane so Lower Torsos Anchor Seamlessly */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-24 z-[35] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, #070709 12%, rgba(7, 7, 9, 0.72) 52%, transparent 100%)',
                }}
              />
            </div>

            {/* Mobile Unified Squad Grid (< md) using True-Alpha Cutouts */}
            <div className="md:hidden grid grid-cols-2 min-[360px]:grid-cols-3 gap-2 sm:gap-3 pt-2">
              <div aria-hidden="true" className="col-span-full flex justify-center">
                <BrandMark compact variant="dark" />
              </div>
              {AI_AGENTS.map((agent) => {
                const isActive = hoveredId === agent.id;
                return (
                  <button
                    key={agent.id}
                    aria-label={`Inspecionar agente ${agent.name}: ${agent.specialty}`}
                    type="button"
                    onClick={() => {
                      setHoveredId(agent.id);
                      onSelectAgent(agent);
                    }}
                    className={cn(
                      'relative rounded-xl border overflow-hidden text-left transition-all duration-200 cursor-pointer',
                      'bg-[radial-gradient(circle_at_50%_38%,rgba(227,28,45,0.16),rgba(16,16,20,0.96)_76%)]',
                      isActive ? 'border-primary/80' : 'border-white/10'
                    )}
                  >
                    <div className="aspect-[4/4] relative overflow-hidden pt-2 px-1 agent-portrait-surface">
                      <img
                        src={agent.cutoutPortrait}
                        decoding="async"
                        alt={`${agent.name} — ${agent.specialty}`}
                        className="w-full h-full object-contain object-bottom agent-cutout-shadow"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3">
                        <span className="font-mono text-[10px] text-primary font-semibold block">
                          {agent.code}
                        </span>
                        <p className="font-display font-semibold text-sm text-white leading-tight">
                          {agent.name}
                        </p>
                        <p className="text-[11px] text-zinc-300 line-clamp-1">
                          {agent.shortRole}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Integrated Infinite Capabilities Marquee */}
        <nav
          aria-label="Competências tecnológicas Life DevTech"
          className="relative z-40 mt-7 lg:mt-4 border-t border-white/10 bg-dark-muted py-3.5 marquee-viewport overflow-hidden"
        >
          <div className="marquee-track">
            {[0, 1].map((copyIndex) => {
              const isDuplicate = copyIndex > 0;
              return (
                <div
                  key={copyIndex}
                  aria-hidden={isDuplicate}
                  className={cn(
                    'marquee-set',
                    isDuplicate && 'marquee-duplicate'
                  )}
                >
                  {HERO_DOCK_ITEMS.map((item) => (
                    <div key={item.label} className="flex items-center shrink-0">
                      <a
                        href={item.href}
                        tabIndex={isDuplicate ? -1 : undefined}
                        className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-1.5 rounded-md transition-colors hover:text-white focus-visible:outline-primary"
                      >
                        <span className="relative flex items-center justify-center w-6 h-6 rounded-md bg-white/[0.04] border border-white/10 group-hover:border-primary/60 text-primary transition-colors shrink-0">
                          <item.icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs sm:text-[13px] font-medium tracking-wide text-zinc-100 group-hover:text-white whitespace-nowrap transition-colors">
                          {item.label}
                        </span>
                      </a>

                      {/* Discrete Luminous Geometric Separator */}
                      <span
                        aria-hidden="true"
                        className="marquee-separator inline-flex items-center gap-1.5 px-1 select-none"
                      >
                        <span className="w-3 h-px bg-white/10" />
                        <span className="w-1 h-1 rotate-45 bg-primary/80 shadow-[0_0_6px_rgba(227,28,45,0.65)]" />
                        <span className="w-3 h-px bg-white/10" />
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </nav>
      </div>
    </section>
  );
}

interface HeroAgentCharacterProps {
  agent: AgentProfile;
  slot: HeroAgentSlot;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
  onHover: () => void;
  onClick: () => void;
}

function HeroAgentCharacter({
  agent,
  slot,
  index,
  isActive,
  isDimmed,
  smoothX,
  smoothY,
  onHover,
  onClick,
}: HeroAgentCharacterProps) {
  const reduceMotion = useReducedMotion();
  const shiftX = useTransform(
    smoothX,
    [-1, 1],
    [-slot.parallaxFactor, slot.parallaxFactor]
  );
  const shiftY = useTransform(
    smoothY,
    [-1, 1],
    [-slot.parallaxFactor * 0.5, slot.parallaxFactor * 0.5]
  );

  return (
    <motion.div
      style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.07 * index, ease: [0.16, 1, 0.3, 1] }}
      className={cn('absolute', slot.posClass, slot.sizeClass, slot.zClass)}
    >
      <motion.button
        type="button"
        onMouseEnter={onHover}
        onFocus={onHover}
        onClick={onClick}
        aria-label={`Inspecionar agente ${agent.name}: ${agent.specialty}`}
        className={cn(
          'relative w-full text-left group cursor-pointer focus-visible:outline-primary transition-all duration-300',
          isDimmed ? 'opacity-80' : 'opacity-100',
          isActive ? 'scale-[1.035]' : 'hover:scale-[1.02]'
        )}
      >
        {/* Soft Volumetric Red Rim Light Behind Active Silhouette (Zero Hard Box) */}
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-[10%] rounded-full blur-2xl transition-opacity duration-300 pointer-events-none',
            isActive
              ? 'opacity-45 bg-primary/35'
              : 'opacity-0 group-hover:opacity-25 bg-primary/20'
          )}
        />

        {/* True Transparent RGBA Cutout Image */}
        <div className="relative aspect-[3/4] w-full agent-portrait-surface">
          <img
            src={agent.cutoutPortrait}
            decoding="async"
            alt={`${agent.name} — ${agent.specialty}`}
            className={cn(
              'w-full h-full object-contain object-bottom transition-all duration-300',
              slot.depthToneClass,
              isActive ? 'agent-cutout-shadow-active' : 'agent-cutout-shadow'
            )}
          />
        </div>

        {/* Sleek Minimal Architectural HUD Marker */}
        <div
          className={cn(
            'absolute z-40 w-[clamp(115px,27cqw,166px)] px-2.5 py-1.5 rounded-lg border backdrop-blur-md transition-all duration-200 pointer-events-none',
            slot.labelPosClass,
            isActive
              ? 'bg-dark/90 border-primary/80 shadow-[0_0_24px_rgba(227,28,45,0.22)]'
              : 'bg-dark/70 border-white/10'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display font-semibold text-[11px] tracking-wide text-white">
              <span
                className={cn(
                  'w-1.5 h-1.5 rounded-full transition-colors',
                  isActive ? 'bg-primary' : 'bg-zinc-500'
                )}
              />
              {agent.name}
            </span>
            <span className="font-mono text-[9px] text-primary font-semibold">
              {agent.code}
            </span>
          </div>
          <p className="text-[10px] text-zinc-400 leading-snug mt-0.5 line-clamp-1">
            {agent.shortRole}
          </p>
        </div>
      </motion.button>
    </motion.div>
  );
}
