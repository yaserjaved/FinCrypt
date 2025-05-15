import React from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { FraudAlert, RiskLevel } from '../../types';
import { formatTimestamp } from '../../lib/utils';

interface FraudAlertCardProps {
  alert: FraudAlert;
}

const FraudAlertCard: React.FC<FraudAlertCardProps> = ({ alert }) => {
  const getRiskIcon = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH:
        return <AlertCircle className="w-5 h-5 text-error-500" />;
      case RiskLevel.MEDIUM:
        return <AlertTriangle className="w-5 h-5 text-warning-500" />;
      case RiskLevel.LOW:
        return <Info className="w-5 h-5 text-primary-500" />;
      default:
        return <Info className="w-5 h-5 text-primary-500" />;
    }
  };
  
  const getRiskBadgeColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH:
        return 'bg-error-50 text-error-700 dark:bg-error-500/10 dark:text-error-400';
      case RiskLevel.MEDIUM:
        return 'bg-warning-50 text-warning-700 dark:bg-warning-500/10 dark:text-warning-400';
      case RiskLevel.LOW:
        return 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400';
      default:
        return 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400';
    }
  };
  
  return (
    <div className="card p-4">
      <div className="flex items-start">
        <div className="mt-1 mr-3">
          {getRiskIcon(alert.riskLevel)}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getRiskBadgeColor(alert.riskLevel)}`}>
              {alert.riskLevel.toUpperCase()} RISK
            </span>
            <span className="text-xs text-secondary-500 dark:text-gray-400">
              {formatTimestamp(alert.timestamp)}
            </span>
          </div>
          <p className="text-sm text-secondary-700 dark:text-gray-300">{alert.reason}</p>
        </div>
      </div>
    </div>
  );
};

export default FraudAlertCard;