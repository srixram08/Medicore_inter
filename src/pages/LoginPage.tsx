import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { Logo } from '../components/ui/Logo';
import { Modal } from '../components/ui/Modal';
import { SkeletonBlock } from '../components/ui/Skeleton';
import { PWAInstallButton } from '../components/pwa/PWAInstallButton';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { useReducedMotion } from '../hooks/useReducedMotion';

const MedicalHeartScene = lazy(() => import('../features/auth/MedicalHeartScene'));

function SceneSkeleton() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#EEF5FF] p-8">
      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#0070F3]/20 bg-white/80">
        <SkeletonBlock className="h-24 w-24 rounded-full" />
      </div>
      <SkeletonBlock className="mt-6 h-4 w-48" />
      <SkeletonBlock className="mt-2 h-3 w-36" />
    </div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const reducedMotion = useReducedMotion();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shakeForm, setShakeForm] = useState(false);

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Forgot password modal state
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validate = () => {
    let valid = true;
    setEmailError('');
    setPasswordError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError('Administrator email is required.');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Enter a valid email address.');
      valid = false;
    }

    if (!password) {
      setPasswordError('Password is required.');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      valid = false;
    }

    return valid;
  };

  const triggerShake = () => {
    setShakeForm(false);
    window.requestAnimationFrame(() => {
      setShakeForm(true);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      triggerShake();
      return;
    }

    setIsSubmitting(true);
    const res = await login(email, password, rememberMe);
    setIsSubmitting(false);

    if (!res.ok) {
      triggerShake();
      showToast({
        type: 'error',
        title: 'Authentication Failed',
        message: res.error || 'Incorrect email or password.',
      });
      return;
    }

    showToast({
      type: 'success',
      title: 'Welcome back, Administrator',
      message: 'Session verified. Opening MediCore 3D robotics console.',
    });
    navigate('/dashboard', { replace: true });
  };

  const fillDemoCredentials = () => {
    setEmail('admin@medicore.demo');
    setPassword('Demo@1234');
    setEmailError('');
    setPasswordError('');
    showToast({
      type: 'info',
      title: 'Demo credentials filled',
      message: 'Click Sign In to enter the hospital console.',
    });
  };

  const handleOneClickDemoLogin = async () => {
    setEmail('admin@medicore.demo');
    setPassword('Demo@1234');
    setEmailError('');
    setPasswordError('');
    setIsSubmitting(true);
    const res = await login('admin@medicore.demo', 'Demo@1234', rememberMe);
    setIsSubmitting(false);
    if (res.ok) {
      showToast({
        type: 'success',
        title: 'Demo Session Active',
        message: 'Entered MediCore 3D hospital console.',
      });
      navigate('/dashboard', { replace: true });
    }
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = resetEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setResetError('Please enter a valid institutional email address.');
      return;
    }
    setResetError('');
    setResetSent(true);
    showToast({
      type: 'success',
      title: 'Recovery instructions sent',
      message: `Password reset link dispatched to ${trimmed}.`,
    });
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="relative min-h-screen w-full overflow-x-hidden bg-[#EEF5FF] text-[#05080F]"
    >
      {/* Full-Bleed 3D Robotics & Cardiac Animation Behind Login Details */}
      <div className="fixed inset-0 z-0">
        <Suspense fallback={<SceneSkeleton />}>
          <MedicalHeartScene />
        </Suspense>
      </div>

      {/* Subtle Ambient Sweeping ECG Framing Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-[14%] z-[2] opacity-35"
      >
        <svg viewBox="0 0 1440 80" className="h-16 w-full overflow-visible">
          <path
            d="M0 44 L180 44 L200 44 L214 28 L228 44 L260 44 L274 56 L292 8 L312 74 L330 34 L350 44 L660 44 L680 44 L694 28 L708 44 L740 44 L754 56 L772 8 L792 74 L810 34 L830 44 L1120 44 L1140 44 L1154 28 L1168 44 L1200 44 L1214 56 L1232 8 L1252 74 L1270 34 L1290 44 L1440 44"
            fill="none"
            stroke="#0070F3"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={reducedMotion ? undefined : 'animate-ecg-dash'}
          />
        </svg>
      </div>

      {/* Foreground Layer (pointer-events-none lets backdrop & camera dock stay interactive) */}
      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col justify-between px-4 py-5 sm:px-8 lg:px-12 lg:py-8">
        {/* Top Bar */}
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between gap-3"
        >
          <div className="pointer-events-auto flex items-center gap-2.5">
            <Link
              to="/"
              className="rounded-xl border border-white/90 bg-white/80 px-3.5 py-2 shadow-sm shadow-[#0070F3]/10 backdrop-blur-sm transition-colors hover:bg-white"
              aria-label="Back to MediCore 3D landing page"
            >
              <Logo />
            </Link>
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-xl border border-white/90 bg-white/80 px-3 py-2.5 text-xs font-bold text-[#05080F] shadow-sm shadow-[#0070F3]/10 backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0070F3] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Overview</span>
            </Link>
          </div>

          <div className="pointer-events-auto flex items-center gap-3">
            <div className="hidden rounded-xl border border-white/90 bg-white/80 px-3.5 py-2 text-right shadow-sm shadow-[#0070F3]/10 backdrop-blur-sm md:block">
              <p className="font-display text-xs font-bold text-[#000000]">
                Biomechatronic Cardiac &amp; Surgical Telemetry
              </p>
              <p className="text-[11px] font-medium text-[#1E293B]">
                Move cursor to inspect · Precision WebGL unit
              </p>
            </div>
            <PWAInstallButton />
          </div>
        </motion.header>

        {/* Centered Translucent Login Card Over 3D Robotics Scene */}
        <main className="my-4 flex flex-1 items-center justify-center sm:my-6">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: reducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto relative w-full max-w-[434px] overflow-hidden rounded-2xl border border-white/95 bg-white/62 p-5 shadow-[0_24px_70px_rgba(0,112,243,0.18)] ring-1 ring-[#0070F3]/15 backdrop-blur-[5px] sm:p-7"
          >
            {/* Top Telemetry Scan Shimmer Bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] overflow-hidden bg-[#DCE8F7]/60"
            >
              <div
                className={`h-full w-1/2 bg-gradient-to-r from-transparent via-[#0070F3] to-transparent ${
                  reducedMotion ? '' : 'animate-scan-shimmer'
                }`}
              />
            </div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: reducedMotion ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5"
            >
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#000000] text-balance sm:text-[26px]">
                Surgical Robotics &amp; Hospital Sign In
              </h1>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#1E293B]">
                Access automated ward telemetry, surgical rosters, patient registries, and clinical
                billing controls.
              </p>
            </motion.div>

            <form
              onSubmit={handleSubmit}
              noValidate
              onAnimationEnd={() => setShakeForm(false)}
              className={`space-y-4 ${shakeForm ? 'animate-shake' : ''}`}
            >
              <div>
                <label htmlFor="login-email" className="mb-1.5 block text-xs font-bold text-[#000000]">
                  Institutional Email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1E293B]"
                    aria-hidden="true"
                  />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="admin@medicore.demo"
                    aria-invalid={Boolean(emailError)}
                    className={`w-full rounded-xl border bg-white/92 py-2.5 pr-4 pl-10 text-sm font-medium text-[#000000] placeholder-[#475569] transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]/40 ${
                      emailError
                        ? 'border-[#E11D48] focus:border-[#E11D48]'
                        : 'border-[#94A3B8]/80 focus:border-[#0070F3]'
                    }`}
                  />
                </div>
                {emailError && (
                  <p className="mt-1.5 text-xs font-semibold text-[#E11D48]" role="alert">
                    {emailError}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-xs font-bold text-[#000000]">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1E293B]"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError('');
                    }}
                    placeholder="Enter your password"
                    aria-invalid={Boolean(passwordError)}
                    className={`w-full rounded-xl border bg-white/92 py-2.5 pr-11 pl-10 text-sm font-medium text-[#000000] placeholder-[#475569] transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]/40 ${
                      passwordError
                        ? 'border-[#E11D48] focus:border-[#E11D48]'
                        : 'border-[#94A3B8]/80 focus:border-[#0070F3]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1.5 text-[#1E293B] transition-colors hover:bg-[#EBF4FF] hover:text-[#0070F3]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {passwordError && (
                  <p className="mt-1.5 text-xs font-semibold text-[#E11D48]" role="alert">
                    {passwordError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#1E293B] select-none hover:text-[#000000]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-[#64748B] bg-white accent-[#0070F3]"
                  />
                  <span>Remember session</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(email);
                    setResetSent(false);
                    setResetError('');
                    setForgotOpen(true);
                  }}
                  className="text-xs font-bold text-[#0070F3] transition-colors hover:text-[#005DD1]"
                >
                  Forgot password?
                </button>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={reducedMotion ? undefined : { y: -1 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0070F3] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#0070F3]/25 transition-colors hover:bg-[#005DD1] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verifying credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Demo Access Hint */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: reducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 rounded-xl border border-[#93C5FD] bg-white/78 p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#000000]">
                  <KeyRound className="h-3.5 w-3.5 text-[#0070F3]" />
                  <span>Demo Access</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="whitespace-nowrap rounded-lg border border-[#60A5FA] bg-white px-2.5 py-1 text-xs font-bold text-[#0070F3] transition-colors hover:bg-[#EFF6FF]"
                  >
                    Auto-fill
                  </button>
                  <motion.button
                    type="button"
                    whileHover={reducedMotion ? undefined : { y: -1 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                    onClick={handleOneClickDemoLogin}
                    className="whitespace-nowrap rounded-lg bg-[#0070F3] px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-[#005DD1]"
                  >
                    Demo Sign In
                  </motion.button>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1 text-xs font-medium text-[#1E293B] sm:grid-cols-2">
                <div>
                  <span>Email: </span>
                  <span className="font-mono font-bold text-[#000000]">admin@medicore.demo</span>
                </div>
                <div>
                  <span>Password: </span>
                  <span className="font-mono font-bold text-[#000000]">Demo@1234</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </main>

        {/* Bottom-Left Footer */}
        <motion.footer
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: reducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between"
        >
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-xl border border-white/90 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#1E293B] shadow-sm shadow-[#0070F3]/10 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D9F6E]" />
            <span>MediCore Apex Hospital · Precision Robotics Operations Console</span>
          </div>
        </motion.footer>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Administrator Password"
        subtitle="Enter your hospital email to receive recovery instructions."
      >
        {resetSent ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-sm text-[#05080F]">
              <p className="font-bold text-[#047857]">Recovery Email Dispatched</p>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#334155]">
                If <span className="font-mono font-bold text-[#000000]">{resetEmail}</span> matches an active
                hospital administrator account, password reset instructions have been sent.
              </p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="rounded-lg bg-[#0070F3] px-4 py-2 text-xs font-bold text-white hover:bg-[#005DD1]"
              >
                Back to Sign In
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleResetSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="reset-email" className="mb-1.5 block text-xs font-bold text-[#000000]">
                Registered Hospital Email
              </label>
              <input
                id="reset-email"
                type="email"
                value={resetEmail}
                onChange={(e) => {
                  setResetEmail(e.target.value);
                  setResetError('');
                }}
                placeholder="admin@medicore.demo"
                className="w-full rounded-xl border border-[#94A3B8]/80 bg-[#F4F8FF] px-3.5 py-2.5 text-sm font-medium text-[#000000] placeholder-[#475569] focus:border-[#0070F3] focus:bg-white focus:outline-none"
              />
              {resetError && <p className="mt-1.5 text-xs font-semibold text-[#E11D48]">{resetError}</p>}
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#1E293B] hover:text-[#000000]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#0070F3] px-4 py-2 text-xs font-bold text-white hover:bg-[#005DD1]"
              >
                Send Reset Link
              </button>
            </div>
          </form>
        )}
      </Modal>
    </motion.div>
  );
}
