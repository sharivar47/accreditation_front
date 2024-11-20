import Grid from "../../../components/grid/Grid";
import Str from "../../../dev/localization";
import MyTooltip from "../../../components/ui/MyTooltip";
import {useEffect, useState} from "react";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";

const EvaluationTeam = ({selectedAssessment}) => {
    const [rows, setRows] = useState([]);
    const columns = [
        {label: Str.evaluator, value: row => row.arzyabName, display: "arzyabName"},
        {label: Str.nationalCode, value: row => row.nationalCode, display: "nationalCode"},
        {label: Str.mobileNumber, value: row => row.mobileNo, display: "mobileNo"},
        {label: Str.role, value: row => row.roleName, display: "roleName"},
        {label: Str.evaluationPackage, value: row => row.fieldDtos.length > 0 ? row.fieldDtos.map(field => field.name).join(",") : "--", display: "fieldIds"},
    ]
    useEffect(() => {
        getAssessmentTeam()
    }, [])
    const getAssessmentTeam = async () => {
        const result = await Api.get(ApiUrls.getAssessmentTeam(ApiUrls.query({ accreditationalInstaneGuid: selectedAssessment.guid})))
        if (result.success) {
            setRows(result.data)
        }
    }
   return(  <Grid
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
           sort={{key: "arzyabName", direction: "asc"}}
       />

   )
}
export default EvaluationTeam