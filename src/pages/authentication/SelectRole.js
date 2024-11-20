import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../dev/localization";
import React, {useEffect, useState} from "react";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import {setToken} from "../../dev/redux/userInfoSlice";
import {useDispatch} from "react-redux";
import {useNavigate, useSearchParams} from "react-router-dom";
import Address from "../../dev/helpers/Address";

const SelectRole = () => {
    const [roles, setRoles] = useState([]);
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    useEffect(() => {
        getRolesInLogin()
    }, [])
    const navigate = useNavigate()
    const getRolesInLogin = async () => {
        const result = await Api.get(ApiUrls.getRolesInLogin(ApiUrls.query({
            UserId: searchParams.get('id'),
            DateNow: searchParams.get('date')
        })));
        if (result.success) {
            let roleList = result.data.roleUserUniversities.map(item => {
                return {
                    label: item.roleDescription,
                    value: item.roleId,
                    UniversityId: item.universityId,
                    OrganizationGUID: item.organizationGUID,
                    OrganizationTypeTitle: item.organizationTypeTitle,
                    universityTitle: item.universityTitle,
                    organizationTitle: item.organizationTitle,
                    orgTypeGUID: item.orgTypeGUID
                }
            })
            if (result.data.isAdmin) {
              roleList = [...roleList, {
                  label: Str.loginAsAdmin,
              }]
            }
            setRoles(roleList)
        } else {
            navigate('/login')
        }
    }
    const save = async (item) => {
        const result = await Api.get(ApiUrls.getTokenLogin(ApiUrls.query({
            UserId: searchParams.get('id'),
            ...(item.value && {RoleId: item.value}),
            ...(item.UniversityId && {UniversityId: item.UniversityId}),
            ...(item.OrganizationGUID && {OrganizationGUID: item.OrganizationGUID}),
            ...(item.orgTypeGUID && {OrgTypeGUID: item.orgTypeGUID}),
            ...(item.OrganizationTypeTitle && {OrganizationTypeTitle: item.OrganizationTypeTitle}),
            ...(item.universityTitle && {UniversityTitle: item.universityTitle}),
            ...(item.organizationTitle && {OrganizationTitle: item.organizationTitle}),
        })));
        if (result.success) {
            dispatch(setToken(result.data.accessToken))
            navigate(Address.dashboard())
        }
    }
    return (<Card style={{minHeight: "100%", height: "100vh"}}>
        <CardHeader>
            <div className="d-flex justify-content-between card-header-custom"><span
                className="text-header">{Str.selectRole}</span>
            </div>
        </CardHeader>
        <CardBody>
            <div className="form-wrapper border-dashed-green">
                <div className="row my-2">
                    <div className="col-12 ">
                        <span className="text-danger font-weight-bold p-2">{Str.firstSelectRole}</span>
                    </div>
                </div>
                <div className="row my-4">
                    <div className="col-12">
                        <div className={`radio flex-wrap d-flex flex-column`}>
                            {
                                roles.map(item => (
                                    <div className="px-2 d-flex">
                                        <input
                                            type="radio"
                                            id={`my-${item.value}`}
                                            value={item.value}
                                            onChange={(e) => save(item)}
                                            className="mx-1"
                                            name="role-name"
                                        />
                                        <label htmlFor={`my-${item.value}`}>
                                            {item.label}
                                        </label>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>
        </CardBody>
    </Card>)
}
export default SelectRole