
import React from 'react';
import * as Constants from '../constants';

const SuccessContent: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center animate-fade-in">
      <img src={Constants.SUCCESS_IMAGE_URL} alt="Celebration" className="w-48 h-48 md:w-64 md:h-64 object-contain" />
      <h1 className="text-3xl md:text-4xl font-pacifico text-rose-500 my-4">{Constants.SUCCESS_HEADER}</h1>
      <p className="text-lg md:text-xl text-gray-700">{Constants.SUCCESS_SUBHEADER}</p>
      <p className="text-md text-gray-500 mt-2">- {Constants.SENDER_NAME}</p>
    </div>
  );
};

export default SuccessContent;