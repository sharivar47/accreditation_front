import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../../dev/localization";
import MyLabel from "../../../../components/form/MyLabel";
import SimpleSelect from "../../../../components/form/SimpleSelect";
import {MyRadioButton} from "../../../../components/form/MyRadioButton";
import {Formik} from "formik";
import * as Yup from "yup";
import MyErrorForm from "../../../../components/form/MyErrorForm";
import Grid from "../../../../components/grid/Grid";
import {useEffect, useRef, useState} from "react";
import {Link, useSearchParams} from "react-router-dom";
import Address from "../../../../dev/helpers/Address";
import ApiUrls from "../../../../dev/service/ApiUrls";
import MyModal from "../../../../components/ui/MyModal";
import AssessmentHistory from "./AssessmentHistory";
import Api from "../../../../dev/service/Api";
import InLineLabel from "../../../../components/form/InLineLabel";
import ComprehensiveAssessment from "./ComprehensiveAssessment";
import {AssessmentType} from "../../../../dev/enums/AssessmentType";
import InternalAssessmentForm from "./InternalAssessmentForm";
import BaseHelper from "../../../../dev/helpers/BaseHelper";
import DateHelper from "../../../../dev/helpers/DateHelper";
import {MyAlert} from "../../../../components/ui/MyAlert";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_en from "react-date-object/locales/persian_en";
import persian_fa from "react-date-object/locales/persian_fa";
import DashDivider from "../../../../components/ui/DashDivider";
import ManageAssessmentTeam from "./manageTeam/ManageAssessmentTeam";
import EditAssessment from "./EditAssessment";
import Confirm from "../../../../dev/helpers/Confirm";
import VerificationAssessment from "./verificationAssessment/VerificationAssessment";

