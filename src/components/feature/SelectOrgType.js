import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import React, {useEffect, useState} from "react";
import MyLabel from "../form/MyLabel";
import Str from "../../dev/localization";
import ReactSelect from "../form/ReactSelect";
import MyErrorForm from "../form/MyErrorForm";
import useGetTokenInfo from "../../dev/hooks/useGetTokenInfo";
import {PermissionName} from "../../dev/enums/PermissionName";

const SelectOrgType = ({name, formik, changeOrgType = () => {}}) => {
    const [orgTypes, setOrgTypes] = useState([]);
    useEffect(() => {
        getOrgTypes()
    }, [])
    const tokenInfo = useGetTokenInfo()
    const getOrgTypes = async () => {
        const result = await Api.get(ApiUrls.getOrgType());
        if (result.success) {
            const orgTypeList = result.data.value.filter(item => {
                if (tokenInfo.OrgTypeGUID === "") {
                    return true
                } else {
                    return item.guid === tokenInfo.OrgTypeGUID
                }
            }).map(item => {
                return {label: item.title, value: item.guid}
            });
            setOrgTypes(orgTypeList)
        }
    }

    return (
        <>
            <MyLabel htmlFor={name} label={Str.instituteType} isRequired={true}/>
            <ReactSelect withAll={false} changeItem={(state) => changeOrgType(state)} name={name} formik={formik} options={orgTypes}/>
            <MyErrorForm errorFor={name} formik={formik}/>
        </>
    )
}
export default SelectOrgType