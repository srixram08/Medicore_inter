import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  BedDouble,
  Check,
  Copy,
  FileSpreadsheet,
  Pill,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { INITIAL_DEPARTMENTS, PAYMENT_METHODS_BREAKDOWN } from '../data/mockHospitalData';
import { formatINR } from '../lib/formatters';
import { PWAInstallButton } from '../components/pwa/PWAInstallButton';
import { DashboardHospitalBackdrop } from '../components/layout/DashboardHospitalBackdrop';
import { CountUp } from '../components/ui/CountUp';

import heroSurgicalSuite from '../assets/images/hero_surgical_suite_1798542019970.jpg';
import capabilityIcuWing from '../assets/images/capability_icu_wing_1798542021441.jpg';
import capabilityPharmacyLab from '../assets/images/capability_pharmacy_lab_1798542021671.jpg';
import capabilityAdminCenter from '../assets/images/capability_admin_center_1798542021439.jpg';

type PreviewTab = 'wards' | 'revenue' | 'access';

const HERO_METRICS = [
  {
    value: 220,
    formatter: (v: number) => Math.round(v).toLocaleString('en-IN'),
    label: 'Inpatient beds across 8 wards',
  },
  {
    value: 1248,
    formatter: (v: number) => Math.round(v).toLocaleString('en-IN'),
    label: 'Active patient registry records',
  },
  {
    value: 42,
    formatter: (v: number) => Math.round(v).toLocaleString('en-IN'),
    label: 'Specialist doctors & surgical staff',
  },
  {
    value: 2.45,
    formatter: (v: number) => `₹${v.toFixed(2)}L`,
    label: 'Daily revenue tracked in INR',
  },
];

