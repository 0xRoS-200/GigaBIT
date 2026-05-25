import { useState, useEffect } from 'react';
import axios from 'axios';
import { supabase } from '../lib/supabase';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  score: number;
  questions_solved: number;
  location?: string;
  linkedin?: string;
  github?: string;
  skills?: string;
  photo_url?: string;
  role?: string;
}

const API_BASE = `http://${window.location.hostname}:8000`;

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        setLoading(false);
        return;
      }

      const res = await axios.get(`${API_BASE}/api/me`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`
        }
      });
      setProfile(res.data);
    } catch (err) {
      console.error("Failed to fetch profile", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const updateProfile = async (updates: Partial<UserProfile>) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) return;

      await axios.put(`${API_BASE}/api/me`, updates, {
        headers: {
          Authorization: `Bearer ${session.access_token}`
        }
      });
      await fetchProfile(); // Reload the profile after updating
    } catch (err) {
      console.error("Failed to update profile", err);
    }
  };

  return { profile, loading, updateProfile };
}
