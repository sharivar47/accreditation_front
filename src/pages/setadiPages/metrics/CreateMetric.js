import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../dev/localization";
import {useNavigate, useSearchParams} from "react-router-dom";
import * as Yup from "yup";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import MyTextArea from "../../../components/form/MyTextArea";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextInput from "../../../components/form/MyTextInput";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import {MyRadioButton} from "../../../components/form/MyRadioButton";
import MyCheckBox from "../../../components/form/MyCheckBox";
import {useEffect, useState} from "react";

const CreateMetric = () => {
    const navigate = useNavigate()
    const [metricLevel, setMetricLevel] = useState([])
    const [searchParams] = useSearchParams();
    const goBack = () => {
        navigate(-1)
    };
    const init = {
        title: "",
        sortOrder: "",
        code: "",
        weightedCoefficient: "",
        sanjehLevel: "",
        hasAttachmentForArzyabi: false,
        isIdeal: false
    };
    const validationObj = Yup.object().shape({
        title: Yup.string().required(Str.requiredField),
        code: Yup.string().required(Str.requiredField),
        sanjehLevel: Yup.string().required(Str.requiredField),
        weightedCoefficient:Yup.string(),
        sortOrder: Yup.string(),
        hasAttachmentForArzyabi: Yup.bool(),
        isIdeal: Yup.bool(),
    })
    const standardId = searchParams.get('standardId')
    const save = async (model, {resetForm}) => {
        const result = await Api.post(ApiUrls.addMetric(), {...model, standardGuid: standardId})
        if (result.success) {
            resetForm()
            MyAlert.success(Str.addMetricSuccess)
        }
    }
    useEffect(() => {
        metricLevelList()
    }, [])
    const metricLevelList = async () => {
       const result = await Api.get(ApiUrls.getMetricLevel())
        if (result.success) {
           const levelList = result.data.value.map(item => {
               return {value: item.id, label: item.title}
           })
            setMetricLevel(levelList)
        }
    }
    return(
        <Card>
            <CardHeader>
                <div className="d-flex justify-content-between card-header-custom bg-primary text-white"><span
                    className="text-header">{Str.createMetric}</span>
                    <span onClick={goBack} className="d-inline-flex back-text text-decoration-none"><i
                        className="fa fa-arrow-left back-icon"/></span>
                </div>
            </CardHeader>
            <CardBody>
                <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
                        onSubmit={save}>
                    {
                        (props) => {
                            const {handleSubmit, resetForm} = props;
                            return (<form className="form-wrapper" onSubmit={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                            }}>
                                <div className="row mb-1">
                                    <div className="col-12 col-md-6">
                                        <MyLabel htmlFor="title" label={Str.metricTitle} isRequired={true}/>
                                        <MyTextArea name="title" formik={props}/>
                                        <MyErrorForm errorFor="title" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-3">
                                        <MyLabel htmlFor="sortOrder" label={Str.sort} isRequired={false}/>
                                        <MyTextInput name="sortOrder" formik={props}/>
                                        <MyErrorForm errorFor="sortOrder" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-3">
                                        <MyLabel htmlFor="weightedCoefficient" label={Str.weightingFactor} isRequired={false}/>
                                        <MyTextInput name="weightedCoefficient" formik={props}/>
                                        <MyErrorForm errorFor="weightedCoefficient" formik={props}/>
                                    </div>
                                </div>
                                <div className="row mb-2">
                                    <div className="col-12 col-md-2">
                                        <MyLabel htmlFor="code" label={Str.metricCode} isRequired={true}/>
                                        <MyTextInput name="code" formik={props}/>
                                        <MyErrorForm errorFor="code" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-2 d-flex align-items-center">
                                        <MyCheckBox name="hasAttachmentForArzyabi" formik={props}/>
                                        <MyLabel htmlFor="hasAttachmentForArzyabi" label={Str.hasAttachment} isRequired={false}/>
                                        <MyErrorForm errorFor="hasAttachmentForArzyabi" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-2 d-flex align-items-center">
                                        <MyCheckBox name="isIdeal" formik={props}/>
                                        <MyLabel htmlFor="isIdeal" label={Str.metricIdeal} isRequired={false}/>
                                        <MyErrorForm errorFor="isIdeal" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-6 d-flex flex-column justify-content-center">
                                        <MyLabel htmlFor="sanjehLevel" label={Str.metricLevel} isRequired={true}/>
                                        <MyRadioButton options={metricLevel} name="sanjehLevel" formik={props}/>
                                        <MyErrorForm errorFor="sanjehLevel" formik={props}/>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12">
                                        <button className="btn btn-save" onClick={() => handleSubmit()}>{Str.save}
                                        </button>
                                        <button className="btn btn-cancel mx-1" onClick={() => {
                                            resetForm()
                                        }}>{Str.newCase}</button>
                                    </div>
                                </div>
                            </form>)
                        }
                    }
                </Formik>
            </CardBody>
        </Card>
    )
}
export default CreateMetric