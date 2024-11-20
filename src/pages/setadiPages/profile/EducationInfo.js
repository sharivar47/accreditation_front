import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import InLineLabel from "../../../components/form/InLineLabel";
import MyFileInput from "../../../components/form/MyFileInput";
import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import MyTextInput from "../../../components/form/MyTextInput";
import MyDatePicker from "../../../components/form/MyDatePicker";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import BaseHelper from "../../../dev/helpers/BaseHelper";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import persian_en from "react-date-object/locales/persian_en";
import useGetUserInfo from "../../../dev/hooks/useGetUserInfo";
import Grid from "../../../components/grid/Grid";
import DateHelper from "../../../dev/helpers/DateHelper";

const EducationInfo = ({goToStep = () => {}, getCurrentPosition = () => {}}) => {
    const [degrees, setDegrees] = useState([]);
    const [fields, setFields] = useState([])
    const [selectedDegree, setSelectedDegree] = useState('')
    const [certificatePic, setCertificatePic] = useState("")
    const [rows, setRows] = useState([]);
    const columns = [
        {label: Str.educationField, value: row => row.reshtehTahsiliTitle, display: "reshtehTahsiliTitle"},
        {label: Str.educationLevel, value: row => row.maghtaTahsiliTitle, display: "maghtaTahsiliTitle"},
        {label: Str.educationLocation, value: row => row.universityName, display: "universityName"},
        {label: Str.graduationDate, value: row => row.graduationDate, display: "graduationDate"},
        {label: Str.educationCertificatePic, value: row => <i className="fa fa-download text-primary font-icon"/>, display: "dorehHours"},
        {label: Str.edit, value: row => <i className="fa fa-edit text-success font-icon cursor-pointer" onClick={() => {
                setInit({
                    reshtehTahsiliGuid: row.reshtehTahsili,
                    maghtaTahsiliGuid: row.maghtaTahsili,
                    universityName: row.universityName,
                    graduationDate: row.graduationDate,
                    guid: row.guid
                })
                setSelectedDegree(row.maghtaTahsili)
            }}/>, display: "edit"},
    ]
    const [init, setInit] = useState({
        reshtehTahsiliGuid: "",
        maghtaTahsiliGuid: "",
        madrakGuid: "",
        universityName: "",
        graduationDate: "",
    })
    useEffect(() => {
        getEducationLevels()
    }, [])
    useEffect(() => {
        if (selectedDegree) {
            getEducationFields()
        }
    }, [selectedDegree])
    const getEducationLevels = async() => {
       const result = await Api.get(ApiUrls.getEducationLevel())
        if (result.success) {
            const list = result.data.map(item => {
                return{label: item.title, value: item.guid}
            })
            setDegrees(list)
        }
    }
    useEffect(() => {
        getEducationList()
    }, [])
    const getEducationList = async () => {
        const result = await Api.get(ApiUrls.getEducationInfo())
        if (result.success) {
            setRows(result.data)
            getCurrentPosition(3)
        } else {
            getCurrentPosition(2)
        }
    }
    const getEducationFields = async() => {
        const result = await Api.get(ApiUrls.getEducationFields(selectedDegree))
        if (result.success) {
            const list = result.data.map(item => {
                return{label: item.title, value: item.guid}
            })
            setFields(list)
        }
    }
    const FILE_SIZE = 1024 * 1024;
    const SUPPORTED_FORMATS = ['image/jpg', 'image/jpeg', 'image/png'];
    const validationObj = Yup.object().shape({
        reshtehTahsiliGuid: Yup.string().required(Str.requiredField),
        maghtaTahsiliGuid: Yup.string().required(Str.requiredField),
        madrakGuid: Yup.mixed().nullable().test(
            'fileSize',
            Str.fileIsTooLarge,
            value => !value || (value && value.size <= FILE_SIZE)
        )
            .test(
                'fileFormat',
                Str.unSupportedFile,
                value => !value || (value && SUPPORTED_FORMATS.includes(value.type))
            ),
        universityName: Yup.string().required(Str.requiredField),
        graduationDate: Yup.mixed()
            .required(Str.requiredField)
            .test('is-past-date',Str.selectedDateNotValid, function (value) {
                if (!value) return false;
                const selectedDate = new DateObject({
                    date: value ?? new DateObject({calendar: persian, locale: persian_en}),
                    calendar: persian,
                    locale: persian_fa});
                const currentDate = new DateObject();
                return selectedDate.toDate().getTime() < currentDate.toDate().getTime();
            }),
    })
    const save = async(model, {resetForm}) => {
        if (model.guid) {
            const editForm = new FormData();
            editForm.append("MadrakTahsiliGuid", model.madrakGuid)
            editForm.append("ReshtehTahsiliGuid", model.reshtehTahsiliGuid)
            editForm.append("MaghtaTahsiliGuid", model.maghtaTahsiliGuid)
            editForm.append("UniversityName", model.universityName)
            editForm.append("GraduationDate", BaseHelper.convertPersianToEnglish(model.graduationDate))
            const res = await Api.put(ApiUrls.editEducationInfo(model.guid), editForm, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })
            if (res.success) {
                resetForm()
                setInit({
                    reshtehTahsiliGuid: "",
                    maghtaTahsiliGuid: "",
                    madrakGuid: "",
                    universityName: "",
                    graduationDate: "",
                    guid: ""
                })
                goToStep(3)
              MyAlert.success(Str.editSuccessEducation)
            }
        } else {
            const addForm = new FormData();
            addForm.append("MadrakTahsiliGuid", model.madrakGuid)
            addForm.append("ReshtehTahsiliGuid", model.reshtehTahsiliGuid)
            addForm.append("MaghtaTahsiliGuid", model.maghtaTahsiliGuid)
            addForm.append("UniversityName", model.universityName)
            addForm.append("GraduationDate", BaseHelper.convertPersianToEnglish(model.graduationDate))
            const result = await Api.post(ApiUrls.addEducationInfo(), addForm, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })
            if (result.success) {
                resetForm()
                goToStep(3)
                MyAlert.success(Str.addSuccessEducationInfo)
            }
        }
    }
    return (
        <div className="row course-form">
            <div className="col-12 mb-2">
                <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, setFieldValue, values, resetForm} = props;
                        return (
                            <div className="form-wrapper">
                                <div className="row">
                                    <div className="col-12 col-md-6">
                                        <MyLabel htmlFor="maghtaTahsiliGuid" label={Str.educationLevel} isRequired={true}/>
                                        <ReactSelect withAll={false} formik={props} name="maghtaTahsiliGuid" options={degrees} changeItem={(state) => {
                                            setSelectedDegree(state)
                                            setFieldValue('reshtehTahsiliGuid', "")
                                        }} searchable={true}/>
                                        <MyErrorForm errorFor="maghtaTahsiliGuid" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <MyLabel htmlFor="reshtehTahsiliGuid" label={Str.educationField} isRequired={true}/>
                                        <ReactSelect withAll={false} formik={props} name="reshtehTahsiliGuid" options={fields} searchable={true}/>
                                        <MyErrorForm errorFor="reshtehTahsiliGuid" formik={props}/>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12 col-md-6">
                                        <MyLabel htmlFor="universityName" label={Str.educationLocation} isRequired={true}/>
                                        <MyTextInput formik={props} name="universityName" />
                                        <MyErrorForm errorFor="universityName" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <MyLabel htmlFor="graduationDate" label={Str.graduationDate} isRequired={true}/>
                                        <MyDatePicker formik={props} name="graduationDate"/>
                                        <MyErrorForm errorFor="graduationDate" formik={props}/>
                                    </div>
                                </div>
                                <div className="row mb-2">
                                    <div className="col-12 px-2 row h-fit">
                                        <div className="col-12 mb-2">
                                            <span className="image-upload-tip text-success px-1">(فایل ها باید از نوع jpg,jpeg باشند و حجم فایل کمتر از 1 مگابایت باشد)</span>
                                        </div>
                                        <div className="col-12 col-md-4 mb-3 h-fit">
                                            <div className="mb-2">
                                                <InLineLabel htmlFor="madrakGuid" label={Str.educationCertificatePic} isRequired={false}/>
                                            </div>
                                            <div className="form-wrapper border-dash-primary download-image-container">
                                                <MyFileInput formik={props} name="madrakGuid"/>
                                                <div className="image-info">
                                                    {values.madrakGuid ? <span className="image-name">{values.madrakGuid?.name}</span> : ""}
                                                    {certificatePic ? <span className="download-image" onClick={() => BaseHelper.downloadFile(certificatePic)}>{Str.show}</span> : ""}
                                                </div>
                                            </div>
                                            <MyErrorForm errorFor="madrakGuid" formik={props}/>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12">
                                        <button onClick={() => handleSubmit()}
                                                className="btn btn-save mx-1">{Str.save}</button>
                                        <button className="btn btn-cancel mx-1" onClick={() => {
                                            resetForm()
                                            setInit({
                                                maghtaTahsiliGuid: "",
                                                reshtehTahsiliGuid: "",
                                                universityName: "",
                                                graduationDate: "",
                                                madrakGuid: "",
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
export default EducationInfo