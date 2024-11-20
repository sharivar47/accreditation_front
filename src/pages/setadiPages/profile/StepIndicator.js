import React from 'react';
import Str from "../../../dev/localization";

const StepIndicator = ({ currentStep, setStep, currentPosition }) => {
    const goToStep = (index) => {
        if (currentPosition === 1) {
            if (index === 0) {
                setStep(index + 1)
            } else {
                return false
            }
        } else if (currentPosition === 2) {
            if (index <= 1) {
                setStep(index + 1)
            } else {
                return false
            }
        } else {
            setStep(index + 1)
        }
    }
    return (
        <div className="step-indicator">
            {[{title: Str.userInfo, index: 1}, {title: Str.educationInfo, index: 2}, {title: Str.courseInfo, index: 3}, {title: Str.workInfo, index: 4}].map((step, index) => (
                <div key={index} className={`step ${currentStep === index + 1 ? 'active' : ''}`} onClick={() => goToStep(index)}>
                    {index >= 1 && <div className="line"></div>}
                   <div className="position-relative">
                       <div className="circle">{step.index}</div>
                       <div className="step-title">{step.title}</div>
                   </div>
                    {index < 3 && <div className="line"></div>}
                </div>
            ))}
        </div>
    );
};

export default StepIndicator;
