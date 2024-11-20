import {Card, CardBody} from "reactstrap";
import PersonalInfo from "./PersonalInfo";
import EducationInfo from "./EducationInfo";
import {useState} from "react";
import StepIndicator from "./StepIndicator";
import CourseInfo from "./courseInfo";
import JobInfo from "./JobInfo";

const Profile = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [currentPosition, setCurrentPosition] = useState(1)

    const renderForm = () => {
        switch (currentStep) {
            case 1:
                return <PersonalInfo getCurrentPosition={(state) => setCurrentPosition(state)} goToStep={(state) => setCurrentStep(state)}/>;
            case 2:
                return <EducationInfo getCurrentPosition={(state) => setCurrentPosition(state)} goToStep={(state) => setCurrentStep(state)}/>;
            case 3:
                return <CourseInfo />;
            default:
                return <JobInfo />;
        }
    };
    return(
        <Card>
            <CardBody className="d-flex justify-content-center flex-column">
                <div className="form-container">
                    <StepIndicator currentPosition={currentPosition} currentStep={currentStep} setStep={setCurrentStep} />
                    {renderForm()}
                </div>
            </CardBody>
        </Card>
    )
}
export default Profile