const FLOW_STEPS = [
  {
    index: '01',
    title: 'Landing Overview',
    description:
      'Review core clinical modules, real ward capacity snapshots, INR billing coverage, and mobile install options.',
  },
  {
    index: '02',
    title: '3D Robotics Sign In',
    description:
      'Authenticate through the interactive WebGL cardiac telemetry login screen using institutional or demo credentials.',
  },
  {
    index: '03',
    title: 'Operations Dashboard',
    description:
      'Manage patients, rosters, beds, GST invoices, pharmacy batches, CSV exports, and the live monitor assistant.',
  },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<PreviewTab>('wards');
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);

  const primaryDestination = isAuthenticated ? '/dashboard' : '/login';
  const primaryActionLabel = isAuthenticated ? 'Open Dashboard' : 'Sign In';

  const handleCopy = async (value: string, field: 'email' | 'password') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  return (
    <motion.div
      id="top"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE_OUT }}
      className="relative min-h-screen w-full overflow-x-clip bg-[#EAF2FF] text-[#05080F]"
    >
      {/* Shared Live Hospital Robotics, Orbital Ring & Sweeping ECG Backdrop */}
      <DashboardHospitalBackdrop />

      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-white/80 bg-white/82 shadow-sm shadow-[#0070F3]/5 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md font-display text-lg font-extrabold tracking-tight text-[#05080F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]/40"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#0070F3]"
            >
              <rect width="24" height="24" rx="6" fill="#0070F3" />
              <path
                d="M12 4.5L18.5 8.25V15.75L12 19.5L5.5 15.75V8.25L12 4.5Z"
                stroke="#FFFFFF"
                strokeOpacity="0.82"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M12 8.75V15.25M8.75 12H15.25"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span>MediCore 3D</span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#334155] md:flex"
          >
            <a
              href="#modules"
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#0070F3] hover:text-[#05080F]"
            >
              Modules
            </a>
            <a
              href="#workflow"
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#0070F3] hover:text-[#05080F]"
            >
              Workflow
            </a>
            <a
              href="#telemetry"
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#0070F3] hover:text-[#05080F]"
            >
              Snapshot
            </a>
            <a
              href="#access"
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#0070F3] hover:text-[#05080F]"
            >
              Access
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex shrink-0 items-center">
            <Link
              to={primaryDestination}
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0070F3] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#0070F3]/25 transition-colors hover:bg-[#005DD1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]/40"
            >
              <span>{primaryActionLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="border-b border-[#DCE8F7]/80 bg-white/58 backdrop-blur-[3px]">
          <div className="mx-auto max-w-[1280px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Editorial Proposition */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <motion.p
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="text-xs font-bold tracking-wide text-[#0070F3]"
                >
                  MediCore Apex Hospital · Bengaluru
                </motion.p>

                <motion.h1
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: reducedMotion ? 0 : 0.06, ease: EASE_OUT }}
                  className="mt-4 max-w-xl text-balance font-display text-[clamp(2.25rem,4vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-[#000000]"
                >
                  Hospital operations, built from ward bed to balance sheet.
                </motion.h1>

                <motion.p
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: reducedMotion ? 0 : 0.12, ease: EASE_OUT }}
                  className="mt-5 max-w-[52ch] text-[15px] font-medium leading-relaxed text-[#1E293B] sm:text-base"
                >
                  Coordinate inpatient admissions, surgical rosters, automated pharmacy stock,
                  GST-compliant INR billing, and operational reporting inside a single clinical
                  console.
                </motion.p>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: reducedMotion ? 0 : 0.18, ease: EASE_OUT }}
                  className="mt-8 flex flex-wrap items-center gap-5"
                >
                  <motion.div
                    whileHover={reducedMotion ? undefined : { y: -1 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                  >
                    <Link
                      to={primaryDestination}
                      className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0070F3] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#0070F3]/25 transition-colors hover:bg-[#005DD1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]/40"
                    >
                      <span>{isAuthenticated ? 'Open Dashboard' : 'Proceed to Sign In'}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>

                  <a
                    href="#modules"
                    className="shrink-0 whitespace-nowrap border-b border-[#05080F]/30 pb-0.5 text-sm font-semibold text-[#05080F] transition-colors hover:border-[#0070F3] hover:text-[#0070F3]"
                  >
                    Explore modules
                  </a>
                </motion.div>

                <motion.p
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: reducedMotion ? 0 : 0.24 }}
                  className="mt-6 text-xs font-medium text-[#334155]"
                >
                  Installable on Android and iOS · Offline shell caching included
                </motion.p>
              </div>

              {/* Right Focal Visual */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.975, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.48, delay: reducedMotion ? 0 : 0.1, ease: EASE_OUT }}
                className="lg:col-span-7"
              >
                <figure className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/95 bg-[#E8F1FE] shadow-xl shadow-[#0070F3]/12 ring-1 ring-[#DCE8F7] sm:min-h-[360px]">
                  <div className="pointer-events-none relative z-10 h-[3px] w-full overflow-hidden bg-[#DCE8F7]/50">
                    <div
                      className={`h-full w-1/2 bg-gradient-to-r from-transparent via-[#0070F3] to-transparent ${
                        reducedMotion ? '' : 'animate-scan-shimmer'
                      }`}
                    />
                  </div>
                  <div className="relative flex-1 overflow-hidden">
                    <img
                      src={heroSurgicalSuite}
                      alt="Bright modern hospital surgical robotics atrium and glass-walled operating suite"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] lg:aspect-[16/10]"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE8F7] bg-white/92 px-4 py-3 text-xs text-[#334155] backdrop-blur-sm">
                    <span className="font-semibold text-[#05080F]">
                      Surgical Robotics Atrium &amp; Central Command
                    </span>
                    <span className="font-mono font-medium tabular-nums">
                      Reg. MH-BLR-2026-094
                    </span>
                  </figcaption>
                </figure>
              </motion.div>
            </div>

            {/* Full-Width 4-Column Proof Strip */}
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#DCE8F7] pt-8 lg:grid-cols-4">
              {HERO_METRICS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.34,
                    delay: reducedMotion ? 0 : 0.2 + idx * 0.05,
                    ease: EASE_OUT,
                  }}
                >
                  <p className="font-mono text-2xl font-extrabold tracking-tight text-[#000000] tabular-nums sm:text-3xl">
                    <CountUp value={item.value} formatter={item.formatter} />
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-[#334155] sm:text-sm">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities — Asymmetric Bento Layout */}
        <section
          id="modules"
          className="mx-auto max-w-[1280px] scroll-mt-16 px-5 py-16 sm:px-8 sm:py-20"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            className="flex flex-col justify-between gap-4 border-b border-[#CFE0F5] pb-8 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#0070F3]">Core Platform Modules</p>
              <h2 className="mt-2 text-balance font-display text-2xl font-extrabold tracking-tight text-[#000000] sm:text-4xl">
                Built for everyday clinical and administrative coordination.
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-[#334155]">
              Every module shares a live client-side hospital state so admissions, bed counts,
              restocks, and invoices stay synchronized across screens.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 01. Wide Card with ICU Wing Photography */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/95 bg-white/86 shadow-md shadow-[#0070F3]/6 ring-1 ring-[#DCE8F7]/90 backdrop-blur-[4px] transition-colors hover:border-[#93C5FD] lg:col-span-7"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E8F1FE]">
                <img
                  src={capabilityIcuWing}
                  alt="Modern cardiac and ICU observation bays with glass partitions"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#000000] sm:text-xl">
                    01. Ward Capacity, Patients &amp; Appointments
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm font-medium leading-relaxed text-[#334155]">
                    Track admitted, outpatient, critical, and discharged patients across eight
                    departments. Adjust occupied beds inline with automatic high-load alerts at 85%
                    capacity, toggle doctor shifts, and manage scheduled consultation slots.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E6EFFA] pt-4 text-xs font-medium text-[#334155]">
                  <span>Patient Registry</span>
                  <span aria-hidden="true">·</span>
                  <span>Doctor Roster</span>
                  <span aria-hidden="true">·</span>
                  <span>8 Hospital Departments</span>
                </div>
              </div>
            </motion.article>

            {/* 02. Compact Card with Pharmacy Photography */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: reducedMotion ? 0 : 0.08, ease: EASE_OUT }}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/95 bg-white/86 shadow-md shadow-[#0070F3]/6 ring-1 ring-[#DCE8F7]/90 backdrop-blur-[4px] transition-colors hover:border-[#93C5FD] lg:col-span-5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F1FE]">
                <img
                  src={capabilityPharmacyLab}
                  alt="Automated hospital pharmacy dispensing laboratory with metallic shelving rails"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#000000] sm:text-xl">
                    02. Pharmacy &amp; Inventory Control
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155]">
                    Monitor stock levels against reorder thresholds, inspect batch numbers and
                    expiry dates, add new medicines, and restock low-supply vials in one click.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E6EFFA] pt-4 text-xs font-medium text-[#334155]">
                  <span>Batch &amp; Expiry Tracking</span>
                  <span aria-hidden="true">·</span>
                  <span>Low-Stock Alerts</span>
                </div>
              </div>
            </motion.article>

            {/* 03. Compact Card with Executive Center Photography */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/95 bg-white/86 shadow-md shadow-[#0070F3]/6 ring-1 ring-[#DCE8F7]/90 backdrop-blur-[4px] transition-colors hover:border-[#93C5FD] lg:col-span-5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F1FE]">
                <img
                  src={capabilityAdminCenter}
                  alt="Hospital executive operations and clinical planning meeting room"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#000000] sm:text-xl">
                    03. GST Billing &amp; INR Analytics
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155]">
                    Generate itemized invoices with discount and tax settings, record settlements
                    across UPI, Card, Insurance, Bank Transfer, and Cash, and inspect cashflow from
                    Today through 1 Year.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E6EFFA] pt-4 text-xs font-medium text-[#334155]">
                  <span>Printable Receipts</span>
                  <span aria-hidden="true">·</span>
                  <span>6 Time Horizons</span>
                </div>
              </div>
            </motion.article>

            {/* 04. Wide Typographic Card — Monitor Assistant & Reporting */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: reducedMotion ? 0 : 0.08, ease: EASE_OUT }}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-white/95 bg-white/86 p-6 shadow-md shadow-[#0070F3]/6 ring-1 ring-[#DCE8F7]/90 backdrop-blur-[4px] transition-colors hover:border-[#93C5FD] sm:p-8 lg:col-span-7"
            >
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#000000] sm:text-xl">
                  04. Live Hospital Monitor, CSV Exports &amp; Mobile Install
                </h3>
                <p className="mt-2 max-w-[60ch] text-sm font-medium leading-relaxed text-[#334155]">
                  Query live operational briefings, critical patient records, pending dues, and
                  reorder shortages inside the dashboard using the built-in On-Device Monitor (or
                  optional Gemini Cloud AI proxy). Export live CSV tables from Reports anytime.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[#E6EFFA] pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <BedDouble
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F3]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#05080F]">Instant Ward Audits</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#334155]">
                        Check free beds, head doctors, and departments approaching capacity.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Pill
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F3]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#05080F]">Supply Shortages</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#334155]">
                        Identify Ceftriaxone, Insulin, and Enoxaparin batches needing restock.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BarChart3
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F3]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#05080F]">Collection Lookups</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#334155]">
                        Review open INR invoices, payment methods, and transaction IDs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileSpreadsheet
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F3]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#05080F]">One-Click CSV Reports</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#334155]">
                        Download updated registries for patients, billing, wards, and pharmacy.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EFFA] pt-5">
                <p className="text-xs font-medium text-[#334155]">
                  On-Device Monitor works immediately with zero external API billing required.
                </p>
                <Link
                  to={primaryDestination}
                  className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#0070F3] transition-colors hover:text-[#005DD1]"
                >
                  <span>{isAuthenticated ? 'Open Monitor' : 'Sign in to try it'}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.article>
          </div>
        </section>

        {/* Three-Step User Flow: Landing → Login → Dashboard */}
        <section
          id="workflow"
          className="scroll-mt-16 border-y border-[#DCE8F7]/80 bg-white/70 backdrop-blur-[3px]"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.36, ease: EASE_OUT }}
              className="max-w-2xl"
            >
              <p className="text-xs font-bold text-[#0070F3]">How Access Works</p>
              <h2 className="mt-2 text-balance font-display text-2xl font-extrabold tracking-tight text-[#000000] sm:text-4xl">
                Three clear steps from overview to live console.
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {FLOW_STEPS.map((step, idx) => (
                <motion.div
                  key={step.index}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.36,
                    delay: reducedMotion ? 0 : idx * 0.08,
                    ease: EASE_OUT,
                  }}
                  className="border-t border-[#05080F]/20 pt-5"
                >
                  <p className="font-mono text-xs font-bold text-[#0070F3] tabular-nums">
                    Step {step.index}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#000000]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155]">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Operational Snapshot */}
        <section
          id="telemetry"
          className="mx-auto max-w-[1280px] scroll-mt-16 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold text-[#0070F3]">Hospital Snapshot</p>
              <h2 className="mt-2 text-balance font-display text-2xl font-extrabold tracking-tight text-[#000000] sm:text-3xl">
                Inspect live baseline figures before signing in.
              </h2>
            </div>

            {/* Interactive Segmented Tab Controls with Animated Indicator */}
            <div
              role="tablist"
              aria-label="Snapshot data view"
              className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/95 bg-white/85 p-1 shadow-sm shadow-[#0070F3]/8 ring-1 ring-[#DCE8F7]"
            >
              {[
                { key: 'wards' as const, label: 'Ward Capacity' },
                { key: 'revenue' as const, label: 'Revenue Mix' },
                { key: 'access' as const, label: 'Demo Access' },
              ].map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                      active ? 'text-white' : 'text-[#334155] hover:text-[#05080F]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="landing-snapshot-tab"
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="absolute inset-0 rounded-lg bg-[#0070F3]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/95 bg-white/88 shadow-md shadow-[#0070F3]/6 ring-1 ring-[#DCE8F7]/90 backdrop-blur-[4px]">
            <AnimatePresence mode="wait">
              {activeTab === 'wards' && (
                <motion.div
                  key="wards"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="overflow-x-auto"
                >
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE8F7] bg-[#F8FBFF]/90 text-xs font-bold text-[#334155]">
                        <th className="px-6 py-3.5">Department</th>
                        <th className="px-6 py-3.5">Location</th>
                        <th className="px-6 py-3.5">Head of Department</th>
                        <th className="px-6 py-3.5 text-right">Beds Occupied</th>
                        <th className="px-6 py-3.5 text-right">Load</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EFFA]">
                      {INITIAL_DEPARTMENTS.map((dept) => {
                        const pct = Math.round((dept.occupiedBeds / dept.totalBeds) * 100);
                        return (
                          <tr key={dept.id} className="transition-colors hover:bg-[#EFF6FF]/65">
                            <td className="px-6 py-3.5 font-bold text-[#05080F]">{dept.name}</td>
                            <td className="px-6 py-3.5 text-xs font-medium text-[#334155]">
                              {dept.floor}
                            </td>
                            <td className="px-6 py-3.5 text-xs font-medium text-[#334155]">
                              {dept.headDoctor}
                            </td>
                            <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-[#05080F] tabular-nums">
                              {dept.occupiedBeds} / {dept.totalBeds}
                            </td>
                            <td className="px-6 py-3.5 text-right font-mono text-xs font-bold tabular-nums">
                              <span className={pct >= 78 ? 'text-[#D97706]' : 'text-[#0D9F6E]'}>
                                {pct}% · {pct >= 78 ? 'Watch' : 'Normal'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </motion.div>
              )}

              {activeTab === 'revenue' && (
                <motion.div
                  key="revenue"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="p-6 sm:p-8"
                >
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6EFFA] pb-4">
                    <p className="font-display text-base font-extrabold text-[#000000]">
                      Daily Settlement Breakdown by Payment Method
                    </p>
                    <p className="font-mono text-sm font-extrabold text-[#000000] tabular-nums">
                      Total: {formatINR(245000)}
                    </p>
                  </div>
                  <div className="space-y-5">
                    {PAYMENT_METHODS_BREAKDOWN.map((item, idx) => (
                      <div key={item.method}>
                        <div className="flex items-center justify-between gap-4 text-sm">
                          <span className="font-bold text-[#05080F]">{item.method}</span>
                          <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                            <span className="font-medium text-[#334155]">{item.count} txns</span>
                            <span className="font-bold text-[#05080F]">
                              {formatINR(item.amount)}
                            </span>
                            <span className="w-10 text-right font-semibold text-[#334155]">
                              {item.share}%
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EAF2FF]">
                          <motion.div
                            initial={reducedMotion ? false : { scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.45,
                              delay: reducedMotion ? 0 : idx * 0.05,
                              ease: EASE_OUT,
                            }}
                            className="h-full origin-left rounded-full"
                            style={{
                              width: `${item.share}%`,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'access' && (
                <motion.div
                  key="access"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="grid grid-cols-1 divide-y divide-[#E6EFFA] md:grid-cols-2 md:divide-x md:divide-y-0"
                >
                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-base font-extrabold text-[#000000]">
                      Administrator Demo Credentials
                    </h3>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#334155]">
                      Use these credentials on the Sign In screen—or click the one-click Demo Sign
                      In button once you arrive at{' '}
                      <span className="font-mono text-xs font-bold text-[#05080F]">/login</span>.
                    </p>
                    <div className="mt-5 space-y-3">
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE8F7] bg-[#F8FBFF] px-4 py-3">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#334155]">Email</p>
                          <p className="truncate font-mono text-sm font-bold text-[#000000]">
                            admin@medicore.demo
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('admin@medicore.demo', 'email')}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#DCE8F7] bg-white px-3 py-1.5 text-xs font-bold text-[#05080F] transition-colors hover:border-[#0070F3] hover:text-[#0070F3]"
                        >
                          {copiedField === 'email' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#0D9F6E]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE8F7] bg-[#F8FBFF] px-4 py-3">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#334155]">Password</p>
                          <p className="truncate font-mono text-sm font-bold text-[#000000]">
                            Demo@1234
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('Demo@1234', 'password')}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#DCE8F7] bg-white px-3 py-1.5 text-xs font-bold text-[#05080F] transition-colors hover:border-[#0070F3] hover:text-[#0070F3]"
                        >
                          {copiedField === 'password' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#0D9F6E]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                    <div>
                      <h3 className="font-display text-base font-extrabold text-[#000000]">
                        Mobile Installation (PWA)
                      </h3>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#334155]">
                        Open this link on Android Chrome or iOS Safari to install MediCore 3D onto
                        your home screen with full-screen navigation and offline shell caching.
                      </p>
                      <div className="mt-4">
                        <PWAInstallButton />
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E6EFFA] pt-5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155]">
                        <ShieldCheck className="h-4 w-4 text-[#0D9F6E]" aria-hidden="true" />
                        Demo data stored in-browser
                      </span>
                      <Link
                        to={primaryDestination}
                        className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0070F3] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#005DD1]"
                      >
                        <span>{primaryActionLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Closing Conversion Section */}
        <section
          id="access"
          className="scroll-mt-16 border-t border-[#DCE8F7]/80 bg-white/70 backdrop-blur-[3px]"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center"
          >
            <div className="max-w-xl">
              <h2 className="text-balance font-display text-2xl font-extrabold tracking-tight text-[#000000] sm:text-3xl">
                Enter the MediCore 3D hospital console.
              </h2>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155]">
                Continue to the 3D cardiac telemetry sign-in page to launch all ten hospital
                operations modules with instant demo credentials.
              </p>
            </div>
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.985 }}
            >
              <Link
                to={primaryDestination}
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0070F3] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0070F3]/25 transition-colors hover:bg-[#005DD1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]/40"
              >
                <span>{isAuthenticated ? 'Go to Dashboard' : 'Go to Sign In'}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 border-t border-[#DCE8F7]/80 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 py-8 text-xs font-medium text-[#334155] sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-sm font-extrabold text-[#000000]">MediCore 3D</span>
            <span aria-hidden="true">·</span>
            <span>MediCore Apex Hospital</span>
            <span aria-hidden="true">·</span>
            <span>Bengaluru</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#modules" className="hover:text-[#05080F]">
              Modules
            </a>
            <a href="#workflow" className="hover:text-[#05080F]">
              Workflow
            </a>
            <a href="#telemetry" className="hover:text-[#05080F]">
              Snapshot
            </a>
            <Link
              to={primaryDestination}
              className="font-bold text-[#0070F3] hover:text-[#005DD1]"
            >
              {primaryActionLabel}
            </Link>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
