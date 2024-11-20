import {useState} from "react";
import Str from "../../../dev/localization";
import Grid from "../../../components/grid/Grid";

const TechnicalAssistantTab = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.firstNameLastName, value: row => row.title, display: "title"},
        {label: Str.startActivity, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.endActivity, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.shift, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.part, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.technicalResponsibleLicense, value: row => row.orgTypeTitle, display: "orgTitle"},
    ]
    return(
        <Grid
            expandableRow={false}
            columns={columns}
            rows={rows}
            totalCount={totalCount}
            goToPage={(page) => setPageNumber(page)}
            getPageSize={(ps) => setPageSize(ps)}
            checkable={false}
            pageNumber = {pageNumber}
            sorted={(state) => setRows(state)}
            sort={{key: "title", direction: "asc"}}
        />
    )
}
export default TechnicalAssistantTab