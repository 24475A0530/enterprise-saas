// Enterprise Tenant Brand & Theme Customizer Component
import React, { useState } from 'react';

export interface ThemeCustomizerProps {
  initialPrimaryColor?: string;
  initialLogoUrl?: string;
  onSave?: (themeConfig: { primaryColor: string; logoUrl: string; isDarkMode: boolean }) => void;
}

export const ThemeCustomizer: React.FC<ThemeCustomizerProps> = ({
  initialPrimaryColor = '#16a34a',
  initialLogoUrl = '',
  onSave
}) => {
  const [primaryColor, setPrimaryColor] = useState(initialPrimaryColor);
  const [logoUrl, setLogoUrl] = useState(initialLogoUrl);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const presetColors = ['#16a34a', '#2563eb', '#7c3aed', '#db2777', '#ea580c', '#0891b2'];

  const handleSave = () => {
    if (onSave) {
      onSave({ primaryColor, logoUrl, isDarkMode });
    }
  };

  return (
    <div className="p-6 rounded-xl border border-slate-800 bg-slate-900 text-slate-200">
      <h3 className="text-lg font-bold text-white mb-2">Tenant Brand & Theme Customizer</h3>
      <p className="text-xs text-slate-400 mb-6">Customize the visual identity of your isolated tenant workspace.</p>

      <div className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Primary Brand Color</label>
          <div className="flex items-center gap-3">
            {presetColors.map(c => (
              <button
                key={c}
                onClick={() => setPrimaryColor(c)}
                style={{ backgroundColor: c }}
                className={`h-8 w-8 rounded-full border-2 transition-transform ${primaryColor === c ? 'border-white scale-110' : 'border-transparent'}`}
              />
            ))}
            <input
              type="color"
              value={primaryColor}
              onChange={e => setPrimaryColor(e.target.value)}
              className="h-8 w-8 rounded cursor-pointer bg-transparent border-0"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Workspace Logo URL</label>
          <input
            type="url"
            value={logoUrl}
            onChange={e => setLogoUrl(e.target.value)}
            placeholder="https://cdn.yourdomain.com/logo.svg"
            className="w-full px-4 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow transition-colors"
          >
            Apply Theme Configuration
          </button>
        </div>
      </div>
    </div>
  );
};
