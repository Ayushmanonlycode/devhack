import React, { useState } from 'react';
import DigiLockerImage from '../img/digi.png';

interface DigiLockerVerificationProps {
  onBack: () => void;
  onVerificationComplete: (verificationData: {
    status: string;
    documents: string[];
    verificationId: string;
  }) => void;
}

const DigiLockerVerification: React.FC<DigiLockerVerificationProps> = ({ onBack, onVerificationComplete }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleProceedToDigiLocker = async () => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate DigiLocker API integration
      console.log('Initiating DigiLocker verification...');
      
      // In a real implementation, this would:
      // 1. Create a DigiLocker verification session
      // 2. Redirect to DigiLocker portal
      // 3. Handle the callback response
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, simulate successful redirect
      // In real implementation, this would redirect to DigiLocker
      window.open('https://www.digilocker.gov.in/', '_blank');
      
      // Handle successful verification (this would come from callback)
      setTimeout(() => {
        onVerificationComplete?.({
          status: 'verified',
          documents: ['aadhaar', 'pan'],
          verificationId: 'DL_' + Date.now()
        });
      }, 5000);
      
    } catch (error) {
      console.error('DigiLocker verification failed:', error);
      setError('Failed to connect to DigiLocker. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: 'verified_user',
      title: 'Secure & Trusted',
      description: 'Your information is encrypted and securely handled by DigiLocker, a Government of India initiative.'
    },
    {
      icon: 'speed',
      title: 'Quick & Easy', 
      description: 'The verification process takes only a few minutes to complete.'
    },
    {
      icon: 'badge',
      title: 'Get a Verified Badge',
      description: 'A verified badge on your profile increases trust with potential employers.'
    }
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-x-hidden bg-gray-50 p-6 font-sans">
      {/* Header */}
      <header className="flex w-full items-center justify-start">
        <button 
          onClick={onBack}
          className="flex items-center justify-center rounded-lg p-2 text-gray-900 transition-colors hover:bg-gray-100 hover:text-blue-500"
          aria-label="Go back"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        {/* DigiLocker Logo */}
        <div className="mb-8 flex h-40 w-40 items-center justify-center rounded-full bg-blue-500/10">
          <DigiLockerLogo />
        </div>

        {/* Title and Description */}
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          Verify with DigiLocker
        </h1>
        <p className="mb-8 max-w-md text-lg text-gray-600">
          To ensure trust and safety on our platform, we need to verify your identity using DigiLocker.
        </p>

        {/* Features List */}
        <div className="w-full max-w-md space-y-4 text-left">
          {features.map((feature, index) => (
            <FeatureItem
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 w-full max-w-md rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-center text-sm text-red-600">{error}</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-4">
        <button
          onClick={handleProceedToDigiLocker}
          disabled={isLoading}
          className={`w-full rounded-xl px-5 py-4 text-lg font-bold text-white shadow-lg transition-all duration-200 ease-in-out ${
            isLoading
              ? 'cursor-not-allowed bg-gray-400'
              : 'bg-blue-500 shadow-blue-500/30 hover:bg-blue-600 hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <LoadingSpinner />
              <span className="ml-2">Connecting to DigiLocker...</span>
            </div>
          ) : (
            'Proceed to DigiLocker'
          )}
        </button>
        
        <p className="mt-4 text-center text-xs text-gray-500">
          By proceeding, you will be redirected to the DigiLocker website to complete the verification.
        </p>
      </footer>
    </div>
  );
};

interface FeatureItemProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, description }) => {
  return (
    <div className="flex items-start space-x-3">
      <span className="material-symbols-outlined text-blue-500 mt-1 text-2xl">
        {icon}
      </span>
      <div>
        <h3 className="font-bold text-gray-800">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

const DigiLockerLogo = () => {
  return (
    <div className="flex h-20 w-20 items-center justify-center">
      <img src={DigiLockerImage} alt="DigiLocker Logo" className="h-full w-full object-contain" />
    </div>
  );
};

const LoadingSpinner = () => (
  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
);

export default DigiLockerVerification;
