import {useEffect, useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyTextInput from "../../../components/form/MyTextInput";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import MyErrorForm from "../../../components/form/MyErrorForm";

const OrgInfoFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [university, setUniversity] = useState([]);
    const [tendency, setTendency] = useState([]);
    const [init, setInit] = useState({OrgGerayeshes: "", OrgName: "", UniversityId: ""})

    useEffect(() => {
        getUniversity()
        getTendency()
    }, [])

    const getTendency = async () => {
        const result = await Api.get(ApiUrls.getOrgGrayeshByOrgType())
        if (result.success) {
            const list = result.data.map(item => {return {label: item.title, value: item.guid}})
            setTendency(list)
        }
    }

    const getUniversity = async () => {
        const result = await Api.get(ApiUrls.getUniversityListForUniMember())
        if (result.success) {
            setUniversity([{label: result.data.universityTitle, value: result.data.universityId}])
        }
    }
    useEffect(() => {
        setInit({...init, UniversityId: university[0]?.value})
    }, [university])
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        UniversityId: Yup.string().required(Str.requiredField),
        OrgGerayeshes: Yup.string().nullable(),
        OrgName: Yup.string().nullable(),
    })
    const handleReset = (props) => {
        props.resetForm();
        getFilters({})
    };

    return(<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true" ></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody>
                <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
                    {(props) => {
                        const { handleSubmit, values} = props;
                        return(<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row mb-4">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="UniversityId" label={Str.university} isRequired={false}/>
                                    <ReactSelect withAll={false} name="UniversityId" formik={props} options={university}/>
                                    <MyErrorForm formik={props} errorFor="UniversityId"/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrgGerayeshes" label={Str.tendency} isRequired={false}/>
                                    <ReactSelect name="OrgGerayeshes" formik={props} options={tendency}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrgName" label={Str.instituteName} isRequired={false}/>
                                    <MyTextInput name="OrgName" formik={props}/>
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
    </Card>)
}
export default OrgInfoFilter