import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import React, {useEffect, useState} from "react";
import * as Yup from "yup";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyRadioButton} from "../../../components/form/MyRadioButton";
import {MyAlert} from "../../../components/ui/MyAlert";
import Grid from "../../../components/grid/Grid";
import SelectOrgType from "../../../components/feature/SelectOrgType";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";

const ManageRoleUser = ({selectedUser}) => {
    const [rows, setRows] = useState([]);
    const [roles, setRoles] = useState([]);
    const [init, setInit] = useState({universityID: "", rolesID: "", orgtypeGuid: ""})
    const [university, setUniversity] = useState([]);
    const [isSearchMode, setIsSearchMode] = useState(true);

    const columns = [
        {label: Str.orgType, value: row => row.orgTypeTitle, display: "orgTypeTitle"},
        {label: Str.role, value: row => row.description, display: "description"},
        {label: Str.university, value: row => row.universityTitle, display: "universityTitle"},
        {label: Str.status, value: row => (<div className={`toggle-container ${row.isActive ? 'active' : ''}`}>
                <button className={`toggle-button ${row.isActive ? 'active' : ''}`} onClick={() => handleToggle(row.roleUserId)}>
                    <div className="slider" />
                </button>
            </div>), display: ""},
    ]
    const handleToggle = async (id) => {
        const result = await Api.patch(ApiUrls.toggleUserRole(id))
        if (result.success) {
            getRolesUser({
                ...(init.universityID && {UniversityId: init.universityID}),
                ...(init.rolesID && {RoleID: init.rolesID}),
                ...(init.orgtypeGuid && {OrgTypeGuid: init.orgtypeGuid})
            })
            MyAlert.success(Str.successOperation)
        }
    }
    useEffect(() => {
        getRolesUser({})
    }, [])
   const getRolesUser = async (filters = {}) => {
   const result = await Api.get(ApiUrls.getUsersRoles(ApiUrls.query({pageNumber: 1, pageSize: 1000, NationalCode: selectedUser.nationalCode, ...filters})))
       if (result.success) {
           setRows(result.data.items)
       }
   }

    useEffect(() => {
        getRoles()
    }, [])
    const getRoles = async () => {
     const result = await Api.get(ApiUrls.getRoles());
     if (result.success) {
         const roleList = result.data.map(item => {
             return {value: item.id, label: item.description}
         })
         setRoles(roleList)
     }
    }
    const getUniversity = async (roleId) => {
        const result = await Api.get(ApiUrls.getUniversitySelectList(ApiUrls.query({RoleId: roleId})))
        if (result.success) {
            const universityList = result.data.value.map(item => {
                return {value: item.id, label: item.title}
            })
            setUniversity(universityList)
        }
    }
    const handleSave = async (model, resetForm) => {
            const result = await Api.post(ApiUrls.addRoleToUser(), {
                rolesID: model.rolesID,
                userGuid: selectedUser.userGuid,
                universityID: model.universityID,
                orgtypeGuid: model.orgtypeGuid
            })
            if (result.success) {
                MyAlert.success(Str.successAddRoleUser)
                handleSearch(model)
            }
    }
    const handleSearch = async (model) => {
        setInit({universityID: model.universityID, rolesID: model.rolesID, orgtypeGuid: model.orgtypeGuid})
        getRolesUser({
            ...(model.universityID && {UniversityId: model.universityID}),
            ...(model.rolesID && {RoleID: model.rolesID}),
            ...(model.orgtypeGuid && {OrgTypeGuid: model.orgtypeGuid})
        })
    }
    const validateManually = (values) => {
        const newErrors = {};
        if (!values.rolesID) {
            newErrors.rolesID = Str.requiredField;
        }
        if (!values.universityID) {
            newErrors.universityID = Str.requiredField;
        }
        if (!values.orgtypeGuid) {
            newErrors.orgtypeGuid = Str.requiredField;
        }
        return newErrors;
    };
   return(
     <div className="row">
         <div className="col-12">
             <Formik initialValues={init} onSubmit={(values, { setSubmitting, resetForm }) => {
                 if (isSearchMode) {
                     handleSearch(values);
                 } else {
                     handleSave(values, resetForm);
                 }
                 setSubmitting(false);
             }}>
                 {(props) => {
                     const { handleSubmit, resetForm, setErrors, values, setFieldValue } = props;
                     return(<form onSubmit={(e) => {
                         e.preventDefault();
                         e.stopPropagation();
                     }} className="search-form-container">
                         <div className="row">
                             <div className="col-12 col-md-4">
                                 <MyLabel htmlFor="rolesID" label={Str.role} isRequired={true}/>
                                 <ReactSelect name="rolesID" changeItem={(state) => {
                                     setFieldValue("universityID", "")
                                     getUniversity(state)
                                 }} formik={props} options={roles}/>
                                 <MyErrorForm errorFor="rolesID" formik={props}/>
                             </div>
                             <div className="col-12 col-md-4">
                                 <MyLabel htmlFor="universityID" label={Str.university} isRequired={true}/>
                                 <ReactSelect name="universityID"  formik={props} options={university}/>
                                 <MyErrorForm errorFor="universityID" formik={props}/>
                             </div>
                             <div className="col-12 col-md-4">
                                <SelectOrgType formik={props} name="orgtypeGuid"/>
                             </div>
                         </div>
                         <div className="row">
                             <div className="col-12">
                                 <button onClick={() => {
                                     setIsSearchMode(false)
                                     const newErrors = validateManually(values);
                                     if (Object.keys(newErrors).length === 0) {
                                         handleSubmit();
                                     } else {
                                         setErrors(newErrors);
                                     }
                                 }} className="btn btn-save mx-1">{Str.save}</button>
                                 <button onClick={() => {
                                     setIsSearchMode(true)
                                     handleSubmit();
                                 }} className="btn btn-search mx-1">{Str.search}</button>
                                 <button onClick={() => {
                                     setInit({universityID: "", rolesID: "", orgtypeGuid: ""})
                                     resetForm()
                                     getRolesUser({})
                                 }} className="btn btn-cancel">{Str.allThing}</button>
                             </div>
                         </div>
                     </form>)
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
                 pageNumber={1}
                 sorted={(state) => setRows(state)}
                 sort={{key: "description", direction: "asc"}}
             />
         </div>
     </div>
   )
}
export default ManageRoleUser