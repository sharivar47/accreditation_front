import {useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import Location from "../../../components/feature/Location";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import SelectAccreditation from "../../../components/feature/SelectAccreditation";
import MyTextInput from "../../../components/form/MyTextInput";
import MyDatePicker from "../../../components/form/MyDatePicker";

const CertificateFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [institutes, setInstitutes] = useState([]);
    const [fields, setFields] = useState([]);
    const [university, setUniversity] = useState([]);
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
    return (<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody>
                <Formik validationSchema={validationObj}
                        initialValues={{city: "", university: "", institute: "", hospital: "", field: ""}}
                        onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, setFieldValue} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <SelectAccreditation changeAcc={(state) => setFieldValue('accredi', state)}/>
                            <div className="row mb-2">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="university" label={Str.university} isRequired={false}/>
                                    <ReactSelect name="university" formik={props} options={university}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="institute" label={Str.reasonIssuingCertificate} isRequired={false}/>
                                    <ReactSelect name="institute" formik={props} options={institutes}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="field" label={Str.certificateStatus} isRequired={false}/>
                                    <ReactSelect name="field" formik={props} options={fields}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="institute" label={Str.rank} isRequired={false}/>
                                    <ReactSelect name="institute" formik={props} options={institutes}/>
                                </div>
                            </div>
                            <div className="row mb-3">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="institute" label={Str.rank} isRequired={false}/>
                                    <MyTextInput name="institute" formik={props}/>
                                    <MyErrorForm errorFor="institute" formik={props}/>
                                </div>
                                <div className="col-md-3">
                                    <MyLabel htmlFor="institute" label={Str.startDateAssessment} isRequired={false}/>
                                    <MyDatePicker name="institute" formik={props}/>
                                    <MyErrorForm errorFor="institute" formik={props}/>
                                </div>
                                <div className="col-md-3">
                                    <MyLabel htmlFor="institute" label={Str.endDateAssessment} isRequired={false}/>
                                    <MyDatePicker name="institute" formik={props}/>
                                    <MyErrorForm errorFor="institute" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <button onClick={() => handleSubmit()}
                                            className="btn btn-save mx-1">{Str.search}</button>
                                    <button onClick={() => handleReset(props)}
                                            className="btn btn-cancel">{Str.allThing}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Collapse>
    </Card>)
}
export default CertificateFilter