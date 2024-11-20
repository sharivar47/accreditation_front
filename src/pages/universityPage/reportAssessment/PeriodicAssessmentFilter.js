import {useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyTextInput from "../../../components/form/MyTextInput";

const PeriodicAssessmentFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [orgTypes, setOrgTypes] = useState([]);
    const [university, setUniversity] = useState([]);
    const [accreditations, setAccreditations] = useState([]);
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        city: Yup.string().nullable(),
        university: Yup.string().nullable(),
        institute: Yup.string().nullable(),
        hospital: Yup.string().nullable(),
        field: Yup.string().nullable(),
    })
    const handleReset = (props) => {
        props.resetForm();
        getFilters({})
    };
    const exportExcel = () => {}
    return(<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true" ></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody>
                <Formik validationSchema={validationObj} initialValues={{city: "", university: "", institute: "", hospital: "", field: ""}} onSubmit={save}>
                    {(props) => {
                        const { handleSubmit} = props;
                        return(<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row mb-2">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="institute" label={Str.accreditationPeriod} isRequired={false}/>
                                    <ReactSelect name="institute" formik={props} options={orgTypes}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="field" label={Str.university} isRequired={false}/>
                                    <ReactSelect name="field" formik={props} options={accreditations}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="university" label={Str.tendency} isRequired={false}/>
                                    <ReactSelect name="university" formik={props} options={university}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="hospital" label={Str.statusPeriodicAssessment} isRequired={false}/>
                                    <ReactSelect name="university" formik={props} options={university}/>
                                </div>
                            </div>
                            <div className="row mb-4">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="hospital" label={Str.instituteName} isRequired={false}/>
                                    <MyTextInput name="university" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <button onClick={() => handleSubmit()} className="btn btn-save mx-1">{Str.search}</button>
                                    <button onClick={() => handleReset(props)} className="btn btn-cancel">{Str.allThing}</button>
                                    <button onClick={() => exportExcel(props)} className="btn btn-download">{Str.getExcel}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Collapse>
    </Card>)
}
export default PeriodicAssessmentFilter