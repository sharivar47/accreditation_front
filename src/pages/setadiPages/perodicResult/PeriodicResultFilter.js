import {useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import {MyRadioButton} from "../../../components/form/MyRadioButton";

const PeriodicResultFilter = ({getFilters}) => {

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
        OrgTypeGuid: Yup.string().nullable(),
        OrgGerayeshGuid: Yup.string().nullable(),
        OstanId: Yup.string().nullable(),
        ShahrestanId: Yup.string().nullable(),
        BakhshLocationId: Yup.string().nullable(),
        ShahrId: Yup.string().nullable(),
        UnivaersityId: Yup.string().nullable(),
        OrganizationName: Yup.string().nullable(),
    })
    const exportExcel = ()=> {}
    return (<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody>
                <Formik enableReinitialize={true} validationSchema={validationObj}
                        initialValues={{}}
                        onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, resetForm} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row mb-4">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="UnivaersityId" label={Str.university} isRequired={false}/>
                                    <ReactSelect name="UnivaersityId" formik={props} options={university}/>
                                    <MyErrorForm errorFor="UnivaersityId" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrgGerayeshGuid" label={Str.tendency} isRequired={false}/>
                                    <ReactSelect name="OrgGerayeshGuid" formik={props} options={fields}/>
                                    <MyErrorForm errorFor="OrgGerayeshGuid" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrganizationName" label={Str.institute} isRequired={false}/>
                                    <ReactSelect name="OrganizationName" formik={props} options={[]}/>
                                    <MyErrorForm errorFor="OrganizationName" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrgTypeGuid" label={Str.statusReview} isRequired={false}/>
                                    <MyRadioButton name="OrgTypeGuid" formik={props} options={[]}/>
                                    <MyErrorForm errorFor="OrgTypeGuid" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <button onClick={() => handleSubmit()}
                                            className="btn btn-save mx-1">{Str.search}</button>
                                    <button onClick={() => {
                                        resetForm()
                                        getFilters({})
                                    }} className="btn btn-cancel">{Str.allThing}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Collapse>
    </Card>)
}
export default PeriodicResultFilter