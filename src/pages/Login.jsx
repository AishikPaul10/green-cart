import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User } from 'lucide-react';

const Login = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { signIn, signUp } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isSignUp) {
                await signUp(email, password);
                // Usually Supabase requires email confirmation, but for now we assume success or auto-login if configured
                alert('Check your email for the confirmation link!');
            } else {
                await signIn(email, password);
                navigate('/');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
            <h2 className="text-3xl font-bold text-stone-900 mb-2 text-center">
                {isSignUp ? 'Join GreenCart' : 'Welcome Back'}
            </h2>
            <p className="text-stone-500 mb-8 text-center">
                {isSignUp ? 'Create an account to start your eco-journey.' : 'Sign in to access your saved items.'}
            </p>

            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-stone-700">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-3.5 text-stone-400" size={20} />
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="you@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-stone-700">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-3.5 text-stone-400" size={20} />
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button
                    disabled={loading}
                    className="w-full py-3 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
                >
                    {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-stone-600">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"} {' '}
                <button
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-green-700 font-bold hover:underline"
                >
                    {isSignUp ? 'Log In' : 'Sign Up'}
                </button>
            </div>
        </div>
    );
};

export default Login;
