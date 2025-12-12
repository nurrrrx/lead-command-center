import React from 'react';
import { X } from 'lucide-react';

const AlertBanner = ({ 
  type = 'info', 
  title, 
  message, 
  action, 
  onAction, 
  dismissible = true,
  onDismiss 
}) => {
  const styles = {
    critical: 'bg-red-50 border-red-500 text-red-800',
    warning: 'bg-amber-50 border-amber-500 text-amber-800',
    success: 'bg-green-50 border-green-500 text-green-800',
    info: 'bg-blue-50 border-blue-500 text-blue-800',
  };

  const icons = {
    critical: '🚨',
    warning: '⚠️',
    success: '✅',
    info: '💡',
  };

  return (
    <div className={`${styles[type]} border-l-4 rounded-lg p-4 flex items-center justify-between`}>
      <div className="flex items-center gap-3">
        <span className="text-xl">{icons[type]}</span>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm opacity-80">{message}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {action && (
          <button 
            onClick={onAction}
            className={`px-4 py-2 rounded text-sm font-medium ${
              type === 'critical' ? 'bg-red-600 text-white hover:bg-red-700' :
              type === 'warning' ? 'bg-amber-600 text-white hover:bg-amber-700' :
              type === 'success' ? 'bg-green-600 text-white hover:bg-green-700' :
              'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {action}
          </button>
        )}
        {dismissible && (
          <button onClick={onDismiss} className="p-1 hover:bg-white/50 rounded">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default AlertBanner;