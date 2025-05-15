import React from 'react';
import { Shield, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

export enum KYCStatus {
  NOT_STARTED = 'not_started',
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected'
}

interface KYCStatusProps {
  status: KYCStatus;
  onStartKYC: () => void;
}

const KYCStatusCard: React.FC<KYCStatusProps> = ({ status, onStartKYC }) => {
  const getStatusContent = () => {
    switch (status) {
      case KYCStatus.NOT_STARTED:
        return {
          icon: <Shield className="w-8 h-8 text-secondary-400 dark:text-gray-500" />,
          title: 'KYC Verification Required',
          description: 'Complete KYC verification to unlock full platform features',
          buttonText: 'Start Verification',
          buttonAction: onStartKYC,
          color: 'bg-secondary-50 dark:bg-secondary-800'
        };
      case KYCStatus.PENDING:
        return {
          icon: <Clock className="w-8 h-8 text-warning-500" />,
          title: 'Verification in Progress',
          description: 'Your KYC verification is being reviewed. This usually takes 1-2 business days.',
          color: 'bg-warning-50 dark:bg-warning-500/10'
        };
      case KYCStatus.VERIFIED:
        return {
          icon: <CheckCircle2 className="w-8 h-8 text-success-500" />,
          title: 'Verification Complete',
          description: 'Your identity has been verified. You have full access to all features.',
          color: 'bg-success-50 dark:bg-success-500/10'
        };
      case KYCStatus.REJECTED:
        return {
          icon: <AlertTriangle className="w-8 h-8 text-error-500" />,
          title: 'Verification Failed',
          description: 'Your KYC verification was not successful. Please try again with valid documents.',
          buttonText: 'Try Again',
          buttonAction: onStartKYC,
          color: 'bg-error-50 dark:bg-error-500/10'
        };
    }
  };

  const content = getStatusContent();

  return (
    <div className={`rounded-lg p-4 ${content.color}`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          {content.icon}
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-secondary-900 dark:text-white">
            {content.title}
          </h3>
          <p className="mt-2 text-sm text-secondary-600 dark:text-gray-400">
            {content.description}
          </p>
          {content.buttonText && (
            <button
              onClick={content.buttonAction}
              className="mt-3 btn btn-primary text-sm"
            >
              {content.buttonText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default KYCStatusCard;