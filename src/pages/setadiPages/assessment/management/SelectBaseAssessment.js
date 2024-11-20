import Grid from "../../../../components/grid/Grid";
import Str from "../../../../dev/localization";
import DateHelper from "../../../../dev/helpers/DateHelper";
import {useEffect, useState} from "react";
import Api from "../../../../dev/service/Api";
import ApiUrls from "../../../../dev/service/ApiUrls";
import MyTooltip from "../../../../components/ui/MyTooltip";

const SelectBaseAssessment = ({assessType, accreditationId, instituteId, runSelect}) => {
    const [rows, setRows] = useState([]);
    useEffect(() => {
        getBaseAssessment()
    }, []);
    const getBaseAssessment = async () => {
        const result = await Api.get(ApiUrls.getBaseAssessment(ApiUrls.query({
            instanceTypeId: assessType,
            etebarDorehGUID: accreditationId,
            organizationGuid: instituteId
        })));
        if (result.success) {
          setRows(result.data)
        }
    }
    const columns = [
        {label: Str.accreditationPeriod, value: row => row.etebarDoreh, display: "etebarDoreh"},
        {label: Str.assessmentType, value: row => row.instanceTypeName, display: "instanceTypeName"},
        {label: Str.instituteType, value: row => row.orgTypeName, display: "orgTypeName"},
        {label: Str.instituteName, value: row => row.organizationName, display: "organizationName"},
        {label: Str.startDate, value: row => DateHelper.toJalali(row.dateFrom), display: "dateFrom"},
        {label: Str.endDate, value: row => DateHelper.toJalali(row.dateTo), display: "dateTo"},
        {label: Str.supervisor, value: row => row.sarparastName ? row.sarparastName : "--", display: "sarparastName"},
        {label: Str.creatorUser, value: row => row.createdUserName, display: "sarparastName"},
        {label: Str.status, value: row => row.status ? row.status : "--", display: "status"},
        {label: Str.percentageRealization, value: row => row.percentGrade ? row.percentGrade : "--", display: "percentGrade"},
        {label: Str.selectBaseAssessment, value: row => (<MyTooltip content={Str.select}><i onClick={() => {runSelect(row)}} className="fa fa-circle text-primary font-icon"/></MyTooltip>), display: "select"}
    ]
    return (<Grid
            withFooter={false}
            expandableRow={false}
            columns={columns}
            rows={rows}
            totalCount={0}
            goToPage={(page) => console.log(page)}
            getPageSize={(ps) => console.log(ps)}
            checkable={false}
            pageNumber={1}
            sorted={(state) => setRows(state)}
            sort={{key: "", direction: "asc"}}
        />)
}
export default SelectBaseAssessment