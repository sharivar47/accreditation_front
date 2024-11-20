import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import ReactSelect from "../../../components/form/ReactSelect";
import Grid from "../../../components/grid/Grid";
import React, {useEffect, useState} from "react";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";

const ShowUserPermissions = ({selectedUser}) => {
    const [roles, setRoles] = useState([])
    const [rows, setRows] = useState([]);
    const [selectedRole, setSelectedRole] = useState("")
    const columns = [
        {label: Str.role, value: row => row.roleTitle ?? "--", display: "roleTitle"},
        {label: Str.orgType, value: row => row.orgTypeTitle ?? "--", display: "orgTypeTitle"},
        {label: Str.permission,
            value: row => (
                <>
                    {row.permissionTitle}
                    {selectedRole === null && (
                        <small className={row.isAllowed ? 'text-success': 'text-danger'}> ({row.isAllowed ? "Allow" : "Deny"}) </small>
                    )}
                </>
            ),
            display: "permissionTitle"},

    ]
    useEffect(() => {
        getRoles()
    }, [])
    const getRolePermissions = async (roleId) => {
        const result = await Api.get(ApiUrls.getPermissionsByRole(ApiUrls.query({
            ...(roleId && {RoleUserId: roleId}),
            UserGuid: selectedUser.userGuid
        })))
        if (result.success) {
            setRows(result.data)
        }
    }
    const getRoles = async () => {
        const result = await Api.get(ApiUrls.getDropDownRoles(selectedUser.userGuid));
        if (result.success) {
            const list = result.data.map(item => {
                return {label: item.roleOrgType, value: item.roleUserId}
            })
            setRoles([{label: Str.permissionWithoutRole, value: null}, ...list])
        }
    }
    return (
        <div className="row">
            <div className="col-12 mb-1">
                <Formik validateOnChange={false}
                        validateOnBlur={false}
                        initialValues={{}} onSubmit={() => console.log('onSubmit')}>
                    {(props) => {
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row">
                                <div className="col-12 col-md-4">
                                    <MyLabel htmlFor="categoryId" label={Str.userRoles} isRequired={true}/>
                                    <ReactSelect name="categoryId" formik={props} changeItem={(state) => {
                                        getRolePermissions(state)
                                        setSelectedRole(state)
                                    }} options={roles}/>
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
export default ShowUserPermissions