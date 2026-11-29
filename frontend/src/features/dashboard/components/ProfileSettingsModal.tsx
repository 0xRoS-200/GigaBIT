import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Save, MapPin, Globe as GlobeIcon, Code2, User } from 'lucide-react';
import { useProfile } from '../../../hooks/useProfile';

const AVATAR_SIZE = 256;

// Profile photos are stored as data URLs in the database and sent on every profile save and load,
// so scale the picked image down to a small JPEG instead of keeping the multi-MB original.
async function shrinkImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, AVATAR_SIZE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.85);
}

interface ProfileSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileSettingsModal: React.FC<ProfileSettingsModalProps> = ({ isOpen, onClose }) => {
  const { profile, updateProfile } = useProfile();
  
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [skills, setSkills] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile && isOpen) {
      setName(profile.name || '');
      setLocation(profile.location || '');
      setLinkedin(profile.linkedin || '');
      setGithub(profile.github || '');
      setSkills(profile.skills || '');
      setPhotoUrl(profile.photo_url || '');
    }
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await updateProfile({ name, location, linkedin, github, skills, photo_url: photoUrl });
    setLoading(false);
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-bg-panel border border-border-muted rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden relative" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-border-muted flex justify-between items-center">
          <h2 className="text-xl font-bold text-text-base">Profile Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-bg-hover rounded-lg transition-colors text-text-muted hover:text-text-base">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto hide-scrollbar">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text-muted flex items-center gap-2">
              <User className="w-4 h-4 text-text-dim" /> Name
            </label>
            <input 
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full bg-bg-input border border-border-subtle rounded-xl px-4 py-2.5 text-text-base placeholder-text-dim focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text-muted flex items-center gap-2">
              <GlobeIcon className="w-4 h-4 text-text-dim" /> Profile Photo
            </label>
            <div className="flex items-center gap-3">
              {photoUrl && (
                <img src={photoUrl} alt="Preview" className="w-10 h-10 rounded-full object-cover border border-border-subtle" />
              )}
              <input 
                type="file" 
                accept="image/*"
                onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) void shrinkImage(file).then(setPhotoUrl);
                }}
                className="w-full bg-bg-input border border-border-subtle rounded-xl px-4 py-2.5 text-text-base placeholder-text-dim focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent-primary/10 file:text-accent-primary hover:file:bg-accent-primary/20"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text-muted flex items-center gap-2">
              <MapPin className="w-4 h-4 text-text-dim" /> Location
            </label>
            <input 
              type="text" 
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="e.g. New Delhi, India"
              className="w-full bg-bg-input border border-border-subtle rounded-xl px-4 py-2.5 text-text-base placeholder-text-dim focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text-muted flex items-center gap-2">
              <GlobeIcon className="w-4 h-4 text-text-dim" /> LinkedIn URL
            </label>
            <input 
              type="text" 
              value={linkedin}
              onChange={e => setLinkedin(e.target.value)}
              placeholder="e.g. linkedin.com/in/username"
              className="w-full bg-bg-input border border-border-subtle rounded-xl px-4 py-2.5 text-text-base placeholder-text-dim focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text-muted flex items-center gap-2">
              <GlobeIcon className="w-4 h-4 text-text-dim" /> GitHub URL
            </label>
            <input 
              type="text" 
              value={github}
              onChange={e => setGithub(e.target.value)}
              placeholder="e.g. github.com/username"
              className="w-full bg-bg-input border border-border-subtle rounded-xl px-4 py-2.5 text-text-base placeholder-text-dim focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text-muted flex items-center gap-2">
              <Code2 className="w-4 h-4 text-text-dim" /> Top Skills (comma separated)
            </label>
            <input 
              type="text" 
              value={skills}
              onChange={e => setSkills(e.target.value)}
              placeholder="e.g. React, Node.js, Python, PostgreSQL"
              className="w-full bg-bg-input border border-border-subtle rounded-xl px-4 py-2.5 text-text-base placeholder-text-dim focus:border-accent-primary focus:ring-1 focus:ring-accent-primary outline-none transition-all"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-text-muted hover:text-text-base transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-accent-primary hover:bg-orange-500 text-black font-bold text-sm rounded-xl shadow-[0_0_15px_rgba(251,146,60,0.3)] transition-all flex items-center gap-2"
            >
              {loading ? "Saving..." : <><Save className="w-4 h-4" /> Save Profile</>}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};
