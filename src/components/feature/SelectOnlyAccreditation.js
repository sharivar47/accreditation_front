import MyLabel from "../form/MyLabel";
import Str from "../../dev/localization";
import SimpleSelect from "../form/SimpleSelect";
import MyErrorForm from "../form/MyErrorForm";
import React, {useEffect, useState} from "react";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import useGetTokenInfo from "../../dev/hooks/useGetTokenInfo";

const SelectOnlyAccreditation = ({name, formik, changeAcc}) => {
    const {setFieldValue} = formik
    const tokenInfo = useGetTokenInfo()
    const [accreditations, setAccreditations] = useState([])
    const [selectedAcc, setSelectedAcc] = useState("")

    useEffect(() => {
        getAccreditations()
    }, [tokenInfo.OrgTypeGUID])

    const getAccreditations = async () => {
        const result = await Api.get(ApiUrls.getSelectAccreditation(tokenInfo.OrgTypeGUID))
        if (result.success) {
            const accreditationList = result.data.value.map(item => {return {value: item.guid, label: item.title, isCurrent: item.isCurrent}})
            setAccreditations(accreditationList)
        }
    }
    useEffect(() => {
        const current = accreditations.find(item => item.isCurrent)
        setSelectedAcc(current?.value)
        setFieldValue(name, current?.value)
    }, [accreditations])

    return(
        <>
            <MyLabel htmlFor={name} label={Str.accreditationPeriod} isRequired={true}/>
            <SimpleSelect name={name} options={accreditations} value={selectedAcc} changeItem={(state) => {
                changeAcc(state)
                setSelectedAcc(state)
            }}/>
            <MyErrorForm errorFor={name} formik={formik}/>
        </>
    )
}
export default SelectOnlyAccreditation