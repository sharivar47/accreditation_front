import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import {useState} from "react";
import * as Yup from "yup";

const Filter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [accreditations, setAccreditations] = useState([]);
    const [assessments, setAssessments] = useState([]);
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        firstName: Yup.string().nullable(),
        lastName: Yup.string().nullable(),
    })
    const handleReset = (props) => {
        props.resetForm();
        getFilters({})
    };
    return(
        <Card>
            <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true" ></i>
        </span>
            </CardHeader>
            <Collapse isOpen={isOpen}>
                <CardBody>
                    <Formik validationSchema={validationObj} initialValues={{firstName: "", role: "", lastName: "", nationalCode: ""}} onSubmit={save}>
                        {(props) => {
                            const { handleSubmit} = props;
                            return(<form onSubmit={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                            }} className="search-form-container">
                                <div className="row mb-4 d-flex justify-content-between">
                                    <div className="col-12 col-md-3">
                                        <MyLabel htmlFor="role" label={Str.accreditationPeriod} isRequired={false}/>
                                        <ReactSelect name="role" formik={props} options={accreditations}/>
                                        <MyErrorForm errorFor="role" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-3">
                                        <MyLabel htmlFor="firstName" label={Str.assessmentType} isRequired={false}/>
                                        <ReactSelect name="role" formik={props} options={assessments}/>
                                        <MyErrorForm errorFor="firstName" formik={props}/>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12">
                                        <button onClick={() => handleSubmit()} className="btn btn-save mx-1">{Str.search}</button>
                                        <button onClick={() => handleReset(props)} className="btn btn-cancel">{Str.allThing}</button>
                                    </div>
                                </div>
                            </form>)
                        }}
                    </Formik>
                </CardBody>
            </Collapse>
        </Card>
    )
}
export default Filter