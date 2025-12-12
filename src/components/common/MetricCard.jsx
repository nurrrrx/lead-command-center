import React from 'react';

const MetricCard = ({ 
  title, 
  value, 
  target, 
  percentageOfTarget, 
  trend, 
  trendLabel,
  status = 'neutral',
  size = 'default'
}) => {
  const getStatusColor = () => {
    if (status === 'good' || percentageOfTarget >= 90) return 'text-green-600';
    if (status === 'warning' || (percentageOfTarget >= 70 && percentageOfTarget < 90)) return 'text-amber-500';
    if (status === 'bad' || percentageOfTarget < 70) return 'text-red-500';
    return 'text-gray-700';
  };

  const getTrendColor = () => {
    if (trend > 0) return 'text-green-500';
    if (trend < 0) return 'text-red-500';
    return 'text-gray-500';
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-4 ${size === 'large' ? 'p-6' : 'p-4'}`}>
      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{title}</div>
      <div className={`font-bold ${size === 'large' ? 'text-3xl' : 'text-2xl'} ${getStatusColor()}`}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
      
      {target && (
        <div className="text-xs text-gray-400 mt-1">
          Target: {typeof target === 'number' ? target.toLocaleString() : target}
        </div>
      )}
      
      {(trend !== undefined || percentageOfTarget !== undefined) && (
        <div className="flex items-center gap-2 mt-2">
          {percentageOfTarget !== undefined && (
            <span className={`text-sm font-medium ${getStatusColor()}`}>
              {percentageOfTarget}%
            </span>
          )}
          {trend !== undefined && (
            <span className={`text-xs ${getTrendColor()}`}>
              {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {Math.abs(trend)}% {trendLabel || 'vs LM'}
            </span>
          )}
        </div>
      )}
      
      {percentageOfTarget !== undefined && (
        <div className="w-full h-1.5 bg-gray-200 rounded mt-2">
          <div 
            className={`h-1.5 rounded ${
              percentageOfTarget >= 90 ? 'bg-green-500' :
              percentageOfTarget >= 70 ? 'bg-amber-400' :
              'bg-red-400'
            }`}
            style={{ width: `${Math.min(percentageOfTarget, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default MetricCard;