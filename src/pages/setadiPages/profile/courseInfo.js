import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import MyTextInput from "../../../components/form/MyTextInput";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import {MyRadioButton} from "../../../components/form/MyRadioButton";
import Grid from "../../../components/grid/Grid";

const CourseInfo = () => {
    const [typeCourse, setTypeCourse] = useState([])
    const [init, setInit] = useState({
        dorehAmoozeshiGuid: "",
        dorehTitle: "",
        bargozarKonnandeh: "",
        dorehHours: "",
        dorehRole: ""
    })
    const [rows, setRows] = useState([]);
    const columns = [
        {label: Str.courseType, value: row => row.dorehTitle, display: "dorehTitle"},
        {label: Str.courseTitle, value: row => row.dorehAmoozeshiTitle, display: "dorehAmoozeshiTitle"},
        {label: Str.roleInCourse, value: row => row.dorehRole ? Str.teacher : Str.student, display: "order"},
        {label: Str.courseOrganizer, value: row => row.bargozarKonandeh, display: "bargozarKonandeh"},
        {label: Str.courseHoures, value: row => row.dorehHours, display: "dorehHours"},
        {label: Str.edit, value: row => <i className="fa fa-edit text-primary font-icon" onClick={() => {
            setInit({
                dorehAmoozeshiGuid: row.dorehAmoozeshiGUID,
                dorehTitle: row.dorehTitle,
                bargozarKonnandeh: row.bargozarKonandeh,
                dorehHours: row.dorehHours,
                dorehRole: row.dorehRole.toString(),
                guid: row.guid
            })
            }}/>, display: "edit"},
    ]
    const validationObj = Yup.object().shape({
        dorehAmoozeshiGuid: Yup.string().required(Str.requiredField),
        dorehTitle: Yup.string().required(Str.requiredField),
        bargozarKonnandeh: Yup.string().required(Str.requiredField),
        dorehHours: Yup.number().typeError(Str.mustNumber).positive(Str.positiveNumber).required(Str.requiredField),
        dorehRole: Yup.string().required(Str.requiredField),
    })
    useEffect(() => {
        getCourseType()
        getCourseList()
    }, [])
    const getCourseType = async () => {
      const result = await Api.get(ApiUrls.getListDorehType())
        if (result.success) {
            const list = result.data.value.map(item => {
                return {label: item.title, value: item.guid}
            })
            setTypeCourse(list)
        }
    }
    const getCourseList = async() => {
        const result = await Api.get(ApiUrls.getCourseList())
        if (result.success) {
            setRows(result.data)
        }
    }
    const save = async(model, {resetForm})=> {
        if (init.guid) {
            const res1 = await Api.put(ApiUrls.editCourse(init.guid), {
                dorehAmoozeshiGUID: model.dorehAmoozeshiGuid,
                dorehTitle: model.dorehTitle,
                bargozarKonandeh: model.bargozarKonnandeh,
                dorehHours: model.dorehHours,
                dorehRole: JSON.parse(model.dorehRole)
            })
            if (res1.success) {
                getCourseList()
                resetForm()
                setInit({
                    dorehAmoozeshiGuid: "",
                    dorehTitle: "",
                    bargozarKonnandeh: "",
                    dorehHours: "",
                    dorehRole: "",
                })
                MyAlert.success(Str.editSuccess)
            }
        } else {
            const result = await Api.post(ApiUrls.addCourse(), {
                dorehAmoozeshiGuid: model.dorehAmoozeshiGuid,
                dorehTitle: model.dorehTitle,
                bargozarKonnandeh: model.bargozarKonnandeh,
                dorehHours: model.dorehHours,
                dorehRole: JSON.parse(model.dorehRole)
            })
            if (result.success) {
                MyAlert.success(Str.addSuccessCourse)
                getCourseList()
                resetForm()
            }
        }
    }
   return(
       <div className="row course-form">
           <div className="col-12 mb-4">
               <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
                   {(props) => {
                       const {handleSubmit,resetForm} = props;
                       return (
                           <div className="form-wrapper">
                               <div className="row">
                                   <div className="col-12 col-md-4">
                                       <MyLabel htmlFor="dorehAmoozeshiGuid" label={Str.courseType} isRequired={true}/>
                                       <ReactSelect formik={props} name="dorehAmoozeshiGuid" options={typeCourse} searchable={true}/>
                                       <MyErrorForm errorFor="dorehAmoozeshiGuid" formik={props}/>
                                   </div>
                                   <div className="col-12 col-md-4">
                                       <MyLabel htmlFor="dorehTitle" label={Str.courseTitle} isRequired={true}/>
                                       <MyTextInput formik={props} name="dorehTitle"/>
                                       <MyErrorForm errorFor="dorehTitle" formik={props}/>
                                   </div>
                                   <div className="col-12 col-md-4">
                                       <MyLabel htmlFor="bargozarKonnandeh" label={Str.courseOrganizer} isRequired={true}/>
                                       <MyTextInput formik={props} name="bargozarKonnandeh" />
                                       <MyErrorForm errorFor="bargozarKonnandeh" formik={props}/>
                                   </div>
                               </div>
                               <div className="row mb-2">
                                   <div className="col-12 col-md-4">
                                       <MyLabel htmlFor="dorehHours" label={Str.courseHoures} isRequired={true}/>
                                       <MyTextInput formik={props} name="dorehHours" />
                                       <MyErrorForm errorFor="dorehHours" formik={props}/>
                                   </div>
                                   <div className="col col-md-4 d-flex flex-column justify-content-center">
                                       <MyLabel label={Str.roleInCourse} isRequired={true} htmlFor="dorehRole"/>
                                       <MyRadioButton formik={props} name="dorehRole" options={[{label: Str.teacher, value: "true"}, {label: Str.student, value: "false"}]}/>
                                       <MyErrorForm errorFor="dorehRole" formik={props}/>
                                   </div>
                               </div>
                               <div className="row">
                                   <div className="col-12">
                                       <button onClick={() => handleSubmit()}
                                               className="btn btn-save mx-1">{Str.save}</button>
                                       <button className="btn btn-cancel mx-1" onClick={() => {
                                           resetForm()
                                           setInit({
                                               dorehAmoozeshiGuid: "",
                                               dorehTitle: "",
                                               bargozarKonnandeh: "",
                                               dorehHours: "",
                                               dorehRole: "",
                                               guid: ""
                                           })
                                       }}>{Str.newCase}</button>
                                   </div>
                               </div>
                           </div>
                       )
                   }}
               </Formik>
           </div>
           <div className="col-12">
               <Grid
                   expandableRow={false}
                   columns={columns}
                   rows={rows}
                   totalCount={0}
                   withFooter={false}
                   goToPage={(page) => console.log(page)}
                   getPageSize={(ps) => console.log(ps)}
                   checkable={false}
                   pageNumber = {1}
                   sorted={(state) => setRows(state)}
                   sort={{key: "dorehTitle", direction: "asc"}}
               />
           </div>
       </div>
   )
}
export default CourseInfo