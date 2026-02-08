import React from "react";
import img from "./img/template-image.png";

const Templateimg = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <img
        src={img}
        alt="Template"
        className="max-w-full h-auto"
      />
    </div>
  );
};

export default Templateimg;
