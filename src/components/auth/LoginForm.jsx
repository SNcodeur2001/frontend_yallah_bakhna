import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Eye, EyeOff, LogIn } from 'lucide-react';

const LoginForm = () => {
  const { login, loading, error } = useAuth();
  const [formData, setFormData] = useState({
    login: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background with vibrant gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-400 via-accent-400 to-secondary-400 animate-pulse-slow"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/20"></div>

      {/* Floating shapes for visual interest */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-white/20 rounded-full blur-xl animate-bounce-subtle"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-primary-300/30 rounded-full blur-lg animate-bounce-subtle" style={{animationDelay: '1s'}}></div>

      <div className="relative max-w-md w-full space-y-8 fade-in">
        {/* Header with gradient text */}
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center shadow-2xl mb-6">
            <LogIn className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-secondary-900 mb-2">
            Bienvenue
          </h2>
          <p className="text-secondary-600 text-lg">
            Connectez-vous à votre compte Yallah Bakhna
          </p>
        </div>

        {/* Login Form Card */}
        <div className="card-glass slide-up shadow-2xl">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-gradient-to-r from-danger-50 to-danger-100 border border-danger-200 rounded-xl p-4 slide-up">
                <p className="text-sm text-danger-700 font-medium">{error}</p>
              </div>
            )}

            <div className="space-y-5">
              <div className="input-group">
                <label className="form-label">Adresse email</label>
                <div className="relative">
                  <input
                    type="email"
                    value={formData.login}
                    onChange={(e) => setFormData({...formData, login: e.target.value})}
                    className="form-input pl-12"
                    placeholder="votre@email.com"
                    required
                  />
                  <div className="input-icon">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="input-group">
                <label className="form-label">Mot de passe</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="form-input pr-12"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-secondary-400 hover:text-secondary-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                  <div className="input-icon">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary text-base font-semibold"
            >
              {loading ? (
                <>
                  <div className="spinner w-5 h-5 mr-2"></div>
                  <span>Connexion en cours...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  <span>Se connecter</span>
                </>
              )}
            </button>

            <div className="text-center pt-4 border-t border-secondary-200">
              <a
                href="/register"
                className="text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200 inline-flex items-center gap-2"
              >
                <span>Pas de compte ?</span>
                <span className="font-semibold">S'inscrire</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center text-secondary-500 text-sm">
          <p>© 2024 Yallah Bakhna. Tous droits réservés.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;