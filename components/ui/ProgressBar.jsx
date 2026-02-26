import React from "react";

const ProgressBar = ({ step }) => {
  const stepTitles = [
    "Datos de contacto",
    "Agenda en el calendario",
    "Confirmar sesion",
  ];
  return (
    <div>
      <ul className="steps steps-horizontal w-full mb-4">
        {stepTitles.map((title, index) => (
          <li
            key={index}
            className={`step ${index <= step ? "step-primary" : ""} text-xs sm:text-sm`}
          >
            {title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProgressBar;
