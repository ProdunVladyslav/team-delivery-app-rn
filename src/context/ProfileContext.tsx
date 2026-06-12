import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { loadJson, saveJson } from '../utils/storage';

const STORAGE_KEY = 'profile_data';

export interface ProfileData {
  name: string;
  phone: string;
  address: string;
}

interface ProfileContextValue {
  profile: ProfileData;
  isLoaded: boolean;
  hasDeliveryAddress: boolean;
  isPhoneValid: boolean;
  updateProfile: (fields: Partial<ProfileData>) => Promise<void>;
}

const defaultProfile: ProfileData = {
  name: '',
  phone: '',
  address: '',
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadJson<ProfileData>(STORAGE_KEY, defaultProfile).then((data) => {
      if (!cancelled) {
        setProfile(data);
        setIsLoaded(true);
      }
    });
    return () => { cancelled = true; };
  }, []);

  const updateProfile = useCallback(async (fields: Partial<ProfileData>) => {
    setProfile((prev) => {
      const next = { ...prev, ...fields };
      saveJson(STORAGE_KEY, next).catch(() => {});
      return next;
    });
  }, []);

  const hasDeliveryAddress = useMemo(() => profile.address.trim().length > 0, [profile.address]);
  const isPhoneValid = useMemo(() => profile.phone.replace(/\D/g, '').length >= 10, [profile.phone]);

  const value: ProfileContextValue = {
    profile,
    isLoaded,
    hasDeliveryAddress,
    isPhoneValid,
    updateProfile,
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside <ProfileProvider>');
  return ctx;
}
