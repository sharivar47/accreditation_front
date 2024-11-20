import {Formik} from "formik";
import * as Yup from "yup";
import Str from "../../../dev/localization";
import React, {useEffect, useState} from "react";
import ReactSelect from "../../../components/form/ReactSelect";
import MyLabel from "../../../components/form/MyLabel";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyTextArea from "../../../components/form/MyTextArea";
import {MyRadioButton} from "../../../components/form/MyRadioButton";
import MyFileInput from "../../../components/form/MyFileInput";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import MyNumberInput from "../../../components/form/MyNumberInput";
import {MyAlert} from "../../../components/ui/MyAlert";
import InLineLabel from "../../../components/form/InLineLabel";
import MyTextInput from "../../../components/form/MyTextInput";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import BaseHelper from "../../../dev/helpers/BaseHelper";
import useGetUserInfo from "../../../dev/hooks/useGetUserInfo";

const PersonalInfo = ({goToStep = () => {}, getCurrentPosition = () => {}}) => {
    const [birthStates, setBirthStates] = useState([])
    const [addressStates, setAddressStates] = useState([])
    const [birthCities, setBirthCities] = useState([])
    const [addressCities, setAddressCities] = useState([])
    const [selectedBirthState, setSelectedBirthState] = useState("")
    const [selectedAddressState, setSelectedAddressState] = useState("")
    const userInfo = useGetUserInfo()
    const [personalPic, setPersonalPic] = useState("")
    const [nationalCart, setNationalCart] = useState("")
    const [birthCertificate, setBirthCertificate] = useState("")
    const FILE_SIZE = 1024 * 1024;
    const SUPPORTED_FORMATS = ['image/jpg', 'image/jpeg', 'image/png'];
    const [init, setInit] = useState({
        address: "",
        maritalStatus: "false",
        birthOstandId: "",
        birthShahrId: "",
        addressOstanId: "",
        addressShahrId: "",
        childCount: 0,
        personalPicGUID: "",
        kartMeliGUID: "",
        shenasnamehGUID: "",
        nationalCode: "",
        name: "",
    })
    useEffect(() => {
        getAddressState()
        getBirthStates()
    }, [])

    useEffect(() => {
        if (selectedBirthState)
            getBirthCities()
    }, [selectedBirthState])

    useEffect(() => {
        if (selectedAddressState)
            getAddressCities()
    }, [selectedAddressState])

    const getBirthStates = async () => {
        const result = await Api.get(ApiUrls.getStates())
        if (result.success) {
            const list = result.data.value.map(item => {
                return {value: item.id, label: item.title}
            })
            setBirthStates(list)
        }
    }
    const getAddressState = async () => {
        const result = await Api.get(ApiUrls.getStates())
        if (result.success) {
            const list = result.data.value.map(item => {
                return {value: item.id, label: item.title}
            })
            setAddressStates(list)
        }
    }
    const getBirthCities = async () => {
        const result = await Api.get(ApiUrls.getCityByState(selectedBirthState))
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setBirthCities(list)
        }
    }
    const getAddressCities = async () => {
        const result = await Api.get(ApiUrls.getCityByState(selectedAddressState))
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setAddressCities(list)
        }
    }
    const save = async (model) => {
        const formData = new FormData()
        if (init.guid) {
            if (model.personalPicGUID) {
                formData.append("PersonalPicGUID", model.personalPicGUID)
            }
            if (model.kartMeliGUID) {
                formData.append("KartMeliGUID", model.kartMeliGUID)
            }
            if (model.shenasnamehGUID) {
                formData.append("shenasnamehGUID", model.shenasnamehGUID)
            }
            formData.append("address", model.address)
            formData.append("maritalStatus", JSON.parse(model.maritalStatus))
            formData.append("birthOstanId", Number(model.birthOstandId))
            formData.append("birthShahrId", Number(model.birthShahrId))
            formData.append("addressOstanId", Number(model.addressOstanId))
            formData.append("addressShahrId", Number(model.addressShahrId))
            formData.append("childCount", Number(model.childCount))
            const result1 = await Api.put(ApiUrls.editUserInfo(init.guid), formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })
            if (result1.success) {
                goToStep(2)
                MyAlert.success(Str.editSuccess)
            }
        } else {
            const newFormData = new FormData()
            if (model.personalPicGUID) {
                newFormData.append("PersonalPicGUID", model.personalPicGUID)
            }
            if (model.kartMeliGUID) {
                newFormData.append("KartMeliGUID", model.kartMeliGUID)
            }
            if (model.shenasnamehGUID) {
                newFormData.append("ShenasnamehGUID", model.shenasnamehGUID)
            }
            newFormData.append("address", model.address)
            newFormData.append("maritalStatus", JSON.parse(model.maritalStatus))
            newFormData.append("birthOstandId", Number(model.birthOstandId))
            newFormData.append("birthShahrId", Number(model.birthShahrId))
            newFormData.append("addressOstanId", Number(model.addressOstanId))
            newFormData.append("addressShahrId", Number(model.addressShahrId))
            newFormData.append("childCount", Number(model.childCount))
            const result = await Api.post(ApiUrls.saveUserInfo(), newFormData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })
            if (result.success) {
                goToStep(2)
                MyAlert.success(Str.successEditUserInfo)
            }
        }
    }

    useEffect(() => {
        getUserInfo()
    }, [userInfo])

    const getUserInfo = async() => {
        const result = await Api.get(ApiUrls.getUserInfo())
        if (result.success) {
            setInit({
                address: result.data.address,
                addressOstanId: result.data.addressOstanId,
                addressShahrId: result.data.addressShahrId,
                birthOstandId: result.data.birthOstandId,
                birthShahrId: result.data.birthShahrId,
                childCount: result.data.childCount ?? 0,
                maritalStatus: result.data.maritalStatus.toString(),
                guid: result.data.guid,
                nationalCode: result.data.nationalCode,
                name: result.data.firstName + ' ' + result.data.lastName
            })
            setPersonalPic(result.data.personalImageGUID)
            setBirthCertificate(result.data.shenasnamehImageGUID)
            setNationalCart(result.data.kartMeliImageGUID)
            setSelectedAddressState(result.data.addressOstanId)
            setSelectedBirthState(result.data.birthOstandId)
            getCurrentPosition(2)
        } else {
            getCurrentPosition(1)
        }
    }
    const validationObj = Yup.object().shape({
        address: Yup.string().matches( /^[\u0600-\u06FF0-9\s\/\-\_\*\&]*$/, Str.justFarsiPattern).required(Str.requiredField),
        birthOstandId: Yup.string().required(Str.requiredField),
        birthShahrId: Yup.string().required(Str.requiredField),
        addressOstanId: Yup.string().required(Str.requiredField),
        addressShahrId: Yup.string().required(Str.requiredField),
        childCount: Yup.number().required(Str.requiredField),
        maritalStatus: Yup.bool().required(Str.requiredField),
        personalPicGUID: Yup.mixed().nullable().test(
                'fileSize',
                Str.fileIsTooLarge,
                value => !value || (value && value.size <= FILE_SIZE)
            )
            .test(
                'fileFormat',
                Str.unSupportedFile,
                value => !value || (value && SUPPORTED_FORMATS.includes(value.type))
            ),
        kartMeliGUID: Yup.mixed().nullable().test(
            'fileSize',
            Str.fileIsTooLarge,
            value => !value || (value && value.size <= FILE_SIZE)

        )
            .test(
                'fileFormat',
                Str.unSupportedFile,
                value => !value || (value && SUPPORTED_FORMATS.includes(value.type))

            ),
        shenasnamehGUID: Yup.mixed().nullable().test(
            'fileSize',
            Str.fileIsTooLarge,
            value => !value || (value && value.size <= FILE_SIZE)

        )
            .test(
                'fileFormat',
                Str.unSupportedFile,
                value => !value || (value && SUPPORTED_FORMATS.includes(value.type))
            ),
    })

    return (
        <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
            {(props) => {
                const {handleSubmit, setFieldValue, values} = props;
                return (
                    <div className="user-form">
                        <div className="row mb-3">
                            <div className="col-12 col-md-6">
                                <MyLabel htmlFor="name" label={Str.name} isRequired={true}/>
                                <MyTextInput readonly={true} formik={props} name="name"/>
                            </div>
                            <div className="col-12 col-md-6">
                                <MyLabel htmlFor="nationalCode" label={Str.nationalCode} isRequired={true}/>
                                <MyTextInput readonly={true} formik={props} name="nationalCode"/>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-md-6">
                                <MyLabel htmlFor="birthOstandId" label={Str.birthState} isRequired={true}/>
                                <ReactSelect formik={props} name="birthOstandId" changeItem={(state) => {
                                    setSelectedBirthState(state)
                                    setFieldValue('birthShahrId', "")
                                }} options={birthStates} searchable={true}/>
                                <MyErrorForm errorFor="birthOstandId" formik={props}/>
                            </div>
                            <div className="col-12 col-md-6">
                                <MyLabel htmlFor="birthShahrId" label={Str.birthCity} isRequired={true}/>
                                <ReactSelect formik={props} name="birthShahrId" options={birthCities}
                                             searchable={true}/>
                                <MyErrorForm errorFor="birthShahrId" formik={props}/>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-md-6">
                                <MyLabel htmlFor="addressOstanId" label={Str.addressState} isRequired={true}/>
                                <ReactSelect formik={props} changeItem={(state) => {
                                    setSelectedAddressState(state)
                                    setFieldValue('addressSHahrId', "")
                                }} name="addressOstanId" options={addressStates} searchable={true}/>
                                <MyErrorForm errorFor="addressOstanId" formik={props}/>
                            </div>
                            <div className="col-12 col-md-6">
                                <MyLabel htmlFor="addressShahrId" label={Str.addressCity} isRequired={true}/>
                                <ReactSelect formik={props} name="addressShahrId" options={addressCities}
                                             searchable={true}/>
                                <MyErrorForm errorFor="addressShahrId" formik={props}/>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <MyLabel htmlFor="address" label={Str.addressWithPostal} isRequired={true}/>
                                <MyTextArea formik={props} name="address" placeholder={Str.addressPlaceholder}/>
                                <MyErrorForm errorFor="address" formik={props}/>
                            </div>
                        </div>
                        <div className="row mb-3">
                            <div className="col-12 col-md-6 d-flex align-items-center">
                                <MyLabel htmlFor="maritalStatus" label={Str.maritalStatus} isRequired={true}/>
                                <MyRadioButton formik={props} name="maritalStatus"
                                               options={[{label: Str.married, value: "true"}, {
                                                   label: Str.single,
                                                   value: "false"
                                               }]}/>
                                <MyErrorForm errorFor="maritalStatus" formik={props}/>
                            </div>
                            <div className="col-12 col-md-2">
                                <MyLabel htmlFor="childCount" label={Str.childCount} isRequired={false}/>
                                <MyNumberInput formik={props} name="childCount"/>
                                <MyErrorForm errorFor="childCount" formik={props}/>
                            </div>
                        </div>
                        <div className="row mb-4">
                            <div className="col-12 px-2 row h-fit">
                                <div className="col-12 mb-2">
                                    <span className="image-upload-tip text-success px-1">(فایل ها باید از نوع jpg,jpeg باشند و حجم فایل کمتر از 1 مگابایت باشد)</span>
                                </div>
                                <div className="col-12 col-md-4 mb-3 h-fit">
                                    <div className="mb-2">
                                        <InLineLabel htmlFor="kartMeliGUID" label={Str.nationalCartPic} isRequired={false}/>
                                    </div>
                                    <div className="form-wrapper border-dash-primary download-image-container">
                                        <MyFileInput formik={props} name="kartMeliGUID"/>
                                        <div className="image-info">
                                            {values.kartMeliGUID ? <span className="image-name">{values.kartMeliGUID?.name}</span> : ""}
                                            {nationalCart ? <span className="download-image" onClick={() => BaseHelper.downloadFile(nationalCart)}>{Str.show}</span> :  ""}
                                        </div>
                                    </div>
                                    <MyErrorForm errorFor="kartMeliGUID" formik={props}/>
                                </div>
                                <div className="col-12 col-md-4 mb-3 h-fit">
                                    <div className="mb-2">
                                        <InLineLabel htmlFor="personalPicGUID" label={Str.personalPic} isRequired={false}/>
                                    </div>
                                    <div className="form-wrapper border-dash-primary download-image-container">
                                        <MyFileInput formik={props} name="personalPicGUID"/>
                                        <div className="image-info">
                                            {values.personalPicGUID ? <span className="image-name">{values.personalPicGUID?.name}</span> : ""}
                                            {personalPic ? <span className="download-image" onClick={() => BaseHelper.downloadFile(personalPic)}>{Str.show}</span> : ""}
                                        </div>
                                    </div>
                                    <MyErrorForm errorFor="personalPicGUID" formik={props}/>
                                </div>
                                <div className="col-12 col-md-4 mb-3 h-fit">
                                    <div className="mb-2">
                                        <InLineLabel htmlFor="shenasnamehGUID" label={Str.birthCertificatePic} isRequired={false}/>
                                    </div>
                                    <div className="form-wrapper border-dash-primary download-image-container">
                                        <MyFileInput formik={props} name="shenasnamehGUID"/>
                                        <div className="image-info">
                                            {values.shenasnamehGUID ? <span className="image-name">{values.shenasnamehGUID?.name}</span> : ""}
                                            {birthCertificate ? <span className="download-image" onClick={() => BaseHelper.downloadFile(birthCertificate)}>{Str.show}</span> : ""}
                                        </div>
                                    </div>
                                    <MyErrorForm errorFor="shenasnamehGUID" formik={props}/>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <button onClick={() => handleSubmit()}
                                        className="btn btn-save mx-1">{Str.save}</button>
                            </div>
                        </div>
                    </div>
                )
            }}
        </Formik>
    )
}
export default PersonalInfo