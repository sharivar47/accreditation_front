import Str from "../../dev/localization";
import SimpleSelect from "../form/SimpleSelect";
import React, {useEffect, useState} from "react";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import MyErrorForm from "../form/MyErrorForm";
import MyLabel from "../form/MyLabel";
import useGetTokenInfo from "../../dev/hooks/useGetTokenInfo";
import {PermissionName} from "../../dev/enums/PermissionName";

const SelectAccreditation = ({changeAcc, name = "",formik = {}}) => {
    const {values, setFieldValue} = formik
    const tokenInfo = useGetTokenInfo()
    const [orgTypes, setOrgTypes] = useState([]);
    const [accreditations, setAccreditations] = useState([]);
    const [selectOrgType, setSelectOrgType] = useState(tokenInfo.OrgTypeGUID);
    useEffect(() => {
        getOrgTypes()
    }, [])

    useEffect(() => {
        getAccreditations()
    }, [selectOrgType])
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
     const getAccreditations = async () => {
        if (selectOrgType) {
            const result = await Api.get(ApiUrls.getSelectAccreditation(selectOrgType))
            if (result.success) {
                const accreditationList = result.data.value.map(item => {return {value: item.guid, label: item.title, isCurrent: item.isCurrent}})
                setAccreditations(accreditationList)
            }
        }
     }
     useEffect(() => {
         const current = accreditations.find(item => item.isCurrent)
         setFieldValue(name, current?.value)
     }, [accreditations])

    return (
        <>
            <div className="col-12 col-md-3">
                <MyLabel htmlFor="orgType" label={Str.orgType} isRequired={true}/>
                <SimpleSelect withAll={false} name="orgType" options={orgTypes} value={selectOrgType} changeItem={(state) => {
                    setSelectOrgType(state);
                    setFieldValue(name, "")
                }}/>
            </div>
            <div className="col-12 col-md-3">
                <MyLabel htmlFor={name} label={Str.accreditationPeriod} isRequired={true}/>
                <SimpleSelect withAll={false} name={name} options={accreditations} value={values[name]} changeItem={(state) => {
                    changeAcc(state)
                }}/>
                <MyErrorForm errorFor={name} formik={formik}/>
            </div>
        </>
    )
}
export default SelectAccreditation
