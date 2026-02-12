
import React, { useState } from 'react';
import * as Constants from '../constants';

interface ProposalContentProps {
  onAccept: () => void;
}

const ProposalContent: React.FC<ProposalContentProps> = ({ onAccept }) => {
  const [noCount, setNoCount] = useState(0);
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [noButtonText, setNoButtonText] = useState(Constants.NO_BUTTON_PHRASES[0]);
  const [isYesHovered, setIsYesHovered] = useState(false);
  
  // The position of the 'No' button needs to be absolute for movement
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
  const [isNoAbsolute, setIsNoAbsolute] = useState(false);


  const handleNoHover = () => {
    // Start moving button after first hover
    if (!isNoAbsolute) {
      setIsNoAbsolute(true);
    }

    const newPhraseIndex = Math.min(noCount + 1, Constants.NO_BUTTON_PHRASES.length - 1);
    setNoButtonText(Constants.NO_BUTTON_PHRASES[newPhraseIndex]);

    setNoCount(noCount + 1);
    setYesButtonScale(prev => prev + 0.2);
    
    // Randomly position the 'No' button within the container
    const container = document.getElementById('proposal-container');
    if (container) {
      const newTop = Math.random() * (container.clientHeight - 50); // 50 is button height
      const newLeft = Math.random() * (container.clientWidth - 100); // 100 is button width
      setNoButtonStyle({
          top: `${newTop}px`,
          left: `${newLeft}px`,
      });
    }
  };

  const getYesButtonClass = () => {
    const baseClasses = "text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-300";
    if (yesButtonScale > 1) {
        return `bg-green-500 hover:bg-green-600 ${baseClasses}`;
    }
    return `bg-green-500 hover:bg-green-600 ${baseClasses}`;
  }

  const getNoButtonClass = () => {
    const baseClasses = "bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-red-300";
    if (isNoAbsolute) {
        return `${baseClasses} absolute transition-all duration-200 ease-linear`;
    }
    return `${baseClasses} transition-all duration-300`;
  }

  return (
    <div id="proposal-container" className="flex flex-col items-center justify-center relative h-96">
      <img src={Constants.PROPOSAL_IMAGE_URL} alt="Cute animation" className="w-48 h-48 md:w-64 md:h-64 object-contain" />
      <h1 className="text-3xl md:text-4xl font-pacifico text-rose-500 my-4">Hello {Constants.CRUSH_NAME}!</h1>
      <p className="text-lg md:text-xl text-gray-700 mb-8">{Constants.PROPOSAL_QUESTION}</p>

      <div className="flex items-center justify-center space-x-4 w-full">
        <div 
          className="relative"
          onMouseOver={() => setIsYesHovered(true)}
          onMouseOut={() => setIsYesHovered(false)}
        >
          <button
            onClick={onAccept}
            className={getYesButtonClass()}
            style={{ transform: `scale(${yesButtonScale})` }}
          >
            Yes
          </button>
          {isYesHovered && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max flex flex-col items-center">
              <img src={Constants.YES_HOVER_IMAGE_URL} alt="Cute cat" className="w-24 h-24" />
              <p className="text-sm text-gray-600 bg-white p-1 rounded">{Constants.YES_HOVER_TEXT}</p>
            </div>
          )}
        </div>
        <button
          onMouseOver={handleNoHover}
          className={getNoButtonClass()}
          style={isNoAbsolute ? noButtonStyle : {}}
        >
          {noButtonText}
        </button>
      </div>
    </div>
  );
};

export default ProposalContent;
