import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import * as Yup from "yup";
import Str from "../../../dev/localization";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import MyTextArea from "../../../components/form/MyTextArea";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextInput from "../../../components/form/MyTextInput";
import {MyRadioButton} from "../../../components/form/MyRadioButton";
import MyCheckBox from "../../../components/form/MyCheckBox";

const EditMetric = ({selectedMetric, afterEdit = () => {}}) => {
 const [init, setInit] = useState({title: "", code: "", sortOrder: "", sanjehLevelId: "", weightedCoefficient: "", hasAttachmentForArzyabi: false, isIdeal: false});
 const [metricLevel, setMetricLevel] = useState([])
 const validationObj = Yup.object().shape({
  title: Yup.string().required(Str.requiredField),
  code: Yup.string().required(Str.requiredField),
  sanjehLevelId: Yup.string().required(Str.requiredField),
  weightedCoefficient:Yup.string(),
  sortOrder: Yup.string(),
  hasAttachmentForArzyabi: Yup.bool(),
  isIdeal: Yup.bool(),
 });
 const navigate = useNavigate();
 useEffect(() => {
  metric()
 }, [selectedMetric.guid])
 const metric = async () => {
  const result = await Api.send(ApiUrls.getMetric(selectedMetric.guid))
  if (result.success) {
   setInit({
    title: result.data.title,
    code: result.data.code,
    sanjehLevelId: result.data.sanjehLevelId,
    weightedCoefficient:result.data.weightedCoefficient,
    sortOrder: result.data.sortOrder,
    hasAttachmentForArzyabi: result.data.hasAttachmentForArzyabi,
    isIdeal: result.data.isIdeal
   })
  }
 }
 const goBack = () => {
  navigate(-1)
 };
 const save = async (model) => {
  const result = await Api.put(ApiUrls.editMetric(selectedMetric.guid), model)
  if (result.success) {
   MyAlert.success(Str.editSuccess)
   afterEdit()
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
         <div className="col-12 col-md-6">
          <MyLabel htmlFor="title" label={Str.metricTitle} isRequired={true}/>
          <MyTextArea name="title" formik={props}/>
          <MyErrorForm errorFor="title" formik={props}/>
         </div>
         <div className="col-12 col-md-3">
          <MyLabel htmlFor="sortOrder" label={Str.sort} isRequired={true}/>
          <MyTextInput name="sortOrder" formik={props}/>
          <MyErrorForm errorFor="sortOrder" formik={props}/>
         </div>
         <div className="col-12 col-md-3">
          <MyLabel htmlFor="weightedCoefficient" label={Str.weightingFactor} isRequired={true}/>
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
          <MyLabel htmlFor="sanjehLevelId" label={Str.metricLevel} isRequired={true}/>
          <MyRadioButton options={metricLevel} name="sanjehLevelId" formik={props}/>
          <MyErrorForm errorFor="sanjehLevelId" formik={props}/>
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
export default EditMetric