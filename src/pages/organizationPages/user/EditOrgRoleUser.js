import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import {MyRadioButton} from "../../../components/form/MyRadioButton";
import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";

const EditOrgRoleUser = ({selectedUser, afterEdit}) => {
    const [roles, setRoles] = useState([]);
    const [organizations, setOrganizations] = useState([]);
    const [init, setInit] = useState({isActive: "", rolesID: "", organizationID: ""})
    const validationObj = Yup.object().shape({
        rolesID: Yup.string().required(Str.requiredField),
        organizationID: Yup.string().required(Str.requiredField),
        isActive: Yup.bool()
    })

    useEffect(() => {
        getRoles()
        getOrganization()
    }, [])
    console.log(selectedUser)
    const getRoles = async () => {
        const result = await Api.get(ApiUrls.getOrganizationUserRoles());
        if (result.success) {
            setRoles([{value: result.data.roleId, label: result.data.roleDescription}])
        }
    }
    useEffect(() => {
        setInit({isActive: selectedUser.isActive + "", rolesID: selectedUser.roleId, organizationID: selectedUser.organizationGuid})
    }, [selectedUser])
    const getOrganization = async () => {
        const result = await Api.get(ApiUrls.getAllInstitute())
        if (result.success) {
            const instituteList = result.data.items.map(item => {
                return {value: item.guid, label: item.orgTypeName + " " + item.name}
            })
            setOrganizations(instituteList)
        }
    }
    const save = async (model) => {
        const result = await Api.put(ApiUrls.editOrgRoleUser(), {
            roleUserId: selectedUser.roleUserId,
            rolesID: model.rolesID,
            userGuid: selectedUser.userId,
            isActive: JSON.parse(model.isActive),
            organizationID: model.organizationID
        })
        if (result.success) {
            MyAlert.success(Str.successEditRoleUser)
            afterEdit()
        }
    }
 return(
     <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init} onSubmit={save}>
         {(props) => {
             const { handleSubmit, resetForm} = props;
             return(<form onSubmit={(e) => {
                 e.preventDefault();
                 e.stopPropagation();
             }} className="search-form-container">
                 <div className="row mb-2">
                     <div className="col-12 col-md-6">
                         <MyLabel htmlFor="rolesID" label={Str.role} isRequired={false}/>
                         <ReactSelect name="rolesID" formik={props} options={roles}/>
                         <MyErrorForm errorFor="rolesID" formik={props}/>
                     </div>
                     <div className="col-12 col-md-6">
                         <MyLabel htmlFor="organizationID" label={Str.institute} isRequired={true}/>
                         <ReactSelect name="organizationID" formik={props} options={organizations}/>
                         <MyErrorForm errorFor="organizationID" formik={props}/>
                     </div>
                 </div>
                 <div className="row mb-4">
                     <div className="col-12 col-md-3">
                         <div className="w-fit">
                             <MyLabel htmlFor="isActive" label={Str.status} isRequired={false}/>
                             <MyRadioButton name="isActive" formik={props} options={[{label: Str.active, value: "true"}, {label: Str.deActive, value: "false"}]}/>
                         </div>
                         <MyErrorForm errorFor="isActive" formik={props}/>
                     </div>
                 </div>
                 <div className="row">
                     <div className="col-12">
                         <button onClick={() => handleSubmit()} className="btn btn-save mx-1">{Str.save}</button>
                     </div>
                 </div>
             </form>)
         }}
     </Formik>
 )
}
export default EditOrgRoleUser