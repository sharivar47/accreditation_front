import {useEffect, useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";

const MyEvaluationFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [organizations, setOrganizations] = useState([]);
    const [university, setUniversity] = useState([]);
    const [accreditations, setAccreditations] = useState([]);
    const [tendency, setTendency] = useState([]);
    const [assessmentTypes, setAssessmentTypes] = useState([]);
    const tokenInfo = useGetTokenInfo();
    const [init, setInit] = useState({
        EtebarDorehId: "",
        UniversityId: "",
        OrganizationId: "",
        GerayeshId: "",
        InstanceTypeId: ""
    })

    useEffect(() => {
        getAccreditations()
    }, [])

    useEffect(() => {
        getFilters(init)
    }, [init])
    const getAccreditations = async () => {
        const result = await Api.get(ApiUrls.getAccreditationWithoutOrg())
        if (result.success) {
            const accreditationList = result.data.value.map(item => {
                return {value: item.guid, label: item.title, isCurrent: item.isCurrent}
            })
            setAccreditations(accreditationList)
        }
    }
    useEffect(() => {
        if (init.EtebarDorehId) {
            getUniversity(init.EtebarDorehId)
            getInstitutes(init.EtebarDorehId)
            getTendency(init.EtebarDorehId)
        }
    }, [init])
    useEffect(() => {getAssType()}, [])
    const getAssType = async () => {
        const result = await Api.get(ApiUrls.getAssTypeForEva())
        if (result.success) {
            const assTypeList = result.data.value.map(item => {
                return {label: item.title, value: item.id}
            })
            setAssessmentTypes(assTypeList)
        }
    }
    const getUniversity = async (accId) => {
        const result = await Api.get(ApiUrls.getSelectUniOfAcc(ApiUrls.query({etebarDorehId: accId})))
        if (result.success) {
            const universityList = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setUniversity(universityList)
        }
    }
    const getInstitutes = async (accId) => {
        const result = await Api.get(ApiUrls.getSelectOrgOfAcc(ApiUrls.query({etebarDorehId: accId})))
        if (result.success) {
            const orgList = result.data.map(item => {
                return {label: item.title, value: item.guid}
            })
            setOrganizations(orgList)
        }
    }
    const getTendency = async (accId) => {
        const result = await Api.get(ApiUrls.getSelectTendencyOffAcc(ApiUrls.query({etebarDorehId: accId})))
        if (result.success) {
            const tendencyList = result.data.map(item => {
                return {label: item.title, value: item.guid}
            })
            setTendency(tendencyList)
        }
    }
    useEffect(() => {
        const current = accreditations.find(item => item.isCurrent)
        setInit({...init, EtebarDorehId: current?.value})
    }, [accreditations])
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
        const {setFieldValue} = props;
        const current = accreditations.find(item => item.isCurrent)
        setFieldValue("InstanceTypeId", "")
        setFieldValue("GerayeshId", "")
        setFieldValue("OrganizationId", "")
        setFieldValue("UniversityId", "")
        setFieldValue("EtebarDorehId", current.value)
        getFilters({EtebarDorehId: current.value})
    };

    return (<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody className="pt-0">
                <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, setFieldValue} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row mb-2">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="EtebarDorehId" label={Str.accreditationPeriod} isRequired={true}/>
                                    <ReactSelect name="EtebarDorehId" changeItem={(state) => {
                                        setFieldValue("UniversityId", "")
                                        setFieldValue("OrganizationId", "")
                                        setFieldValue("GerayeshId", "")
                                        getUniversity(state)
                                        getInstitutes(state)
                                        getTendency(state)
                                    }} formik={props} options={accreditations}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="UniversityId" label={Str.university} isRequired={false}/>
                                    <ReactSelect name="UniversityId" formik={props} options={university}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrganizationId" label={tokenInfo.OrganizationTypeTitle ? tokenInfo.OrganizationTypeTitle : Str.institute} isRequired={false}/>
                                    <ReactSelect name="OrganizationId" formik={props} options={organizations}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="GerayeshId" label={Str.tendency} isRequired={false}/>
                                    <ReactSelect name="GerayeshId" formik={props} options={tendency}/>
                                </div>
                            </div>
                            <div className="row mb-3">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="InstanceTypeId" label={Str.assessmentType} isRequired={false}/>
                                    <ReactSelect name="InstanceTypeId" formik={props} options={assessmentTypes}/>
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
export default MyEvaluationFilter