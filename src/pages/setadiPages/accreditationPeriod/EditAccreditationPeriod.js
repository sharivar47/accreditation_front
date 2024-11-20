import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../dev/localization";
import {Link, useParams} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextInput from "../../../components/form/MyTextInput";
import MyDatePicker from "../../../components/form/MyDatePicker";
import MyCheckBox from "../../../components/form/MyCheckBox";
import {useEffect, useState} from "react";
import * as Yup from "yup";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_en from "react-date-object/locales/persian_en";
import persian_fa from "react-date-object/locales/persian_fa";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import DateHelper from "../../../dev/helpers/DateHelper";
import {MyAlert} from "../../../components/ui/MyAlert";
import SelectOrgType from "../../../components/feature/SelectOrgType";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";

const EditAccreditationPeriod = ({selectAccreditation, afterEdit = () => {}}) => {
    const tokenInfo = useGetTokenInfo()
    const [init, setInit] = useState({orgTypeGUID: tokenInfo.OrgTypeGUID, title: "", startDate: "", endDate: "", isCurrent: false, sortOrder: ""});
    useEffect(() => {
        getAccreditation()
    }, [selectAccreditation.guid])
    const getAccreditation = async () => {
        const result = await Api.get(ApiUrls.getAccreditation(selectAccreditation.guid))
        if (result.success) {
            let startDate = null
            if (result.data.value.startDate) {
                startDate = DateHelper.toJalali(result.data.value.startDate, DateHelper.slashFormat);
            }
            let endDate = null
            if (result.data.value.endDate) {
                endDate = DateHelper.toJalali(result.data.value.endDate, DateHelper.slashFormat);
            }
           setInit({...result.data.value, startDate: startDate, endDate: endDate})
        }
    }
    const validationObj = Yup.object().shape({
        title: Yup.string().required(Str.requiredField),
        startDate: Yup.string().required(Str.requiredField),
        isCurrent: Yup.boolean(),
        endDate: Yup.string().nullable().when('startDate', (start, schema) => {
            return start && schema.test({
                message: Str.thisTimeMustBeAfterStart,
                test: value => {
                    const startDate = new DateObject({
                        date: start[0] ?? new DateObject({calendar: persian, locale: persian_en}),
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
        sortOrder: Yup.number().typeError(Str.mustNumber).positive(Str.positiveNumber),
        orgTypeGUID: Yup.string()
    })

    const save = async (model) => {
        const startDate = DateHelper.toGregorianFormat(model.startDate, DateHelper.dashFormat);
        let endDate = null;
        if (model.endDate) {
            endDate = DateHelper.toGregorianFormat(model.endDate, DateHelper.dashFormat);
        }
        const result = await Api.put(ApiUrls.editAccreditation(selectAccreditation.guid), {
            startDate: startDate,
            endDate: endDate,
            sortOrder: model.sortOrder,
            isCurrent: model.isCurrent,
            title: model.title,
            orgTypeGUID: model.orgTypeGUID
        })
        if (result.success) {
            MyAlert.success(Str.accreditationEdit)
            afterEdit()
        }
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
                         <div className="row mb-2">
                             <div className="col-12 col-md-4">
                                 <SelectOrgType formik={props} name="orgTypeGUID"/>
                             </div>
                             <div className="col-12 col-md-4">
                                 <MyLabel htmlFor="title" label={Str.accreditationListTitle} isRequired={true}/>
                                 <MyTextInput name="title" formik={props}/>
                                 <MyErrorForm errorFor="title" formik={props}/>
                             </div>
                             <div className="col-12 col-md-4">
                                 <MyLabel htmlFor="sortOrder" label={Str.sort} isRequired={true}/>
                                 <MyTextInput name="sortOrder" formik={props}/>
                                 <MyErrorForm errorFor="sortOrder" formik={props}/>
                             </div>
                         </div>
                         <div className="row">
                             <div className="col-12 col-md-4">
                                 <MyLabel htmlFor="startDate" label={Str.fromDate} isRequired={true}/>
                                 <MyDatePicker formik={props} name="startDate"/>
                                 <MyErrorForm errorFor="startDate" formik={props}/>
                             </div>
                             <div className="col-12 col-md-4">
                                 <MyLabel htmlFor="endDate" label={Str.toDate} isRequired={false}/>
                                 <MyDatePicker formik={props} name="endDate"/>
                                 <MyErrorForm errorFor="endDate" formik={props}/>
                             </div>
                         </div>
                         <div className="row my-2">
                             <div className="col-12 col-md-4">
                                 <MyLabel htmlFor="isCurrent" label={Str.currentPeriod} isRequired={true}/>
                                 <MyCheckBox name="isCurrent" formik={props}/>
                                 <MyErrorForm errorFor="isCurrent" formik={props}/>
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
export default EditAccreditationPeriod