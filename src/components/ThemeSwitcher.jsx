import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const pretty = {
  'theme-light': 'Light',
  'theme-dark': 'Dark',
  'theme-gradient': 'Gradient',
  'theme-ocean': 'Ocean'
};

export default function ThemeSwitcher() {
  const { theme, setTheme, themes } = useContext(ThemeContext);

  if (!themes || !setTheme) return null;

  return (
    <div className="inline-flex items-center gap-2">
      <label className="text-sm text-gray-500" htmlFor="theme-select">
        Theme
      </label>
      <select
        id="theme-select"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="border rounded px-2 py-1 text-sm"
        aria-label="Select theme"
      >
        {themes.map((t) => (
          <option value={t} key={t}>
            {pretty[t] || t}
          </option>
        ))}
      </select>
    </div>
  );
}
