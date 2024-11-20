import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../dev/localization";
import {useNavigate, useParams, useSearchParams} from "react-router-dom";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextInput from "../../../components/form/MyTextInput";
import * as Yup from "yup";
import {useEffect, useState} from "react";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import MyTextArea from "../../../components/form/MyTextArea";
import MyTooltip from "../../../components/ui/MyTooltip";

const EditStandard = ({selectedStandard, afterEdit = () => {}}) => {
    const [init, setInit] = useState({
        title: "",
        shortTitle: "",
        code: "",
        weightedCoefficient: "",
        sortOrder: ""
    });
    const validationObj = Yup.object().shape({
        title: Yup.string().required(Str.requiredField),
        code: Yup.string().required(Str.requiredField),
        weightedCoefficient: Yup.number().required(Str.requiredField).typeError(Str.numberOnly),
        sortOrder: Yup.number().required(Str.requiredField).typeError(Str.numberOnly),
        shortTitle: Yup.string().required(Str.requiredField),
    });
    const navigate = useNavigate();
    useEffect(() => {
        getStandard()
    }, [selectedStandard.guid])
    const getStandard = async () => {
        const result = await Api.send(ApiUrls.getStandard(selectedStandard.guid))
        if (result.success) {
            setInit(result.data.value)
        }
    }
    const goBack = () => {
        navigate(-1)
    };
    const save = async (model) => {
        delete model.guid
        const result = await Api.put(ApiUrls.editStandard(selectedStandard.guid), {
            title: model.title,
            code: model.code,
            weightedCoefficient: model.weightedCoefficient,
            sortOrder: model.sortOrder,
            shortTitle: model.shortTitle
        })
        if (result.success) {
            MyAlert.success(Str.editSuccess)
            afterEdit()
        }
    }
    return(
    <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
            onSubmit={save}>
        {
            (props) => {
                const {handleSubmit} = props;
                return (<form className="form-wrapper" onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                }}>
                    <div className="row mb-1">
                        <div className="col-12 col-md-7">
                            <MyLabel htmlFor="title" label={Str.standardTitle} isRequired={true}/>
                            <MyTextArea name="title" formik={props}/>
                            <MyErrorForm errorFor="title" formik={props}/>
                        </div>
                        <div className="col-12 col-md-5">
                            <MyLabel htmlFor="shortTitle" label={Str.shortTitle} isRequired={true}/>
                            <MyTextArea name="shortTitle" formik={props}/>
                            <MyErrorForm errorFor="shortTitle" formik={props}/>
                        </div>
                    </div>
                    <div className="row mb-2">
                        <div className="col-12 col-md-4">
                            <MyLabel htmlFor="code" label={Str.standardCode} isRequired={true}/>
                            <MyTextInput name="code" formik={props}/>
                            <MyErrorForm errorFor="code" formik={props}/>
                        </div>
                        <div className="col-12 col-md-4">
                            <MyLabel htmlFor="sortOrder" label={Str.sort} isRequired={true}/>
                            <MyTextInput name="sortOrder" formik={props}/>
                            <MyErrorForm errorFor="sortOrder" formik={props}/>
                        </div>
                        <div className="col-12 col-md-4">
                            <MyLabel htmlFor="weightedCoefficient" label={Str.weightingFactor} isRequired={true}/>
                            <MyTextInput name="weightedCoefficient" formik={props}/>
                            <MyErrorForm errorFor="weightedCoefficient" formik={props}/>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <button className="btn btn-save" onClick={() => handleSubmit()}>{Str.save}
                            </button>
                        </div>
                    </div>
                </form>)
            }
        }
    </Formik>
    )
}
export default EditStandard