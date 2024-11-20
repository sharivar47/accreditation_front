import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextInput from "../../../components/form/MyTextInput";
import Grid from "../../../components/grid/Grid";
import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import MyDatePicker from "../../../components/form/MyDatePicker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_en from "react-date-object/locales/persian_en";
import persian_fa from "react-date-object/locales/persian_fa";
import DateHelper from "../../../dev/helpers/DateHelper";

const JobInfo = () => {
    const [organizations, setOrganizations] = useState([])
    const [cooperationModel, setCooperationModel] = useState([])
    const [positions, setPositions] = useState([])
    const [organizationType, setOrganizationType] = useState([])
    const [ostans, setOstans] = useState([])
    const [cities, setCities] = useState([])
    const [selectedOstan, setSelectedOstan] = useState("")
    const [init, setInit] = useState({
        title: "",
        sazmanId: "",
        hamkariModelId: "",
        sematId: "",
        noeKhedmatId: "",
        startDate: "",
        endDate: "",
        ostandId: "",
        shahrId: ""
    })
    const [rows, setRows] = useState([]);
    const columns = [
        {label: Str.title, value: row => row.title, display: "title"},
        {label: Str.organization, value: row => row.sazmanTitle, display: "sazmanTitle"},
        {label: Str.cooperationModel, value: row => row.hamkariModelTitle , display: "hamkariModelTitle"},
        {label: Str.position, value: row => row.sematTitle, display: "sematTitle"},
        {label: Str.organizationType, value: row => row.noeKhedmatTitle, display: "noeKhedmatTitle"},
        {label: Str.from, value: row => DateHelper.toJalali(row.startDate), display: "startDate"},
        {label: Str.to, value: row => row.endDate ? DateHelper.toJalali(row.endDate) : "--", display: "endDate"},
        {label: Str.state, value: row => row.ostanTitle, display: "ostanTitle"},
        {label: Str.city, value: row => row.shahrTitle, display: "shahrTitle"},
        {label: Str.edit, value: row => <i className="fa fa-edit text-primary font-icon" onClick={() => {
                setInit({
                    title: row.title,
                    sazmanId: row.sazmanId,
                    hamkariModelId: row.hamkariModelId,
                    sematId: row.sematId,
                    noeKhedmatId: row.noeKhedmatId,
                    startDate: DateHelper.toJalali(row.startDate, DateHelper.slashFormat),
                    endDate: DateHelper.toJalali(row.endDate, DateHelper.slashFormat),
                    ostandId:row.ostanId,
                    shahrId: row.shahrId,
                    guid: row.sabegheGuid
                })
                setSelectedOstan(row.ostanId)
            }}/>, display: "edit"},
    ]
    const validationObj = Yup.object().shape({
        title: Yup.string().required(Str.requiredField),
        sazmanId: Yup.string().required(Str.requiredField),
        hamkariModelId: Yup.string().required(Str.requiredField),
        sematId: Yup.string().required(Str.requiredField),
        noeKhedmatId: Yup.string().required(Str.requiredField),
        ostandId: Yup.string().required(Str.requiredField),
        shahrId: Yup.string().required(Str.requiredField),
        startDate: Yup.string().required(Str.requiredField),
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
    })

    useEffect(() => {
        getOrganization()
        getCooperation()
        getPositions()
        getOrganizationType()
        getState()
        getCareerRecord()
    }, [])
    useEffect(() => {
        if (selectedOstan) {
            getCities(selectedOstan)
        }
    }, [selectedOstan])
    const getCareerRecord = async () => {
        const result = await Api.get(ApiUrls.getCareerRecords())
        if (result.success) {
            setRows(result.data)
        }
    }
    const getOrganization = async () => {
        const result = await Api.get(ApiUrls.getOrganizations())
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setOrganizations(list)
        }
    }
    const getCooperation = async () => {
        const result = await Api.get(ApiUrls.cooperationModel())
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setCooperationModel(list)
        }
    }
    const getPositions = async() => {
        const result = await Api.get(ApiUrls.getPosition())
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setPositions(list)
        }
    }
    const getOrganizationType = async () => {
        const result = await Api.get(ApiUrls.organizationType())
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setOrganizationType(list)
        }
    }
    const getState = async () => {
        const result = await Api.get(ApiUrls.getStates())
        if (result.success) {
            const list = result.data.value.map(item => {
                return {value: item.id, label: item.title}
            })
            setOstans(list)
        }
    }
    const getCities = async (selectedBState) => {
        const result = await Api.get(ApiUrls.getCityByState(selectedBState))
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setCities(list)
        }
    }
    const save = async(model, {resetForm})=> {
        const startDate = DateHelper.toGregorianFormat(model.startDate, DateHelper.dashFormat);
        let endDate = null;
        if (model.endDate) {
            endDate = DateHelper.toGregorianFormat(model.endDate, DateHelper.dashFormat);
        }
        if (init.guid) {
          const res1 = await Api.put(ApiUrls.editCareerRecord(init.guid), {
              title: model.title,
              sazmanId: model.sazmanId,
              hamkariModelId: model.hamkariModelId,
              sematId: model.sematId,
              noeKhedmatId: model.noeKhedmatId,
              startDate: DateHelper.toGregorianFormat(model.startDate, DateHelper.dashFormat),
              endDate: DateHelper.toGregorianFormat(model.endDate, DateHelper.dashFormat),
              ostandId: model.ostandId,
              shahrId: model.shahrId
          })
            if (res1.success) {
                MyAlert.success(Str.addSuccessCareerRecord)
                getCareerRecord()
                setInit({
                    title: "",
                    sazmanId: "",
                    hamkariModelId: "",
                    sematId: "",
                    noeKhedmatId: "",
                    startDate: "",
                    endDate: "",
                    ostandId:"",
                    shahrId: "",
                })
            }
        } else {
            const result = await Api.post(ApiUrls.addCareerRecord(), {
                title: model.title,
                sazmanId: model.sazmanId,
                hamkariModelId: model.hamkariModelId,
                sematId: model.sematId,
                noeKhedmatId: model.noeKhedmatId,
                startDate: startDate,
                endDate: endDate,
                ostandId: model.ostandId,
                shahrId: model.shahrId
            })
            if (result.success) {
                MyAlert.success(Str.addSuccessCareerRecord)
                getCareerRecord()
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
                                        <MyLabel htmlFor="title" label={Str.placeService} isRequired={true}/>
                                        <MyTextInput formik={props} name="title"/>
                                        <MyErrorForm errorFor="title" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="sazmanId" label={Str.organizationService} isRequired={true}/>
                                        <ReactSelect formik={props} name="sazmanId" options={organizations} searchable={true}/>
                                        <MyErrorForm errorFor="sazmanId" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="hamkariModelId" label={Str.cooperationModel} isRequired={true}/>
                                        <ReactSelect formik={props} name="hamkariModelId" options={cooperationModel} searchable={true}/>
                                        <MyErrorForm errorFor="hamkariModelId" formik={props}/>
                                    </div>
                                </div>
                                <div className="row ">
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="sematId" label={Str.lastPosition} isRequired={true}/>
                                        <ReactSelect formik={props} name="sematId" options={positions} searchable={true}/>
                                        <MyErrorForm errorFor="sematId" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="noeKhedmatId" label={Str.organizationType} isRequired={true}/>
                                        <ReactSelect formik={props} name="noeKhedmatId" options={organizationType} searchable={true}/>
                                        <MyErrorForm errorFor="noeKhedmatId" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="startDate" label={Str.startDate} isRequired={true}/>
                                        <MyDatePicker formik={props} name="startDate"/>
                                        <MyErrorForm errorFor="startDate" formik={props}/>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="endDate" label={Str.endDate} isRequired={false}/>
                                        <MyDatePicker formik={props} name="endDate"/>
                                        <MyErrorForm errorFor="endDate" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="ostandId" label={Str.state} isRequired={true}/>
                                        <ReactSelect formik={props} name="ostandId" changeItem={(state) => setSelectedOstan(state)} options={ostans} searchable={true}/>
                                        <MyErrorForm errorFor="ostandId" formik={props}/>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <MyLabel htmlFor="shahrId" label={Str.city} isRequired={true}/>
                                        <ReactSelect formik={props} name="shahrId" options={cities} searchable={true}/>
                                        <MyErrorForm errorFor="shahrId" formik={props}/>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12">
                                        <button onClick={() => handleSubmit()}
                                                className="btn btn-save mx-1">{Str.save}</button>
                                        <button className="btn btn-cancel mx-1" onClick={() => {
                                            resetForm()
                                            setInit({
                                                title: "",
                                                sazmanId: "",
                                                hamkariModelId: "",
                                                sematId: "",
                                                noeKhedmatId: "",
                                                startDate: "",
                                                endDate: "",
                                                ostandId:"",
                                                shahrId: "",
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
export default JobInfo