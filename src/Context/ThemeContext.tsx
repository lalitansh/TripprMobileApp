import React, { createContext, useContext, ReactNode, useState } from 'react';

interface Theme {
  primaryColor: string;
  secondaryColor: string;
}

interface ThemeContextType {
  theme: Theme;
  updateTheme: (primaryColor: string, secondaryColor: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>({
    primaryColor: '#7C1DC9',
    secondaryColor: '#12518C',
  });

  const updateTheme = (primaryColor: string, secondaryColor: string) => {
    setTheme({
      primaryColor,
      secondaryColor,
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};