const AssessmentManagement = () => {
    const [rows, setRows] = useState([]);
    const [assessmentTypes, setAssessmentType] = useState([]);
    const assessmentHistoryModal = useRef(null);
    const [accreditations, setAccreditations] = useState([]);
    const [assessType, setAssessType] = useState("");
    const [assessTypeName, setAssessTypeName] = useState("");
    const [institute, setInstitute] = useState({});
    const [selectedAccreditation, setSelectedAccreditation] = useState("");
    const [searchParams] = useSearchParams();
    const [baseAssessment, setBaseAssessment] = useState({});
    const [selectAssessment, setSelectAssessment] = useState({});
    const assessmentTeamRef = useRef(null);
    const editAssessmentRef = useRef(null);
    const verificationAssessmentRef = useRef(null);
    const [init, setInit] = useState({
        etebarDorehGUID: selectedAccreditation,
        instanceTypeId: "",
        fromDate: "",
        toDate: "",
        arzyabSarparastGuid: "",
        accreditationInstanceGuid: null,
        evaluationId: ""
    })
    useEffect(() => {
        setInit({
            etebarDorehGUID: selectedAccreditation,
            instanceTypeId: assessType,
            fromDate: "",
            toDate: "",
            arzyabSarparastGuid: "",
            accreditationInstanceGuid: null,
            evaluationId: "",
        })
    }, [selectedAccreditation, assessType])
    useEffect(() => {
        getInstituteDetail()
    }, [])

    useEffect(() => {
        if (Object.keys(institute).length > 0) {
            getAccreditations()
        }
    }, [institute])

    useEffect(() => {
        getNameAssessSelected()
    }, [assessType])

    const getNameAssessSelected = () => {
        if (assessType) {
            const selectedAssess = assessmentTypes.find(item => item.value == assessType)
            setAssessTypeName(selectedAssess.label)
        }
    }
    const getAccreditations = async () => {
        const result = await Api.get(ApiUrls.getSelectAccreditation(institute.orgTypeGuid))
        if (result.success) {
            const accrList = result.data.value.map(item => {
                return {label: item.title, value: item.guid, isCurrent: item.isCurrent}
            })
            setAccreditations(accrList)
        }
    }
    useEffect(() => {
        const current = accreditations.find(item => item.isCurrent)
        setSelectedAccreditation(current?.value)
    }, [accreditations])
    const getInstituteDetail = async () => {
        const result = await Api.send(ApiUrls.getOrganizationDetail(searchParams.get('id')))
        if (result.success) {
            setInstitute(result.data)
        }
    }
    const isInternalAssess = () => {
        return assessType == AssessmentType.arzyabiDakheli || assessType == AssessmentType.arzybiDakheliIdeal;
    }
    const columns = [
        {label: Str.assessmentType, value: row => row.instanceTypeName, display: "instanceTypeName"},
        {
            label: Str.startDate,
            value: row => row.dateFrom ? DateHelper.toJalali(row.dateFrom) : "",
            display: "dateFrom"
        },
        {label: Str.endDate, value: row => row.dateTo ? DateHelper.toJalali(row.dateTo) : "", display: "dateTo"},
        {label: Str.supervisor, value: row => row.sarparastName ?? "--", display: "sarparastName"},
        {label: Str.status, value: row => row.status ?? '--', display: "status"},
        {label: Str.percentageRealization, value: row => row.percentGrade ?? '--', display: "percentGrade"},
        {
            label: Str.changeProgram,
            value: row => <Link className="text-decoration-none"
                                to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i
                className="fa fa-exchange-alt font-icon text-danger"/></Link>,
            display: ""
        },
        {
            label: Str.showCheckList,
            value: row => <Link className="text-decoration-none"
                                to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i
                className="fa fa-list-check font-icon text-dark"/></Link>,
            display: ""
        },
        ...(assessType == AssessmentType.arzyabiJame ? [{
            label: Str.seniorEvaluator,
            value: row => <Link className="text-decoration-none"
                                to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i
                className="fa fa-hard-hat font-icon text-success"/></Link>,
            display: ""
        }] : []),
        ...(!isInternalAssess() ? [{
            label: Str.manageAssessmentTeam,
            value: row => <i className="fa fa-users font-icon text-warning" onClick={() => {
                setSelectAssessment(row)
                assessmentTeamRef.current.openModal();
            }}/>,
            display: ""
        }] : []),
        ...(assessType == AssessmentType.rastiAzmai && assessType == AssessmentType.arzyabiMojadad ? [{
            label: Str.determiningPackageMeasures,
            value: row => <Link className="text-decoration-none"
                                to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i
                className="fa fa-boxes-packing font-icon text-primary"/></Link>,
            display: ""
        }] : []),
        ...(assessType == AssessmentType.rastiAzmai? [{
            label: Str.createEvaluationPackage,
            value: row => <i className="fa fa-plus-square font-icon text-primary" onClick={() => {
                verificationAssessmentRef.current.openModal()
                setSelectAssessment(row)
            }}/>,
            display: ""
        }] : []),
        {
            label: Str.edit,
            value: row => (
                <i className="fa fa-edit font-icon color-Purple" onClick={() => {
                    editAssessmentRef.current.openModal()
                    setSelectAssessment(row)
                }}/>),
            display: ""
        },
        {
            label: Str.returnEditMode,
            value: row => (
                <Link to={Address.editAxis(row.guid)}><i className="fa fa-undo font-icon color-orange"/></Link>),
            display: ""
        },
        {
            label: Str.delete,
            value: row => (
                <i className="fa fa-trash font-icon text-danger" onClick={() => {
                    deleteEvaluation(row.guid)
                }}/>),
            display: ""
        },
    ]
    useEffect(() => {
        getAssessmentType()
    }, [])
    const save = async (model, {setFieldValue}) => {
        const fromDate = DateHelper.convertForServer(model.fromDate, DateHelper.dashFormat);
        const toDate = DateHelper.convertForServer(model.toDate, DateHelper.dashFormat);
        const organizationGuid = institute.organizationGuid
        if (Object.keys(baseAssessment).length > 0) {
            model.accreditationInstanceGuid = baseAssessment.guid
        }
        const sarparastGuid = model.arzyabSarparastGuid == "" ? null : model.arzyabSarparastGuid;
        const result = await Api.post(ApiUrls.saveAssessment(), {
            accreditationInstanceGuid: model.accreditationInstanceGuid,
            arzyabSarparastGuid: sarparastGuid,
            fromDate: fromDate,
            toDate: toDate,
            organizationGuid: organizationGuid,
            etebarDorehGUID: model.etebarDorehGUID,
            instanceTypeId: Number(model.instanceTypeId),
        })
        if (result.success) {
            MyAlert.success(Str.addAssessmentSuccess);
            setFieldValue('fromDate', "")
            setFieldValue('toDate', "")
            setFieldValue('arzyabSarparastGuid', "")
            setFieldValue('accreditationInstanceGuid', null)
            setFieldValue('arzyabSarparastName', "")
            setFieldValue('arzyabiPayehName', "")
            setFieldValue('evaluationId', "")
            setBaseAssessment({})
            getGridData(model.instanceTypeId, model.etebarDorehGUID)
        }
    }
    const validationObj = Yup.object().shape({
        etebarDorehGUID: Yup.string().required(Str.requiredField),
        instanceTypeId: Yup.string().required((Str.requiredField)),
        fromDate: Yup.string().required(Str.requiredField),
        ...(!isInternalAssess() && {arzyabSarparastGuid: Yup.string().required(Str.requiredField)}),
        ...((assessType == AssessmentType.arzyabiMojadad || assessType == AssessmentType.rastiAzmai) ? {accreditationInstanceGuid: Yup.string().required(Str.requiredField)} : {accreditationInstanceGuid: Yup.string().nullable()}),
        toDate: Yup.string().required(Str.requiredField).when('fromDate', (fromDate, schema) => {
            return fromDate && schema.test({
                message: Str.afterStartMessage,
                test: value => {
                    const startDate = new DateObject({
                        date: fromDate[0] ?? new DateObject({calendar: persian, locale: persian_en}),
                        calendar: persian,
                        locale: persian_fa
                    }).toDate().getTime();
                    const endDate = new DateObject({
                        date: value ?? new DateObject({calendar: persian, locale: persian_en}),
                        calendar: persian,
                        locale: persian_fa
                    }).toDate().getTime();
                    if (value && startDate && endDate) {
                        return endDate > startDate
                    } else {
                        return true
                    }
                }
            });
        }),
    })
    const getAssessmentType = async () => {
        const result = await Api.get(ApiUrls.getAssessmentType())
        if (result.success) {
            const assessmentTypeList = result.data.value.map(item => {
                return {label: item.title, value: item.id}
            })
            setAssessmentType(assessmentTypeList)
        }
    }

    useEffect(() => {
        if (assessType && selectedAccreditation && Object.keys(institute).length > 0) {
            getGridData()
        }
    }, [assessType, selectedAccreditation, institute])
    const getGridData = async (a = assessType, e = selectedAccreditation) => {
        const result = await Api.get(ApiUrls.getAssessmentsInType(ApiUrls.query({
            instanceTypeId: a,
            etebarDorehGUID: e,
            organizationGuid: institute.organizationGuid
        })))
        if (result.success) {
            setRows(result.data)
        }
    }
    const deleteEvaluation = (id) => {
        Confirm.showConfirm(Str.deleteEvaluation, Str.sureDeleteEvaluation,async () => {
            const result = await Api.delete(ApiUrls.deleteAssessment(id))
            if (result.success) {
                MyAlert.success(Str.deleteSuccessEvaluation)
                getGridData()
            }
        })
    }
    return (
        <Card className="pb-3">
            <CardHeader>
                <div className="d-flex justify-content-between card-header-custom"><span
                    className="text-header">{Str.assessmentManagement}</span>
                </div>
            </CardHeader>
            <CardBody>
                <MyModal
                    title={Str.assessmentHistoryInstitute(BaseHelper.institute(institute.orgTypeTitle, institute.organizationTitle))}
                    size="lg" ref={assessmentHistoryModal}>
                    <AssessmentHistory/>
                </MyModal>
                <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
                        onSubmit={save}>
                    {
                        (props) => {
                            const {handleSubmit, setFieldValue, setErrors} = props;
                            return (
                                <div className="form-wrapper border-dash-primary mb-2">
                                    <div className=" pt-0 px-0 mb-2">
                                        <div className="row p-3">
                                            <div className="col-12 col-md-6 py-2">
                                                <MyLabel label={`${Str.instituteName} : `} htmlFor="accreditaion"
                                                         isRequired={false}/>
                                                <span
                                                    className="font-weight-bold px-1 font-size-small">{BaseHelper.institute(institute.orgTypeTitle, institute.organizationTitle)}</span>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="d-flex">
                                                    <InLineLabel label={Str.accreditationPeriod}
                                                                 htmlFor="etebarDorehGUID"
                                                                 isRequired={false}/>
                                                    <SimpleSelect withAll={false} className="width-full" name="etebarDorehGUID"
                                                                  options={accreditations} value={selectedAccreditation}
                                                                  changeItem={(selectedItem) => {
                                                                      setSelectedAccreditation(selectedItem)
                                                                      setFieldValue('etebarDorehGUID', selectedItem)
                                                                  }}/>
                                                </div>
                                                <MyErrorForm errorFor="etebarDorehGUID" formik={props}/>
                                            </div>
                                        </div>
                                        <div className="row px-3">
                                            <div className="col-12 assessment-history-wrapper">
                         <span className="btn btn-primary" onClick={() => {
                             assessmentHistoryModal.current.openModal()
                         }}>{Str.assessmentHistory}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <DashDivider title={Str.selectAssessmentType}/>
                                    <div className="pt-3 mb-3">
                                        <div className="p-1">
                                            <MyRadioButton name="instanceTypeId" formik={props}
                                                           changeItem={(state) => {
                                                               setErrors({})
                                                               setAssessType(state)
                                                               setFieldValue('fromDate', "")
                                                               setFieldValue('toDate', "")
                                                               setFieldValue('arzyabSarparastGuid', "")
                                                               setFieldValue('accreditationInstanceGuid', null)
                                                               setFieldValue('arzyabSarparastName', "")
                                                               setFieldValue('arzyabiPayehName', "")
                                                               setFieldValue('evaluationId', "")
                                                               setBaseAssessment({})
                                                           }}
                                                           options={assessmentTypes}/>
                                        </div>
                                    </div>
                                    {
                                        assessType ? <div className="pt-3">
                                            <DashDivider title={`${Str.reg} ${assessTypeName}`}/>
                                            {assessType == AssessmentType.arzyabiDakheli || assessType == AssessmentType.arzybiDakheliIdeal ?
                                                <InternalAssessmentForm props={props}/> :
                                                <ComprehensiveAssessment removeBaseAssessment={() => {
                                                    setBaseAssessment({})
                                                    setFieldValue('accreditationInstanceGuid', null)
                                                }} baseAssess={baseAssessment} selectedBaseAssessment={(state) => {
                                                    setBaseAssessment(state)
                                                    setFieldValue('accreditationInstanceGuid', state.guid)
                                                }} instituteId={institute.organizationGuid}
                                                                         accreditationId={selectedAccreditation}
                                                                         assessType={assessType} props={props}/>}
                                            <div className="row p-3">
                                                <div className="col-12">
                                                    <button className="btn btn-save"
                                                            onClick={() => handleSubmit()}>{Str.save}
                                                    </button>
                                                    <button className="btn btn-cancel mx-1" onClick={() => {
                                                        setFieldValue('fromDate', "")
                                                        setFieldValue('toDate', "")
                                                        setFieldValue('arzyabSarparastGuid', "")
                                                        setFieldValue('accreditationInstanceGuid', null)
                                                        setFieldValue('arzyabSarparastName', "")
                                                        setFieldValue('arzyabiPayehName', "")
                                                        setFieldValue('evaluationId', "")
                                                        setBaseAssessment({})
                                                    }}>{Str.newCase}</button>
                                                </div>
                                            </div>
                                        </div> : ""
                                    }
                                </div>
                            )
                        }
                    }
                </Formik>
                {assessType && selectedAccreditation ? <div className="mb-5 mt-4">
                    <Grid
                        withFooter={false}
                        expandableRow={false}
                        columns={columns}
                        rows={rows}
                        totalCount={0}
                        goToPage={(page) => console.log(page)}
                        getPageSize={(ps) => console.log(ps)}
                        checkable={false}
                        pageNumber={1}
                        sorted={(state) => setRows(state)}
                        sort={{key: "title", direction: "asc"}}
                    />
                </div> : ""}
                {selectAssessment ? <>
                    <MyModal
                        title={`${Str.manageAssessmentTeam} ، ${selectAssessment.instanceTypeName} \u202B ${DateHelper.toJalali(selectAssessment.dateTo)} \u202A ${BaseHelper.institute(institute.orgTypeTitle, institute.organizationTitle)}`}
                        size="lg"
                        ref={assessmentTeamRef}>
                        <ManageAssessmentTeam refreshTable={() => {
                            getGridData()
                        }} selectedAssessment={selectAssessment} accreditationId={selectedAccreditation}/>
                    </MyModal>
                    <MyModal
                        title={`${Str.editAssessment} ، ${selectAssessment.instanceTypeName} \u202B ${DateHelper.toJalali(selectAssessment.dateTo)} \u202A ${BaseHelper.institute(institute.orgTypeTitle, institute.organizationTitle)}`}
                        ref={editAssessmentRef} size="lg">
                        <EditAssessment instanceType={assessType} selectedAssessment={selectAssessment}
                                        refreshTabel={() => {
                                            getGridData()
                                        }}/>
                    </MyModal>
                    <MyModal ref={verificationAssessmentRef} size="md" title={`${Str.createVerificationAssessmentFor} ${BaseHelper.institute(institute.orgTypeTitle, institute.organizationTitle)}`}>
                        <VerificationAssessment selectedAssessment={selectAssessment}/>
                    </MyModal>
                </> : ""}
            </CardBody>
        </Card>
    )
}
export default AssessmentManagement