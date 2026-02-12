
import React, { useState, useCallback } from 'react';
import ProposalContent from './components/ProposalContent';
import SuccessContent from './components/SuccessContent';
import * as Constants from './constants';

const App: React.FC = () => {
  const [isAccepted, setIsAccepted] = useState(false);

  const handleAccept = useCallback(() => {
    setIsAccepted(true);
  }, []);

  return (
    <main className="bg-rose-50 min-h-screen w-full flex flex-col items-center justify-center p-4">
      <div className="text-center w-full max-w-md mx-auto">
        {isAccepted ? (
          <SuccessContent />
        ) : (
          <ProposalContent onAccept={handleAccept} />
        )}
      </div>
    </main>
  );
};

export default App;