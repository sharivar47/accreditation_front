import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextInput from "../../../components/form/MyTextInput";
import * as Yup from "yup";
import {useState} from "react";

const OtherTab = () => {
    const [activityType, setActivityType] = useState([])
    const [degree, setDegree] = useState([])
    const init = {
    };

    const validationObj = Yup.object().shape({

    })
    const save = async (model, {resetForm}) => {
        }
    return(
        <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
                onSubmit={save}>
            {
                (props) => {
                    const {handleSubmit, resetForm} = props;
                    return (<form className="form-wrapper" onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                    }}>
                        <div className="row mb-4">
                            <div className="col-12 col-md-4">
                                <MyLabel htmlFor="orgTypeGUID" label={Str.hospitalActivityType} isRequired={true}></MyLabel>
                                <ReactSelect name="orgTypeGUID" formik={props} options={activityType}/>
                                <MyErrorForm errorFor="orgTypeGUID" formik={props}/>
                            </div>
                            <div className="col-12 col-md-4">
                                <MyLabel htmlFor="etebarDorehGuid" label={Str.creditRatingLastCourse} isRequired={true}/>
                                <ReactSelect name="etebarDorehGuid" formik={props} options={degree}/>
                                <MyErrorForm errorFor="etebarDorehGuid" formik={props}/>
                            </div>
                            <div className="col-12 col-md-4">
                                <MyLabel htmlFor="title" label={Str.bedOccupancyRate} isRequired={true}/>
                                <MyTextInput name="title" formik={props}/>
                                <MyErrorForm errorFor="title" formik={props}/>
                            </div>
                        </div>
                        <div className="row mb-4">
                            <div className="col-12 col-md-4">
                                <MyLabel htmlFor="sortOrder" label={Str.metroHospital} isRequired={true}/>
                                <MyTextInput name="sortOrder" formik={props}/>
                                <MyErrorForm errorFor="sortOrder" formik={props}/>
                            </div>
                            <div className="col-12 col-md-4">
                                <MyLabel htmlFor="weightedCoefficient" label={Str.hospitalManager} isRequired={true}/>
                                <MyTextInput name="weightedCoefficient" formik={props}/>
                                <MyErrorForm errorFor="weightedCoefficient" formik={props}/>
                            </div>
                            <div className="col-12 col-md-4">
                                <MyLabel htmlFor="weightedCoefficient" label={Str.headHospital} isRequired={true}/>
                                <MyTextInput name="weightedCoefficient" formik={props}/>
                                <MyErrorForm errorFor="weightedCoefficient" formik={props}/>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-md-4">
                                <MyLabel htmlFor="weightedCoefficient" label={Str.responsibleImprovingQualityHospital} isRequired={true}/>
                                <MyTextInput name="weightedCoefficient" formik={props}/>
                                <MyErrorForm errorFor="weightedCoefficient" formik={props}/>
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
    )
}
export default OtherTab