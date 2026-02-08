import React from "react";
import Elipse from './images/Ellipse.png'

const Templatefooter = () => {
  return (
    <div className="w-full py-16">
      <div className="max-w-3xl mx-auto px-4">
        
        <h3 className="text-sm font-semibold text-gray-800 mb-6">
          Join the conversation
        </h3>

        <div className="flex items-start gap-4">
          <img
            src={Elipse}
            alt="User avatar"
            className="w-10 h-10 rounded-full object-cover"
          />

          <textarea
            placeholder="Comments"
            className="w-full min-h-[140px] resize-none rounded-md border border-indigo-400 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

      </div>
    </div>
  );
};

export default Templatefooter;
