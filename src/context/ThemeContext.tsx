import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Animated } from 'react-native';
import { loadString, saveString } from '../utils/storage';
import { Colors } from '../constants/theme';

const STORAGE_KEY = 'app_theme';

type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
    mode: ThemeMode;
    colors: typeof Colors.light | typeof Colors.dark;
    animValue: Animated.Value;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>('light');
    const animValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const load = async () => {
            try {
                const saved = await loadString(STORAGE_KEY, 'light');
                if (saved === 'dark') {
                    setMode('dark');
                    animValue.setValue(1);
                }
            } catch (e) {
                console.error('Failed to load theme', e);
            }
        };
        load();
    }, []);

    const toggleTheme = useCallback(() => {
        setMode((prev) => {
            const next: ThemeMode = prev === 'light' ? 'dark' : 'light';

            // Animate to new value
            Animated.timing(animValue, {
                toValue: next === 'dark' ? 1 : 0,
                duration: 300,
                useNativeDriver: false, // colors can't use native driver
            }).start();

            // Persist
            saveString(STORAGE_KEY, next).catch(console.error);

            return next;
        });
    }, []);

    const value: ThemeContextValue = {
        mode,
        colors: Colors[mode],
        animValue,
        toggleTheme,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}