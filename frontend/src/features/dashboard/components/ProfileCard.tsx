import { useState } from 'react';
import { MapPin, Globe as Linkedin, Globe as Github, Eye, Pencil } from 'lucide-react';
import { useProfile } from '../../../hooks/useProfile';
import { ProfileSettingsModal } from './ProfileSettingsModal';

export function ProfileCard() {
  const { profile, loading } = useProfile();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const name = profile?.name || "Guest User";
  const email = profile?.email || "No Email";

  return (
    <div className="bg-bg-panel border border-border-muted rounded-3xl overflow-hidden shadow-2xl w-full md:w-[320px] flex-shrink-0 flex flex-col relative group transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      
      {/* Background Banner */}
      <div className="relative h-36 w-full overflow-hidden">
        {/* Abstract Base */}
        <div 
          className="absolute inset-0"
          style={{ 
            background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
            opacity: 0.85
          }}
        />
        {/* Glow Effects */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 blur-2xl rounded-full mix-blend-overlay" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-black/20 blur-xl rounded-full mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-panel to-transparent" />
      </div>

      {/* Avatar Container */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20">
        <div className="relative">
          {/* Glowing Ring */}
          <div className="absolute inset-0 rounded-full blur-md opacity-50 scale-110 bg-gradient-to-br from-accent-primary to-accent-secondary" />
          <img
            src={profile?.photo_url ? profile.photo_url : (profile?.name ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(profile.name)}` : "https://api.dicebear.com/7.x/avataaars/svg?seed=guest")}
            alt={name}
            className="relative w-24 h-24 rounded-full border-[3px] border-bg-panel object-cover z-10 shadow-xl bg-bg-input"
          />
          {/* Status Indicator */}
          <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-[3px] border-bg-panel rounded-full z-20" />
        </div>
      </div>

      <div className="pt-14 px-6 pb-6 flex flex-col flex-1 relative z-10">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-text-base tracking-tight mb-1">
            {loading ? "Loading..." : name}
          </h2>
          <p className="text-text-muted text-sm font-medium">{loading ? "" : email}</p>
        </div>

        {profile ? (
          <>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="w-full relative overflow-hidden group/btn bg-bg-input text-text-base py-2.5 rounded-xl flex items-center justify-center gap-2 mb-6 text-sm font-semibold border border-border-muted transition-all duration-300 hover:border-accent-primary hover:text-white hover:shadow-lg"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-accent-primary to-accent-secondary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 z-0" />
              <Pencil className="w-4 h-4 relative z-10" /> 
              <span className="relative z-10">Edit Profile</span>
            </button>

            <div className="space-y-6">
          {/* Info */}
          <div>
            <h3 className="text-[11px] font-bold text-text-dim tracking-widest mb-3 uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-primary" />
              Information
            </h3>
            <div className="space-y-3.5 text-[13px] font-medium">
              <div className="flex items-center gap-3 text-text-muted hover:text-text-base transition-colors cursor-pointer group/link">
                <div className="w-7 h-7 rounded-lg bg-bg-input flex items-center justify-center group-hover/link:bg-accent-primary/10 group-hover/link:text-accent-primary transition-colors">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                {profile.location || 'Add Location'}
              </div>
              <div className="flex items-center gap-3 text-text-muted hover:text-text-base transition-colors cursor-pointer group/link">
                <div className="w-7 h-7 rounded-lg bg-bg-input flex items-center justify-center group-hover/link:bg-accent-primary/10 group-hover/link:text-accent-primary transition-colors">
                  <Linkedin className="w-3.5 h-3.5" />
                </div>
                {profile.linkedin || 'Add LinkedIn'}
              </div>
              <div className="flex items-center gap-3 text-text-muted hover:text-text-base transition-colors cursor-pointer group/link">
                <div className="w-7 h-7 rounded-lg bg-bg-input flex items-center justify-center group-hover/link:bg-accent-primary/10 group-hover/link:text-accent-primary transition-colors">
                  <Github className="w-3.5 h-3.5" />
                </div>
                {profile.github || 'Add GitHub'}
              </div>
            </div>
          </div>

          {/* Top Skills */}
          <div>
             <h3 className="text-[11px] font-bold text-text-dim tracking-widest mb-3 uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Top Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills ? profile.skills.split(',').map(skill => skill.trim()).filter(Boolean).map((skill, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-lg text-xs font-semibold hover:bg-accent-primary hover:text-white transition-all cursor-pointer hover:-translate-y-0.5">
                  {skill}
                </span>
              )) : (
                <span className="text-text-dim text-xs italic">No skills added yet.</span>
              )}
            </div>
          </div>
        </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center mt-4 border-t border-border-muted pt-8">
            <div className="w-12 h-12 bg-bg-input rounded-full flex items-center justify-center mb-4 border border-border-subtle">
              <Eye className="w-6 h-6 text-text-dim" />
            </div>
            <p className="text-text-muted text-sm font-medium px-4">
              Create an account or sign in to track your progress and build your profile!
            </p>
          </div>
        )}
      </div>

      <ProfileSettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
}
