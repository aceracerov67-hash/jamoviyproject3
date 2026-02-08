import React from "react";
import Avatar from './images/Avatar.png' 

const TemplateAuthor = () => {
  return (
    <div className="w-full py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div>
          
          <p className="text-xs uppercase tracking-widest text-purple-500 font-semibold mb-4">
            Written by
          </p>

          <div className="flex items-start gap-4">
            <img
              src={Avatar}
              alt="Author"
              className="w-12 h-12 rounded-full object-cover"
            />

            <div>
              <h4 className="text-base font-semibold text-gray-900">
                Mark Brooklyn
              </h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                COO at Team. Author of the upcoming book on <br />
                Team Management and Leadership.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TemplateAuthor;
