import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Str from "../../../dev/localization";
import ApiUrls from "../../../dev/service/ApiUrls";
import Grid from "../../../components/grid/Grid";
import {useEffect, useRef, useState} from "react";
import MyLabel from "../../../components/form/MyLabel";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextInput from "../../../components/form/MyTextInput";
import {Formik} from "formik";
import * as Yup from "yup";
import MyCheckBoxGroup from "../../../components/form/MyCheckBoxGroup";
import Api from "../../../dev/service/Api";
import {MyAlert} from "../../../components/ui/MyAlert";
import SelectAccreditation from "../../../components/feature/SelectAccreditation";
import MyModal from "../../../components/ui/MyModal";
import AddMetricToPackage from "./AddMetricToPackage";

const EvaluationPackage = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const [assessmentTypes, setAssessmentTypes] = useState([])
    const [selectedAccreditation, setSelectedAccreditation] = useState('')
    const [init, setInit] = useState({title: "", titleCode: "", instanceTypeIds: [], etebarDorehGuid: ""})
    const [selectedPackage, setSelectedPackage] = useState({})
    const metricModalRef = useRef(null)
    const columns = [
        {label: Str.packageName, value: row => row.title, display: "title"},
        {label: Str.latinName, value: row => row.titleCode, display: "titleCode"},
        {label: Str.assignmentMetric, value: row => <i className="fa fa-star font-icon cursor-pointer text-success" onClick={() => {
            metricModalRef.current.openModal()
            setSelectedPackage(row)
            }}/>, display: "assignmentMetric"},
        {label: Str.edit, value: row => (<i className="fa fa-edit font-icon cursor-pointer text-primary" onClick={() => {
            setInit({guid: row.guid, etebarDorehGuid: selectedAccreditation, title: row.title, titleCode: row.titleCode, instanceTypeIds: row.instanceTypeIds.split(',').map(item => item.toString())})
            }}/>), display: ""},
    ]
    const validationObj = Yup.object().shape({
        title: Yup.string().required(Str.requiredField),
        titleCode: Yup.string().matches(/^[A-Za-z0-9]+$/, Str.onlyEnglishCharacter).required(Str.requiredField),
        etebarDorehGuid: Yup.string().required(Str.requiredField),
        instanceTypeIds: Yup.array().min(1, Str.atLeastOneRequired).of(Yup.string().required()),
    })
    useEffect(() => {
        getAssessmentType()
    }, [])
    useEffect(() => {
        if (selectedAccreditation) {
            getPackages()
        } else {
            setRows([])
        }
    }, [selectedAccreditation, pageNumber, pageSize])
    const getPackages = async() => {
        const result = await Api.get(ApiUrls.getEvaluationPackages(selectedAccreditation, ApiUrls.query({PageNumber: pageNumber, PageSize: pageSize})))
        if (result.success) {
            setRows(result.data.items)
            setTotalCount(result.data.totalItems)
        }
    }
    const getAssessmentType = async () => {
        const result = await Api.get(ApiUrls.getAssessmentType())
        if (result.success) {
            const assessmentTypeList = result.data.value.map(item => {
                return {label: item.title, value: item.id.toString()}
            })
            setAssessmentTypes(assessmentTypeList)
        }
    }
    const save = async(model, {setFieldValue}) => {
        if (init.guid) {
            const res = await Api.put(ApiUrls.editEvaluationPackage(init.guid), {
                title: model.title,
                titleCode: model.titleCode,
                instanceTypeIds: model.instanceTypeIds
            })
            if (res.success) {
                MyAlert.success(Str.editEvaluationPackageSuccess)
                getPackages()
                setFieldValue('title', "");
                setFieldValue('titleCode', "");
                setFieldValue('guid', "");
                setFieldValue('instanceTypeIds', []);
            }
        } else {
            const result = await Api.post(ApiUrls.addEvaluationPackage(), {...model})
            if (result.success) {
                MyAlert.success(Str.addSuccessEvaluationPackage)
                getPackages()
                setFieldValue('title', "");
                setFieldValue('titleCode', "");
                setFieldValue('guid', "");
                setFieldValue('instanceTypeIds', []);
            }
        }
    }
    return(
        <Row>
            <Col xs={12} className="mb-1">
                <Card>
                    <CardBody>
                        <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
                                onSubmit={save}>
                            {
                                (props) => {
                                    const {handleSubmit, setFieldValue, values} = props;
                                    return (<form className="form-wrapper" onSubmit={(e) => {
                                        e.preventDefault()
                                        e.stopPropagation()
                                    }}>
                                        <div className="row mb-2">
                                            <SelectAccreditation formik={props} name="etebarDorehGuid" changeAcc={(state) => {
                                                setFieldValue('etebarDorehGuid', state)
                                                setSelectedAccreditation(state)
                                            }}/>
                                            <div className="col-12 col-md-3">
                                                <MyLabel htmlFor="title" label={Str.packageName} isRequired={true}/>
                                                <MyTextInput name="title" formik={props}/>
                                                <MyErrorForm errorFor="title" formik={props}/>
                                            </div>
                                            <div className="col-12 col-md-3">
                                                <MyLabel htmlFor="titleCode" label={Str.latinName} isRequired={true}/>
                                                <MyTextInput name="titleCode" formik={props}/>
                                                <MyErrorForm errorFor="titleCode" formik={props}/>
                                            </div>
                                        </div>
                                        <div className="row mb-3">
                                            <div className="col-12">
                                                <MyLabel htmlFor="instanceTypeIds" label={Str.evaluationTitle} isRequired={true}/>
                                                <MyCheckBoxGroup formik={props} options={assessmentTypes} name="instanceTypeIds"/>
                                                <MyErrorForm errorFor="instanceTypeIds" formik={props}/>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-12">
                                                <button className="btn btn-save" onClick={() => handleSubmit()}>{Str.save}
                                                </button>
                                                <button className="btn btn-cancel mx-1" onClick={() => {
                                                    setFieldValue('title', "");
                                                    setFieldValue('titleCode', "");
                                                    setFieldValue('guid', "");
                                                    setFieldValue('instanceTypeIds', []);
                                                }}>{Str.newCase}</button>
                                            </div>
                                        </div>
                                    </form>)
                                }
                            }
                        </Formik>
                    </CardBody>
                </Card>
            </Col>
            <Col xs={12}>
                <Card>
                    <CardHeader>
                        <div className="d-flex justify-content-between card-header-custom"><span
                            className="text-header">{Str.evaluationPackage}</span>
                        </div>
                    </CardHeader>
                    <CardBody>
                        <Grid
                            expandableRow={false}
                            columns={columns}
                            rows={rows}
                            totalCount={totalCount}
                            goToPage={(page) => setPageNumber(page)}
                            getPageSize={(ps) => setPageSize(ps)}
                            checkable={false}
                            pageNumber = {pageNumber}
                            sorted={(state) => setRows(state)}
                            sort={{key: "title", direction: "asc"}}
                        />
                    </CardBody>
                </Card>
                <MyModal ref={metricModalRef} size="lg" title={Str.addMetricToEvPackage + ' ' + selectedPackage?.title}><AddMetricToPackage evPackage={selectedPackage} accreditationId={selectedAccreditation}/></MyModal>
            </Col>
        </Row>
    )
}
export default EvaluationPackage