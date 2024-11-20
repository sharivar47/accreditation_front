import {Formik} from "formik";
import MyLabel from "../../../../components/form/MyLabel";
import Str from "../../../../dev/localization";
import MyErrorForm from "../../../../components/form/MyErrorForm";
import MyDatePicker from "../../../../components/form/MyDatePicker";
import DateHelper from "../../../../dev/helpers/DateHelper";
import {AssessmentType} from "../../../../dev/enums/AssessmentType";
import SearchUser from "../../../../components/feature/SearchUser";
import * as Yup from "yup";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_en from "react-date-object/locales/persian_en";
import persian_fa from "react-date-object/locales/persian_fa";
import Api from "../../../../dev/service/Api";
import ApiUrls from "../../../../dev/service/ApiUrls";
import {MyAlert} from "../../../../components/ui/MyAlert";
import {useEffect, useState} from "react";
import MyTextInput from "../../../../components/form/MyTextInput";

const EditAssessment = ({selectedAssessment, refreshTabel, instanceType}) => {
    const [init, setInit] = useState({
        fromDate: "",
        toDate: "",
        arzyabSarparastGuid: "",
    });
    useEffect(() => {
        getAssessmentById(selectedAssessment.guid)
    }, [selectedAssessment.guid]);
    const getAssessmentById = async(id) => {
        const result = await Api.get(ApiUrls.getAssessmentById(id))
        if (result.success) {
            setInit({
                ...init,
                fromDate: DateHelper.toJalali(result.data.fromDate, DateHelper.slashFormat),
                toDate: DateHelper.toJalali(result.data.toDate, DateHelper.slashFormat),
                arzyabSarparastGuid: result.data.sarparastGuid,
                arzyabSarparastName: result.data.sarparastName,
                arzyabiPayehName: result.data.arzyabiPayehName,
            })
        }
    }
    const save = async (model) => {
        const fromDate = DateHelper.convertForServer(model.fromDate, DateHelper.dashFormat);
        const toDate = DateHelper.convertForServer(model.toDate, DateHelper.dashFormat);
            const result = await Api.put(ApiUrls.editAssessment(selectedAssessment.guid),
                {fromDate: fromDate,
                    toDate: toDate,
                    ...(selectedAssessment.sarparastGuid == null && {arzyabSarparastGuid: model.arzyabSarparastGuid})})
            if (result.success) {
                MyAlert.success(Str.successEditAssessment)
                refreshTabel()
            }
    }
    const validationObj = Yup.object().shape({
        fromDate: Yup.string().required(Str.requiredField),
       ...((instanceType == AssessmentType.arzyabiMojadad || instanceType == AssessmentType.rastiAzmai) && selectedAssessment.sarparastGuid == null ? {arzyabSarparastGuid: Yup.string().required(Str.requiredField)} : ""),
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
    const showSearchUser = (props) => {
     if ((instanceType == AssessmentType.arzyabiMojadad || instanceType == AssessmentType.rastiAzmai)) {
         if (selectedAssessment.sarparastGuid == null) {
             return (<div className="col-12 col-md-4">
                 <MyLabel label={Str.supervisor} htmlFor="arzyabSarparastGuid" isRequired={true}/>
                 <SearchUser name="arzyabSarparastGuid" formik={props}
                                defaultUser={props.values.arzyabSarparastName}
                                selectUser={(state) => {
                                    props.setFieldValue('arzyabSarparastGuid',  state)
                                }}/>
                 <MyErrorForm formik={props} errorFor="arzyabSarparastGuid"/>
             </div>)
         } else {
            return (
                <div className="col-12 col-md-4">
                    <MyLabel label={Str.supervisor} htmlFor="arzyabSarparastGuid" isRequired={false}/>
                    <MyTextInput formik={props} readonly={true} name="arzyabSarparastName"/>
                    <MyErrorForm formik={props} errorFor="arzyabSarparastGuid"/>
                </div>
            )
         }
     }
    }
   return(
       <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
               onSubmit={save}>
           {
               (props) => {
                   const {handleSubmit} = props;
                   return(
                       <div className="form-wrapper border-dash-primary">
                               <div className="row px-3 py-1">
                                       {showSearchUser(props)}
                                   <div className="col-12 col-md-4">
                                       <MyLabel htmlFor="fromDate" label={Str.assessmentStartDate}
                                                isRequired={true}/>
                                       <MyDatePicker formik={props} name="fromDate"/>
                                       <MyErrorForm errorFor="fromDate" formik={props}/>
                                   </div>
                                   <div className="col-12 col-md-4">
                                       <MyLabel htmlFor="toDate" label={Str.assessmentEndDate} isRequired={true}/>
                                       <MyDatePicker formik={props} name="toDate"/>
                                       <MyErrorForm errorFor="toDate" formik={props}/>
                                   </div>
                               </div>
                               <div className="row mb-1 px-3 py-1">
                                   <div className="col-12 col-md-4 d-flex flex-column">
                                       <div>
                                           <MyLabel label={Str.baseAssessment} htmlFor="accreditationInstanceGuid" isRequired={false}/>
                                           <span className="px-2 text-success font-tiny">{props.values.arzyabiPayehName !== "" ? props.values.arzyabiPayehName : Str.baseAssessmentNotExist}</span>
                                       </div>
                                   </div>
                               </div>
                               <div className="row p-3">
                                   <div className="col-12">
                                       <button className="btn btn-save"
                                               onClick={() => handleSubmit()}>{Str.save}
                                       </button>
                                   </div>
                               </div>
                       </div>
                   )
               }
           }
       </Formik>
   )
}
export default EditAssessment