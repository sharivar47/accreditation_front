import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import MyErrorForm from "../../../components/form/MyErrorForm";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";

const SelfExpressionFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [universities, setUniversities] = useState([]);
    const [tendency, setTendency] = useState([]);
    const [organizations, setOrganizations] = useState([]);
    const [statusTypes, setStatusTypes] = useState([])
    const tokenInfo = useGetTokenInfo()
    const [accreditations, setAccreditations] = useState([])
    const [init, setInit] = useState({EtebarDorehGUID: "", OrganizationGuid: "", OrgGerayeshGuid: "", StatusType: "", UniversityId: ""})

    useEffect(() => {
        getAccreditations()
    }, [tokenInfo.OrgTypeGUID])

    const toggle = () => {
        setIsOpen(!isOpen)
    }

    useEffect(() => {
        getFilters(init)
    }, [init])
    const save = (model) => {
        getFilters(model)
    }
    useEffect(() => {
        getTendencies()
        getOrganizations()
        accInstanceStatusType()
        getUniversity()
    }, [])

    const accInstanceStatusType = async () => {
        const result = await Api.get(ApiUrls.accInstanceStatusType())
        if (result.success) {
            const statusList = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setStatusTypes(statusList)
        }
    }
    const getTendencies = async () => {
        const result = await Api.get(ApiUrls.getTendenciesSelectList())
        if (result.success) {
            const tendencyList = result.data.value.map(item => {
                return {label: item.title, value: item.guid}
            })
            setTendency(tendencyList)
        }
    }
    const getOrganizations = async () => {
        const result = await Api.get(ApiUrls.getOrganizationSelectList())
        if (result.success) {
            const orgList = result.data.map(item => {
                return {label: item.title, value: item.guid}
            })
            setOrganizations(orgList)
        }
    }
    const validationObj = Yup.object().shape({
        university: Yup.string().nullable(),
        EtebarDorehGUID: Yup.string().required(Str.requiredField),
        StatusType: Yup.string().required(Str.requiredField),
        OrganizationGuid: Yup.string().nullable(),
        OrgGerayeshGuid: Yup.string().nullable(),
    })
    const handleReset = (props) => {
        const {setFieldValue} = props;
        const current = accreditations.find(item => item.isCurrent)
        const statusType = statusTypes[0].value
        setFieldValue("OrganizationGuid", "")
        setFieldValue("OrgGerayeshGuid", "")
        setFieldValue("UniversityId", "")
        setFieldValue("StatusType", statusType)
        setFieldValue("EtebarDorehGUID", current.value)
        getFilters({EtebarDorehGUID: current.value, StatusType: statusType})
    };
    const getAccreditations = async () => {
        const result = await Api.get(ApiUrls.getSelectAccreditation(tokenInfo.OrgTypeGUID))
        if (result.success) {
            const accreditationList = result.data.value.map(item => {
                return {value: item.guid, label: item.title, isCurrent: item.isCurrent}
            })
            setAccreditations(accreditationList)
        }
    }
    const getUniversity = async () => {
        const result = await Api.get(ApiUrls.getUniversitySelectList(ApiUrls.query({RoleId: tokenInfo.RoleId})))
        if (result.success) {
            const universityList = result.data.value.map(item => {
                return {value: item.id, label: item.title}
            })
            setUniversities(universityList)
        }
    }

    useEffect(() => {
        const current = accreditations.find(item => item.isCurrent)
        setInit(prevState => ({...prevState, EtebarDorehGUID: current?.value}))
    }, [accreditations])

    useEffect(() => {
        setInit(prevState => ({...prevState, StatusType: statusTypes[0]?.value}))
    }, [statusTypes])

    return (<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody>
                <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
                    {(props) => {
                        const {handleSubmit} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}>
                            <div className="row">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="EtebarDorehGUID" label={Str.accreditationPeriod}
                                             isRequired={true}/>
                                    <ReactSelect formik={props} name="EtebarDorehGUID" options={accreditations}/>
                                    <MyErrorForm errorFor="EtebarDorehGUID" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="UniversityId" label={Str.university} isRequired={false}/>
                                    <ReactSelect name="UniversityId" formik={props} options={universities}/>
                                    <MyErrorForm formik={props} errorFor="UniversityId"/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrgGerayeshGuid" label={Str.tendency} isRequired={false}/>
                                    <ReactSelect name="OrgGerayeshGuid" formik={props} options={tendency}/>
                                    <MyErrorForm formik={props} errorFor="OrgGerayeshGuid"/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrganizationGuid"
                                             label={tokenInfo.OrganizationTypeTitle ? tokenInfo.OrganizationTypeTitle : Str.institute}
                                             isRequired={false}/>
                                    <ReactSelect name="OrganizationGuid" formik={props} options={organizations}/>
                                    <MyErrorForm formik={props} errorFor="OrganizationGuid"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="StatusType" label={Str.statusInternalEvaluation}
                                             isRequired={true}/>
                                    <ReactSelect name="StatusType" formik={props} options={statusTypes}/>
                                    <MyErrorForm formik={props} errorFor="StatusType"/>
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
export default SelfExpressionFilter