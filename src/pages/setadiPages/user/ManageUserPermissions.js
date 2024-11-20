import React, {useEffect, useState} from "react";
import Str from "../../../dev/localization";
import * as Yup from "yup";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";
import {MyRadioButton} from "../../../components/form/MyRadioButton";
import Grid from "../../../components/grid/Grid";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import Confirm from "../../../dev/helpers/Confirm";
import SelectOrgType from "../../../components/feature/SelectOrgType";

const ManageUserPermissions = ({selectedUser}) => {
    const [rows, setRows] = useState([]);
    const [init, setInit] = useState({categoryId: "", permissionId: "", isAllowed: "", orgTypeGuid: ""});
    const [categoryPermissions, setCategoryPermissions] = useState([])
    const [permissions, setPermissions] = useState([]);
    const [isSearchMode, setIsSearchMode] = useState(true);

    const columns = [
        {label: Str.orgType, value: row => row.orgTypeTitle, display: "orgTypeTitle"},
        {label: Str.category, value: row => row.categoryTitle, display: "categoryTitle"},
        {label: Str.permission, value: row => row.permissionTitle, display: "permissionTitle"},
        {label: Str.createByUser, value: row => row.createUserFullName, display: "createUserFullName"},
        {label: Str.editedByUser, value: row => row.updateFullName !== "" ? row.updateFullName : '--', display: "updateFullName"},
        {label: 'deny/allow', value: row => (<div className={`toggle-container ${row.allow ? 'active' : ''}`}>
                <button className={`toggle-button ${row.allow ? 'active' : ''}`} onClick={() => handleToggle(row.userPermissionID)}>
                    <div className="slider" />
                </button>
            </div>), display: ""},
        {
            label: Str.delete,
            value: row => (<i className="fa fa-trash font-icon text-danger cursor-pointer" onClick={() => {
                deleteUserPermission(row.userPermissionID)
            }}/>),
            display: ""
        }
    ]
    const handleToggle = async (id) => {
        const result = await Api.patch(ApiUrls.toggleUserPermission(id))
        if (result.success) {
            getUserPermissions({
                ...(init.orgTypeGuid && {OrgTypeGuid: init.orgTypeGuid}),
                ...(init.permissionId && {PermissionId: init.permissionId}),
                ...(init.categoryId && {CategoryId: init.categoryId}),
                ...(init.isAllowed && {IsAllowed:JSON.parse(init.isAllowed)})
            })
            MyAlert.success(Str.successOperation)
        }
    }
    useEffect(() => {
        getCategoryPermission()
        getUserPermissions({})
    }, [])
    const getCategoryPermission = async () => {
        const result = await Api.get(ApiUrls.getCategoryPermissions())
        if (result.success) {
            const list = result.data.map(item => {
                return{label: item.title, value: item.id}
            })
            setCategoryPermissions(list)
        }
    }

    const getPermissionByCategory = async (categoryId) => {
      const result = await Api.get(ApiUrls.getPermissionByCategory(ApiUrls.query({CategoryId: categoryId})))
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.title, value: item.id}
            })
            setPermissions(list)
        }
    }
    const getUserPermissions = async (filters = {}) => {
        const result = await Api.get(ApiUrls.getUserPermissions(ApiUrls.query({UserID: selectedUser.userGuid, ...filters})))
        if (result.success) {
            setRows(result.data)
        }
    }
    const handleSave = async (model, resetForm) => {
        const result = await Api.post(ApiUrls.addPermissionToUser(), {
            userGUID: selectedUser.userGuid,
            permissionId: model.permissionId,
            orgTypeGuid: model.orgTypeGuid,
            isAllowed: JSON.parse(model.isAllowed)
        })
        if (result.success) {
            MyAlert.success(Str.successAddPermissionToUser)
            handleSearch(model)
        }
    }
    const handleSearch = async (model) => {
        setInit({categoryId: model.categoryId, permissionId: model.permissionId, isAllowed: model.isAllowed, orgTypeGuid: model.orgTypeGuid})
        getUserPermissions({
            ...(model.orgTypeGuid && {OrgTypeGuid: model.orgTypeGuid}),
            ...(model.permissionId && {PermissionId: model.permissionId}),
            ...(model.categoryId && {CategoryId: model.categoryId}),
            ...(model.isAllowed && {IsAllowed:JSON.parse(model.isAllowed)})
        })
    }
    const deleteUserPermission = (userPermissionId) => {
        Confirm.showConfirm(Str.deletePermission,Str.sureDeletePermission, async () => {
            const result = await Api.delete(ApiUrls.deleteUserPermission(userPermissionId))
            if (result.success) {
                MyAlert.success(Str.deleteSuccessPermission)
                getUserPermissions({
                    ...(init.orgTypeGuid && {OrgTypeGuid: init.orgTypeGuid}),
                    ...(init.permissionId && {PermissionId: init.permissionId}),
                    ...(init.categoryId && {CategoryId: init.categoryId}),
                    ...(init.isAllowed && {IsAllowed:JSON.parse(init.isAllowed)})
                })
            }
        })
    }
    const validateManually = (values) => {
        const newErrors = {};
        if (!values.isAllowed) {
            newErrors.isAllowed = Str.requiredField;
        }
        if (!values.categoryId) {
            newErrors.categoryId = Str.requiredField;
        }
        if (!values.permissionId) {
            newErrors.permissionId = Str.requiredField;
        }
        if (!values.orgTypeGuid) {
            newErrors.orgTypeGuid = Str.requiredField;
        }
        return newErrors;
    };
    return(
        <div className="row">
            <div className="col-12">
                <Formik validateOnChange={false}
                        validateOnBlur={false}
                        initialValues={init}
                        onSubmit={(values, { setSubmitting, resetForm }) => {
                            if (isSearchMode) {
                                handleSearch(values);
                            } else {
                                handleSave(values, resetForm);
                            }
                            setSubmitting(false);
                        }}>
                    {(props) => {
                        const { handleSubmit, resetForm, setFieldValue, values, setErrors} = props;
                        return(<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row">
                                <div className="col-12 col-md-4">
                                    <MyLabel htmlFor="categoryId" label={Str.permissionCategory} isRequired={true}/>
                                    <ReactSelect name="categoryId" formik={props} changeItem={(state) => {
                                        getPermissionByCategory(state)
                                        setFieldValue('permissionId', "")
                                    }} options={categoryPermissions}/>
                                    <MyErrorForm errorFor="categoryId" formik={props}/>
                                </div>
                                <div className="col-12 col-md-4">
                                    <MyLabel htmlFor="permissionId" label={Str.permissions} isRequired={true}/>
                                    <ReactSelect name="permissionId" formik={props} options={permissions}/>
                                    <MyErrorForm errorFor="permissionId" formik={props}/>
                                </div>
                                <div className="col-12 col-md-4">
                                    <SelectOrgType formik={props} name="orgTypeGuid"/>
                                </div>
                            </div>
                            <div className="row mb-1">
                                <div className="col-12 col-md-4  d-flex flex-column">
                                    <div className="w-fit d-flex">
                                        <MyLabel htmlFor="isAllowed" label={Str.status} isRequired={false}/>
                                        <MyRadioButton name="isAllowed" formik={props} options={[{label: 'allow', value: "true"}, {label: 'deny', value: "false"}]}/>
                                    </div>
                                    <MyErrorForm errorFor="isAllowed" formik={props}/>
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
                                    }}  className="btn btn-search mx-1">{Str.search}</button>
                                    <button onClick={() => {
                                        setInit({categoryId: "", permissionId: "", isAllowed: "", orgTypeGuid: ""})
                                        getUserPermissions({})
                                        resetForm()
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
                    sort={{key: "permissionTitle", direction: "asc"}}
                />
            </div>
        </div>
    )
}
export default ManageUserPermissions