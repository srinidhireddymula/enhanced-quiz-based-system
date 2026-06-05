import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Flame, User, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error("Please fill in all details.");
      return;
    }

    if (password.length < 6) {
      toast.error("Secret credentials must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Secret credentials do not match.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await signup(name, email, password);
      if (res && res.success) {
        navigate('/');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg relative overflow-hidden flex items-center justify-center px-4 py-12">
      {/* Background Glowing Blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '9s' }} />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '11s' }} />

      <div className="max-w-md w-full relative z-10 animate-page">
        {/* Branding Header */}
        <div className="text-center mb-8">
          <div className="inline-flex bg-gradient-to-tr from-primary to-accent p-3.5 rounded-2xl text-white shadow-xl hover:scale-110 active:rotate-12 transition-all duration-300 mb-4 cursor-pointer">
            <Flame className="h-8 w-8 animate-pulse" />
          </div>
          <h1 className="font-headings font-extrabold text-3xl tracking-tight text-white mb-2">
            Create an Account
          </h1>
          <p className="text-sm text-text-muted">
            Start compiling custom AI quizzes and track mastery analytics.
          </p>
        </div>

        {/* Glassmorphic Form Card */}
        <div className="bg-surface/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-2xl relative">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-text-muted block">
                Your Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                  <User className="h-5 w-5" />
                </div>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full bg-surface-2/40 border border-border/80 text-white rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary placeholder-text-muted/50 transition-all font-semibold"
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-text-muted block">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-surface-2/40 border border-border/80 text-white rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary placeholder-text-muted/50 transition-all font-semibold"
                  required
                />
              </div>
            </div>

            {/* Secret Credentials */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-text-muted block">
                Secret Credentials
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full bg-surface-2/40 border border-border/80 text-white rounded-xl pl-11 pr-11 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary placeholder-text-muted/50 transition-all font-semibold"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-white transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Secret Credentials */}
            <div className="space-y-1.5">
              <label htmlFor="confirmPassword" className="text-xs font-bold uppercase tracking-wider text-text-muted block">
                Confirm Credentials
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter secret credentials"
                  className="w-full bg-surface-2/40 border border-border/80 text-white rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary placeholder-text-muted/50 transition-all font-semibold"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-primary to-emerald-600 text-white font-extrabold py-3 px-4 rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/30 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center space-x-2 mt-4"
            >
              <span>{submitting ? 'Creating Profile...' : 'Complete Signup'}</span>
              {!submitting && <ArrowRight className="h-5 w-5" />}
            </button>
          </form>

          {/* Toggle form footer */}
          <div className="border-t border-border/50 mt-6 pt-6 text-center">
            <span className="text-xs text-text-muted font-semibold">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:text-emerald-300 font-bold hover:underline transition-colors ml-1">
                Log In
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
