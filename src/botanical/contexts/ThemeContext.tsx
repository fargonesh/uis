import React, { createContext, useCallback, useContext, useState, useEffect } from 'react';
import { FastAverageColor } from 'fast-average-color';

export type Theme = 'light' | 'dark';

export interface ThemeColors {
    ink: string;
    paper: string;
    primary: string;
    secondary: string;
    accent: string;
    gray: string;
}

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    setCustomColor: (key: keyof ThemeColors, value: string) => void;
    extractThemeFromImage: (imageUrl: string) => Promise<void>;
    colors: ThemeColors;
}

const defaultColors: Record<Theme, ThemeColors> = {
    light: {
        ink: '#0a0a0a',
        paper: '#f4f1ea',
        primary: '#ff3300',
        secondary: '#ccff00',
        accent: '#ff6b6b',
        gray: '#e5e5e5'
    },
    dark: {
        ink: '#f4f1ea',
        paper: '#0a0a0a',
        primary: '#ff4d00',
        secondary: '#ccff00',
        accent: '#ff8800',
        gray: '#1a1a1a'
    }
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Helper function to lighten/darken colors
const adjustColor = (hex: string, percent: number): string => {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, (num >> 8 & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255))
        .toString(16).slice(1);
};

// Helper function to get contrasting color
const getContrastingColor = (hex: string): string => {
    const num = parseInt(hex.replace('#', ''), 16);
    const R = num >> 16;
    const G = (num >> 8) & 0x00FF;
    const B = num & 0x0000FF;
    const brightness = (R * 299 + G * 587 + B * 114) / 1000;
    return brightness > 128 ? '#0a0a0a' : '#f4f1ea';
};

export interface ThemeProviderProps {
    children: React.ReactNode;
    /** Override any of the palette colours. */
    colours?: Partial<ThemeColors>;
    /** Extract primary/secondary/accent from this image on mount. */
    image?: string;
    /** Controlled light/dark theme. Omit to let the provider manage it. */
    theme?: Theme;
    /** Initial theme when uncontrolled. */
    defaultTheme?: Theme;
    /**
     * Paint an image behind the subtree. Pass a URL, e.g. the bundled
     * paper texture: import gradient from '@fargone/uis/botanical/gradient.webp'.
     */
    gradient?: string;
    className?: string;
    style?: React.CSSProperties;
}

/**
 * Scopes the Botanical palette to a wrapper element (data-ui="botanical"), so
 * it can live next to the other @fargone/uis systems on the same page.
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children, colours, image, theme: controlledTheme, defaultTheme = 'light', gradient, className, style }) => {
    const [ownTheme, setTheme] = useState<Theme>(defaultTheme);
    const theme = controlledTheme ?? ownTheme;
    const [customColors, setCustomColors] = useState<Partial<ThemeColors>>(colours ?? {});

    useEffect(() => {
        if (colours) setCustomColors(prev => ({ ...prev, ...colours }));
    }, [colours]);

    const extractThemeFromImage = useCallback(async (imageUrl: string) => {
        try {
            const fac = new FastAverageColor();
            const color = await fac.getColorAsync(imageUrl);
            const hex = color.hex;
            // Dominant colour leads; lighter/darker variants fill the other roles.
            setCustomColors(prev => ({
                ...prev,
                primary: hex,
                secondary: adjustColor(hex, 50),
                accent: adjustColor(hex, -30),
            }));
        } catch (error) {
            console.error('Failed to extract colors from image:', error);
        }
    }, []);

    // Extract theme from image on mount if provided
    useEffect(() => {
        if (image) {
            extractThemeFromImage(image);
        }
    }, [image, extractThemeFromImage]);

    const currentColors = { ...defaultColors[theme], ...customColors };
    const vars = {
        '--bio-ink': currentColors.ink,
        '--bio-paper': currentColors.paper,
        '--bio-primary': currentColors.primary,
        '--bio-secondary': currentColors.secondary,
        '--bio-accent': currentColors.accent,
        '--bio-gray': currentColors.gray,
        // Legacy names for backwards compatibility
        '--bio-red': currentColors.primary,
        '--bio-green': currentColors.secondary,
        ...(gradient ? { '--bio-gradient': `url("${gradient}")` } : {}),
    } as React.CSSProperties;

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const setCustomColor = (key: keyof ThemeColors, value: string) => {
        setCustomColors(prev => ({ ...prev, [key]: value }));
    };

    return (
        <ThemeContext.Provider value={{
            theme,
            toggleTheme,
            setCustomColor,
            extractThemeFromImage,
            colors: currentColors
        }}>
            <div
                data-ui="botanical"
                className={[theme === 'dark' ? 'dark' : '', gradient ? 'bio-gradient' : '', className ?? ''].filter(Boolean).join(' ')}
                style={{ ...vars, ...style }}
            >
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};