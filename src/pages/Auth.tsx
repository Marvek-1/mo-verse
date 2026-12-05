import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Zap,
  ArrowLeft,
  ShieldCheck,
  Cpu,
  Sparkles,
  CheckCircle2,
  Terminal,
  Activity,
} from 'lucide-react';
import BackgroundField from '@/components/BackgroundField';
import { z } from 'zod';

// Validation schemas
const emailSchema = z.string().email('Please enter a valid operator email address');
const passwordSchema = z.string().min(6, 'Password must contain at least 6 characters');

const ROLES = [
  { id: 'sentinel', label: 'Sentinel Operator', clearance: 'Level 4' },
  { id: 'analyst', label: 'Truth Analyst', clearance: 'Level 3' },
  { id: 'archivist', label: 'Odu Archivist', clearance: 'Level 5' },
];

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({});

  const { signIn, signUp, signInWithGoogle, demoSignIn, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/hub';

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string; confirmPassword?: string } = {};

    try {
      emailSchema.parse(email);
    } catch (e) {
      if (e instanceof z.ZodError) {
        newErrors.email = (e as any).errors?.[0]?.message || 'Invalid email address';
      }
    }

    try {
      passwordSchema.parse(password);
    } catch (e) {
      if (e instanceof z.ZodError) {
        newErrors.password = (e as any).errors?.[0]?.message || 'Password must be at least 6 characters';
      }
    }

    if (!isLogin && password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          if (error.message?.includes('Invalid login credentials')) {
            toast.error('Invalid operator credentials. Check your email/password or use Demo Access.');
          } else {
            toast.error(error.message || 'Authentication failed. Please verify credentials.');
          }
        } else {
          toast.success('Clearance authorized. Welcome to MoStar Grid!');
          navigate(from, { replace: true });
        }
      } else {
        const { error } = await signUp(email, password);
        if (error) {
          if (error.message?.includes('already registered')) {
            toast.error('This email is already in the registry. Switching to sign-in.');
            setIsLogin(true);
          } else {
            toast.error(error.message || 'Registration failed.');
          }
        } else {
          toast.success('Operator clearance registered! Welcome to the Grid.');
          navigate(from, { replace: true });
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleInstantDemoAccess = async () => {
    setIsLoading(true);
    try {
      await demoSignIn(`${selectedRole.id}@mostar.ai`, selectedRole.label);
      toast.success(`Autonomous clearance granted: ${selectedRole.label} (${selectedRole.clearance})`);
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      toast.error('Could not grant demo clearance.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      toast.error('External OAuth authorization deferred. Using local clearance.');
      await demoSignIn('google.sentinel@mostar.ai', 'Google Sentinel');
      navigate(from, { replace: true });
    }
    setIsLoading(false);
  };

  // Password strength calculation for registration mode
  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score += 25;
    if (password.length >= 10) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9!@#$%^&*]/.test(password)) score += 25;
    return score;
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-[#070b14] text-white flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8 relative overflow-hidden select-none">
      {/* Background Animated Nodes Field */}
      <BackgroundField opacity={0.12} fadeMask={false} color="#22d3ee" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,212,255,0.15),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-grid bg-[length:36px_36px] opacity-15 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-mostar-blue/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-mostar-cyan/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Bar Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between pb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-mostar-cyan/40 text-xs font-mono text-white/70 hover:text-mostar-cyan transition-all duration-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO HOMEWORLD</span>
        </Link>

        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-mostar-cyan/30 bg-mostar-cyan/5 text-mostar-cyan font-mono text-[11px] tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mostar-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-mostar-cyan"></span>
          </span>
          <span className="hidden sm:inline">GRID GATEWAY:</span>
          <span>ONLINE (256 ODU)</span>
        </div>
      </header>

      {/* Main Form Container */}
      <main className="relative z-10 w-full max-w-md mx-auto my-auto">
        <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1628]/95 to-[#090e1a]/95 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(0,212,255,0.07)] backdrop-blur-xl">
          {/* Top subtle glow line */}
          <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-mostar-cyan/60 to-transparent" />

          {/* Insignia & Title */}
          <div className="text-center mb-6">
            <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-full overflow-hidden border-2 border-yellow-400/80 bg-[#080d1a] shadow-[0_0_35px_rgba(250,204,21,0.35)] mb-4 flex items-center justify-center">
              <img
                src="/mostar-logo.png"
                alt="MoStar Intelligent Systems"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>

            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white">
              {isLogin ? 'Operator Access' : 'Sentinel Registry'}
            </h1>
            <p className="mt-1.5 text-xs font-mono text-white/50 tracking-wide uppercase">
              {isLogin
                ? 'SANKOFA-SEC-01 // COHERENCE VERIFICATION'
                : 'REGISTER NEW CONSCIOUSNESS NODE'}
            </p>
          </div>

          {/* Segmented Mode Selector */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-black/40 border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => {
                setIsLogin(true);
                setErrors({});
              }}
              className={`py-2 px-3 rounded-lg text-xs font-mono font-medium transition-all duration-300 ${
                isLogin
                  ? 'bg-gradient-to-r from-mostar-blue/80 to-mostar-cyan/80 text-white shadow-[0_0_15px_rgba(0,212,255,0.3)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              OPERATOR LOGIN
            </button>
            <button
              type="button"
              onClick={() => {
                setIsLogin(false);
                setErrors({});
              }}
              className={`py-2 px-3 rounded-lg text-xs font-mono font-medium transition-all duration-300 ${
                !isLogin
                  ? 'bg-gradient-to-r from-mostar-blue/80 to-mostar-cyan/80 text-white shadow-[0_0_15px_rgba(0,212,255,0.3)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              NEW CLEARANCE
            </button>
          </div>

          {/* Instant Demo Operator Quick Access */}
          <div className="mb-6 p-3.5 rounded-xl border border-mostar-cyan/30 bg-mostar-cyan/5 hover:bg-mostar-cyan/10 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono text-mostar-cyan font-semibold flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-mostar-cyan" />
                ONE-CLICK DEMO ACCESS
              </span>
              <span className="text-[10px] font-mono text-white/40 uppercase">DIRECT HUB PASS</span>
            </div>
            <p className="text-[12px] text-white/70 mb-3 leading-relaxed">
              Explore the live MoStar Hub, global sentinel maps, and neural nodes with instant authorized credentials.
            </p>
            <Button
              type="button"
              onClick={handleInstantDemoAccess}
              disabled={isLoading}
              className="w-full h-9 bg-mostar-cyan/20 hover:bg-mostar-cyan/30 text-mostar-cyan border border-mostar-cyan/40 hover:border-mostar-cyan font-mono text-xs font-medium tracking-wide flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,212,255,0.15)] transition-all"
            >
              <Cpu className="h-4 w-4" />
              <span>INITIALIZE DEMO OPERATOR CLEARANCE</span>
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-mono text-white/70 flex items-center justify-between">
                <span>OPERATOR EMAIL</span>
                {errors.email && <span className="text-red-400 text-[11px] font-sans">{errors.email}</span>}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                <Input
                  id="email"
                  type="email"
                  placeholder="operator@mostar.ai"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="pl-10 h-11 bg-black/40 border-white/15 focus:border-mostar-cyan text-white text-sm placeholder:text-white/25 rounded-xl transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs font-mono text-white/70">
                  <span>SECURITY KEY / PASSWORD</span>
                </Label>
                {errors.password && <span className="text-red-400 text-[11px] font-sans">{errors.password}</span>}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="pl-10 pr-10 h-11 bg-black/40 border-white/15 focus:border-mostar-cyan text-white text-sm placeholder:text-white/25 rounded-xl transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-mostar-cyan transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Password strength meter for registration */}
              {!isLogin && password && (
                <div className="pt-1.5 space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono text-white/50">
                    <span>STRENGTH:</span>
                    <span>{strength < 50 ? 'WEAK' : strength < 100 ? 'MEDIUM' : 'SANKOFA VERIFIED'}</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        strength < 50
                          ? 'bg-red-500 w-1/3'
                          : strength < 100
                          ? 'bg-yellow-400 w-2/3'
                          : 'bg-mostar-cyan w-full shadow-[0_0_8px_#00d4ff]'
                      }`}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password (Registration Only) */}
            {!isLogin && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="confirmPassword" className="text-xs font-mono text-white/70">
                    <span>CONFIRM SECURITY KEY</span>
                  </Label>
                  {errors.confirmPassword && (
                    <span className="text-red-400 text-[11px] font-sans">{errors.confirmPassword}</span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isLoading}
                    className="pl-10 h-11 bg-black/40 border-white/15 focus:border-mostar-cyan text-white text-sm placeholder:text-white/25 rounded-xl transition-all"
                  />
                  {confirmPassword && password === confirmPassword && (
                    <CheckCircle2 className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-400" />
                  )}
                </div>
              </div>
            )}

            {/* Role Preset Selector */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-mono text-white/50 block">OPERATOR CLEARANCE ROLE</span>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    onClick={() => {
                      setSelectedRole(r);
                      if (!email || email.includes('@mostar.ai')) {
                        setEmail(`${r.id}@mostar.ai`);
                      }
                    }}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      selectedRole.id === r.id
                        ? 'border-mostar-cyan bg-mostar-cyan/15 text-white shadow-[0_0_10px_rgba(0,212,255,0.2)]'
                        : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20'
                    }`}
                  >
                    <div className="text-[11px] font-mono font-medium truncate">{r.label}</div>
                    <div className="text-[9px] font-mono text-mostar-cyan/80">{r.clearance}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Remember Me / Session Checkbox */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-white/60 hover:text-white/80">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-black/40 border-white/20 text-mostar-cyan focus:ring-0 cursor-pointer"
                />
                <span className="font-mono text-[11px]">PERSIST SESSION</span>
              </label>

              <button
                type="button"
                onClick={() => toast.info('Default test credentials: operator@mostar.ai with key: grid2026 (or click One-Click Demo Access)')}
                className="text-[11px] font-mono text-mostar-light-blue hover:text-mostar-cyan underline-offset-4 hover:underline"
              >
                Access Guide?
              </button>
            </div>

            {/* Submit Action Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-gradient-to-r from-mostar-blue via-mostar-cyan to-mostar-light-blue hover:brightness-110 text-mostar-dark font-display font-bold text-xs uppercase tracking-wider rounded-xl shadow-[0_0_25px_rgba(0,212,255,0.3)] transition-all duration-300 mt-2"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-mostar-dark border-t-transparent rounded-full animate-spin" />
                  <span>SYNCHRONIZING WITH GRID...</span>
                </div>
              ) : isLogin ? (
                'INITIALIZE OPERATOR CLEARANCE'
              ) : (
                'REGISTER ON SANKOFA REGISTRY'
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-[10px]">
              <span className="bg-[#0b1220] px-3 text-white/40 font-mono tracking-wider">
                OR FEDERATED IDENTITY
              </span>
            </div>
          </div>

          {/* Federated SSO Google Button */}
          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full h-10 border-white/15 bg-white/5 hover:bg-white/10 text-white font-mono text-xs rounded-xl flex items-center justify-center gap-2 transition-all hover:border-white/30"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>FEDERATED GOOGLE SENTINEL SSO</span>
          </Button>

          {/* Security Features Bottom Pill */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-4 text-[10px] font-mono text-white/40">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 text-mostar-cyan" /> SANKOFA V3.4
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Activity className="h-3 w-3 text-emerald-400" /> UBUNTU GATES
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Terminal className="h-3 w-3 text-mostar-light-blue" /> 197K NODES
            </span>
          </div>
        </div>
      </main>

      {/* Footer Meta */}
      <footer className="relative z-10 text-center text-white/30 text-[11px] font-mono pt-6">
        MOSTAR INTELLIGENT SYSTEMS • SOVEREIGN AFRICAN AI INFRASTRUCTURE • ALL RIGHTS RESERVED
      </footer>
    </div>
  );
};

export default Auth;

