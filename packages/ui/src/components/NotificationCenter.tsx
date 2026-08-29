// ==============================================================================
// ENTERPRISE DESIGN SYSTEM COMPONENT: NOTIFICATIONCENTER
// ==============================================================================

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { cn } from '../utils';

export interface NotificationCenterProps {
  className?: string;
  children?: React.ReactNode;
  title?: string;
  description?: string;
  isOpen?: boolean;
  onClose?: () => void;
  onSelect?: (value: any) => void;
  data?: any;
  config?: Record<string, any>;
  variant?: 'default' | 'primary' | 'secondary' | 'accent' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isDisabled?: boolean;
  isLoading?: boolean;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  className,
  children,
  title,
  description,
  isOpen = true,
  onClose,
  onSelect,
  data,
  config = {},
  variant = 'default',
  size = 'md',
  isDisabled = false,
  isLoading = false,
}) => {
  const [internalState, setInternalState] = useState<any>(data || null);
  const [activeTab, setActiveTab] = useState<string>('default');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  useEffect(() => {
    if (data) setInternalState(data);
  }, [data]);

  const handleAction = useCallback((actionType: string, payload?: any) => {
    if (isDisabled) return;
    console.log('[' + 'NotificationCenter' + '] Action triggered:', actionType, payload);
    if (onSelect) onSelect({ actionType, payload, timestamp: new Date() });
  }, [isDisabled, onSelect]);

  const renderedHeader = useMemo(() => {
    if (!title) return null;
    return (
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">{title}</h4>
          {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
        </div>
        {onClose && (
          <button onClick={onClose} className="text-slate-400 hover:text-white text-sm p-1 rounded hover:bg-slate-800">
            &times;
          </button>
        )}
      </div>
    );
  }, [title, description, onClose]);

  if (!isOpen) return null;

  return (
    <div className={cn("rounded-xl border border-slate-800 bg-slate-900/90 p-5 text-slate-200 shadow-lg backdrop-blur-sm transition-all", className)}>
      {renderedHeader}
      {isLoading ? (
        <div className="flex items-center justify-center py-8 text-emerald-400">
          <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
          <span className="text-sm font-medium">Loading NotificationCenter...</span>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-sm text-slate-300">
            {children || (
              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800/80 font-mono text-xs text-slate-400">
                [Enterprise NotificationCenter Initialized: Ready for State Interactions]
              </div>
            )}
          </div>
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800/60">
            <button
              disabled={isDisabled}
              onClick={() => handleAction('primary_click', internalState)}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow transition-colors"
            >
              Confirm Action
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

NotificationCenter.displayName = 'NotificationCenter';
