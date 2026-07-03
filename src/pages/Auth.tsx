import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Briefcase, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import Starfield from '@/components/landing/Starfield';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('investor');
  const [isLoading, setIsLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(email, password, role);
        toast({ title: 'Welcome back!', description: 'Successfully logged in.' });
      } else {
        await signup(email, password, name, role);
        toast({ title: 'Account created!', description: 'Welcome to FundX.' });
      }
      navigate('/home');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden cosmic-bg">
      <Starfield />
      {/* Hero Section */}
      <div className="relative px-6 pt-16 pb-16">
        <div className="absolute inset-0 bg-gradient-to-b from-electric/10 via-background to-background" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-md">

          <Link to="/" className="font-display mb-8 inline-block text-xl font-bold tracking-tight text-foreground">
            Fund<span className="text-electric">X</span>
          </Link>
          <h1 className="font-display mb-3 text-3xl font-bold text-foreground">
            {isLogin ? 'Welcome back' : 'Join FundX'}
          </h1>
          <p className="text-white/60 text-lg">
            {isLogin ?
            'Continue discovering the next big startups' :
            'Connect with founders and investors worldwide'}
          </p>
        </motion.div>
      </div>

      {/* Form Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex-1 px-6 -mt-4">

        <div className="mx-auto max-w-md rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection - Always show */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                {isLogin ? 'Sign in as' : 'I am a'}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <RoleCard
                  icon={TrendingUp}
                  label="Investor"
                  description="Discover startups"
                  isSelected={role === 'investor'}
                  onClick={() => setRole('investor')} />

                <RoleCard
                  icon={Briefcase}
                  label="Founder"
                  description="Pitch your startup"
                  isSelected={role === 'founder'}
                  onClick={() => setRole('founder')} />

              </div>
            </div>

            {!isLogin &&
            <>
                {/* Name Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                    <Input
                    type="text"
                    placeholder="Maya Okonkwo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 bg-white/[0.04] border-white/[0.1] rounded-xl"
                    required />

                  </div>
                </div>
              </>
            }

            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-white/[0.04] border-white/[0.1] rounded-xl"
                  required />

              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-white/[0.04] border-white/[0.1] rounded-xl"
                  required />

              </div>
            </div>

            <Button
              type="submit"
              className="w-full rounded-full gradient-accent"
              size="lg"
              disabled={isLoading}>

              {isLoading ?
              <span className="animate-pulse">Please wait...</span> :

              <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </>
              }
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-white/50 hover:text-foreground transition-colors">

              {isLogin ?
              <>
                  Don't have an account?{' '}
                  <span className="font-semibold text-primary">Sign up</span>
                </> :

              <>
                  Already have an account?{' '}
                  <span className="font-semibold text-primary">Sign in</span>
                </>
              }
            </button>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <div className="px-6 py-8 text-center">
        <p className="text-xs text-white/40">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>);

}

function RoleCard({
  icon: Icon,
  label,
  description,
  isSelected,
  onClick






}: {icon: typeof TrendingUp;label: string;description: string;isSelected: boolean;onClick: () => void;}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all backdrop-blur-xl',
        isSelected ?
        'border-primary bg-primary/10' :
        'border-white/[0.1] bg-white/[0.02] hover:border-primary/50'
      )}>

      <div
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-lg',
          isSelected ? 'bg-primary text-primary-foreground' : 'bg-white/[0.05] text-white/60'
        )}>

        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-semibold text-foreground">{label}</p>
        <p className="text-xs text-white/50">{description}</p>
      </div>
    </motion.button>);

}