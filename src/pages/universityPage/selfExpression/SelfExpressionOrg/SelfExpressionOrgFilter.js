import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../../components/form/MyLabel";
import ReactSelect from "../../../../components/form/ReactSelect";
import MyErrorForm from "../../../../components/form/MyErrorForm";
import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import {useSearchParams} from "react-router-dom";
import Api from "../../../../dev/service/Api";
import ApiUrls from "../../../../dev/service/ApiUrls";

const SelfExpressionOrgFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [init, setInit] = useState({
        MehvarGUID: "",
        ZirMehvarGuid: "",
        StandardGuid: "",
        UniversityOpinion: "",
    })
    const [searchParams] = useSearchParams();
    const accreditationId = searchParams.get('accreditationId')
    const [axises, setAxises] = useState([])
    const [subAxises, setSubAxises] = useState([])
    const [standards, setStandards] = useState([])

    useEffect(() => {
        getAxis()
    }, [accreditationId])
    const getAxis = async () => {
        const result = await Api.get(ApiUrls.selectListAxis(accreditationId))
        if (result.success) {
            const axisList = result.data.map(item => {
                return {label: item.title, value: item.guid}
            })
            setAxises(axisList)
        }
    }
    const getSubAxis = async (axisId) => {
        const result = await Api.get(ApiUrls.getSubAxisSelectList(axisId))
        if (result.success) {
            const subAxisList = result.data.map(item => {
                return {label: item.title, value: item.guid}
            })
            setSubAxises(subAxisList)
        }
    }
    const getStandards = async (subAxisId) => {
        const result = await Api.get(ApiUrls.getStandardSelectList(subAxisId))
        if (result.success) {
            const standardList = result.data.map(item => {
                return {label: item.title, value: item.guid}
            })
            setStandards(standardList)
        }
    }
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const validationObj = Yup.object().shape({
        MehvarGUID: Yup.string().nullable(),
        ZirMehvarGuid: Yup.string().nullable(),
        StandardGuid: Yup.string().nullable(),
        UniversityOpinion: Yup.string().nullable(),
    })
    const save = (model) => {
        getFilters(model)
    }
    const handleReset = (props) => {
        const {setFieldValue} = props;
        setFieldValue("MehvarGUID", "")
        setFieldValue("ZirMehvarGuid", "")
        setFieldValue("StandardGuid", "")
        setFieldValue("UniversityOpinion", "")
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
                <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, setFieldValue} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}>
                            <div className="row">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="MehvarGUID" label={Str.axis}
                                             isRequired={false}/>
                                    <ReactSelect changeItem={(state) => {
                                        setFieldValue("ZirMehvarGuid", "")
                                        setFieldValue("StandardGuid", "")
                                        getSubAxis(state)
                                    }} formik={props}
                                                 name="MehvarGUID" options={axises}/>
                                    <MyErrorForm errorFor="MehvarGUID" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="ZirMehvarGuid" label={Str.subAxis} isRequired={false}/>
                                    <ReactSelect changeItem={(state) => {
                                        getStandards(state)
                                        setFieldValue("StandardGuid", "")
                                    }} name="ZirMehvarGuid" formik={props} options={subAxises}/>
                                    <MyErrorForm formik={props} errorFor="ZirMehvarGuid"/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="StandardGuid" label={Str.standard} isRequired={false}/>
                                    <ReactSelect name="StandardGuid" formik={props} options={standards}/>
                                    <MyErrorForm formik={props} errorFor="StandardGuid"/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="UniversityOpinion"
                                             label={Str.opinionUniAcc}
                                             isRequired={false}/>
                                    <ReactSelect name="UniversityOpinion" formik={props} options={[{label: Str.approvedOpinion, value: true}, {label: Str.rejectedOpinion, value: false}]}/>
                                    <MyErrorForm formik={props} errorFor="UniversityOpinion"/>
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
export default SelfExpressionOrgFilter