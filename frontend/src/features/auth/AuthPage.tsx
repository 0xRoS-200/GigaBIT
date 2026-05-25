import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { InteractiveBackground } from '../../components/ui/InteractiveBackground';

export const AuthPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const MAX_WIDTH = 400;
          const MAX_HEIGHT = 400;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }
          canvas.width = width;
          canvas.height = height;
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.7)); // reduce quality for optimized storage
        };
      };
      reader.onerror = err => reject(err);
    });
  };

  const dataURLToBlob = (dataUrl: string) => {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
      } else {
        let finalPhotoUrl = '';
        if (photoFile) {
          try {
            const compressedDataUrl = await compressImage(photoFile);
            const blob = dataURLToBlob(compressedDataUrl);
            const fileName = `${Date.now()}_${photoFile.name}`;
            
            const { error: uploadError } = await supabase.storage
              .from('avatars')
              .upload(fileName, blob, { contentType: 'image/jpeg' });
              
            if (uploadError) throw uploadError;
            
            const { data: publicUrlData } = supabase.storage
              .from('avatars')
              .getPublicUrl(fileName);
              
            finalPhotoUrl = publicUrlData.publicUrl;
          } catch (uploadErr) {
            console.error("Failed to upload photo", uploadErr);
            throw new Error("Failed to upload profile photo. Make sure the 'avatars' bucket exists and is public.");
          }
        }

        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: `${firstName} ${surname}`.trim(),
              photo_url: finalPhotoUrl
            }
          }
        });

        if (signUpError) throw signUpError;

        if (!data.session) {
          setSuccessMsg("Account created! Please check your email to verify your account.");
        }
      }
    } catch (err: unknown) {
      const error = err as Error;
      setError(error.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center font-sans text-white">
      
      <InteractiveBackground />

      {/* Sleek Dark Auth Card */}
      <div className="z-10 relative w-full max-w-md px-10 py-12 bg-[#09090b] border border-[#27272a] rounded-3xl shadow-[0_0_50px_rgba(16,185,129,0.15)] flex flex-col items-center">
        
        <div className="mb-8 text-center w-full">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-emerald-900/20 flex items-center justify-center border border-emerald-500/30 shadow-inner">
            <img src="/bitlogo.png" className="w-10 h-10 object-contain" alt="BIT Logo" />
          </div>
          <h1 className="text-3xl font-black tracking-tight mb-2 text-white">
            Giga<span className="text-emerald-400">BIT</span>
          </h1>
          <p className="text-sm text-zinc-400 font-medium">
            {isLogin ? 'Sign in to the Workspace' : 'Create your Hackathon Account'}
          </p>
        </div>

        <div className="w-full">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {successMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm p-3 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <p>{successMsg}</p>
              </div>
            )}

            {!isLogin && (
              <>
                <div className="flex gap-3">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <label className="text-sm font-medium text-zinc-400 ml-1">First Name</label>
                    <input 
                      type="text" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-[#18181b] border border-[#27272a] focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none rounded-xl px-4 py-3 text-white transition-all placeholder:text-zinc-600"
                      placeholder="John"
                      required={!isLogin}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <label className="text-sm font-medium text-zinc-400 ml-1">Surname</label>
                    <input 
                      type="text" 
                      value={surname}
                      onChange={(e) => setSurname(e.target.value)}
                      className="w-full bg-[#18181b] border border-[#27272a] focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none rounded-xl px-4 py-3 text-white transition-all placeholder:text-zinc-600"
                      placeholder="Doe"
                      required={!isLogin}
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-zinc-400 ml-1">Profile Photo</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                    className="w-full bg-[#18181b] border border-[#27272a] focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none rounded-xl px-4 py-2.5 text-white transition-all file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-400/10 file:text-emerald-400 hover:file:bg-emerald-400/20"
                  />
                </div>
              </>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-zinc-400 ml-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#18181b] border border-[#27272a] focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none rounded-xl px-4 py-3 text-white transition-all placeholder:text-zinc-600"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-zinc-400 ml-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#18181b] border border-[#27272a] focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none rounded-xl px-4 py-3 text-white transition-all placeholder:text-zinc-600"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="mt-2 w-full bg-emerald-400 hover:bg-emerald-500 text-black font-bold rounded-xl px-4 py-3.5 transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(52,211,153,0.3)] disabled:opacity-50"
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-zinc-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="ml-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
