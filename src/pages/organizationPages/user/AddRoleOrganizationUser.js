import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import Str from "../../../dev/localization";
import BaseHelper from "../../../dev/helpers/BaseHelper";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import {Card, CardBody, CardHeader} from "reactstrap";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import MyTextInput from "../../../components/form/MyTextInput";
import MyErrorForm from "../../../components/form/MyErrorForm";
import ReactSelect from "../../../components/form/ReactSelect";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";

const AddRoleOrganizationUser = () => {
    const [roles, setRoles] = useState([]);
    const [user, setUser] = useState({})
    const [nationalCode, setNationalCode] = useState('');
    const [nameError, setNameError] = useState("");
    const [organizations, setOrganizations] = useState([]);
    useEffect(() => {
        getUserName()
    }, [nationalCode])

    const validationObj = Yup.object().shape({
        nationalCode: Yup.string().required(Str.requiredField).test('is-valid-national-code', 'الگوی کد ملی نادرست است', value => BaseHelper.isValidIranianNationalCode(value)),
        rolesID: Yup.string().required(Str.requiredField),
        organizationID: Yup.string().required(Str.requiredField),
    })
    useEffect(() => {
        getRoles()
        getOrganization()
    }, [])
    const getRoles = async () => {
        const result = await Api.get(ApiUrls.getOrganizationUserRoles());
        if (result.success) {
            setRoles([{value: result.data.roleId, label: result.data.roleDescription}])
        }
    }
    const getOrganization = async () => {
        const result = await Api.get(ApiUrls.getAllInstitute())
        if (result.success) {
            const instituteList = result.data.items.map(item => {
                return {value: item.guid, label: item.orgTypeName + " " + item.name}
            })
            setOrganizations(instituteList)
        }
    }
    const save = async (model, {resetForm}) => {
        const result = await Api.post(ApiUrls.addRoleToUser(), {rolesID: model.rolesID,userGuid: user.guid, organizationID: model.organizationID})
        if (result.success) {
            MyAlert.success(Str.successAddRoleUser)
            setUser({})
            resetForm()
        }
    }
    const getUserName = async () => {
        if (nationalCode.length === 10 && BaseHelper.isValidIranianNationalCode(nationalCode)) {
            const result = await Api.get(ApiUrls.getUserByNationalCode(nationalCode))
            if (result.success) {
                setUser(result.data)
                setNameError("")
            } else {
                setNameError(result?.data?.description)
                setUser({})
            }
        } else {
            setUser({})
        }
    }
    return(
        <Card>
            <CardHeader>
                <div className="d-flex justify-content-between card-header-custom bg-primary text-white"><span
                    className="text-header">{Str.addRoleUser}</span>
                    <Link to={Address.getOrganizationUser()} className="d-inline-flex back-text text-decoration-none"><i
                        className="fa fa-arrow-left back-icon"/></Link>
                </div>
            </CardHeader>
            <CardBody>
                <Formik validationSchema={validationObj} initialValues={{nationalCode: "", rolesID: "", organizationID: ""}} onSubmit={save}>
                    {(props) => {
                        const { handleSubmit, resetForm} = props;
                        return(<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row mb-2">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="nationalCode" label={Str.nationalCode} isRequired={true}/>
                                    <MyTextInput name="nationalCode" changeValue={(value) => setNationalCode(value)} formik={props}/>
                                    <MyErrorForm errorFor="nationalCode" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3 d-flex flex-column justify-content-start pr-0">
                                    <MyLabel htmlFor="nationalCode" label={Str.name} isRequired={false}/>
                                    <span className="userName-wrapper">{Object.keys(user).length > 0 ? user.firstName + ' ' + user.lastName : ""}</span>
                                    <span className="form-error__message">{nameError}</span>
                                </div>
                                <div className="col-12 col-md-6">
                                    <MyLabel htmlFor="rolesID" label={Str.role} isRequired={true}/>
                                    <ReactSelect name="rolesID" formik={props} options={roles}/>
                                    <MyErrorForm errorFor="rolesID" formik={props}/>
                                </div>
                            </div>
                            <div className="row mb-3">
                                <div className="col-12 col-md-4">
                                    <MyLabel htmlFor="organizationID" label={Str.institute} isRequired={true}/>
                                    <ReactSelect name="organizationID" formik={props} options={organizations}/>
                                    <MyErrorForm errorFor="organizationID" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <button onClick={() => handleSubmit()} className="btn btn-save mx-1">{Str.save}</button>
                                    <button onClick={() => {
                                        setUser({})
                                        resetForm()
                                    }} className="btn btn-cancel">{Str.newCase}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Card>
    )
}
export default AddRoleOrganizationUser