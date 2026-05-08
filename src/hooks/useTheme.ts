import { useTheme as useNextTheme } from 'next-themes';

type Theme = 'dark' | 'light';

export const useTheme = () => {
  const { theme, resolvedTheme, setTheme } = useNextTheme();
  const activeTheme = (theme === 'system' ? resolvedTheme : theme) === 'light' ? 'light' : 'dark';

  const toggleTheme = () => setTheme(activeTheme === 'dark' ? 'light' : 'dark');

  return {
    theme: activeTheme as Theme,
    toggleTheme,
    setTheme: (value: Theme) => setTheme(value),
  };
};
