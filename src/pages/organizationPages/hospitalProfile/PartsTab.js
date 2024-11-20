import {useState} from "react";
import Str from "../../../dev/localization";
import Grid from "../../../components/grid/Grid";

const PartsTab = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.partName, value: row => row.title, display: "title"},
        {label: Str.subPart, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.shift, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.startActivity, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.endActivity, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.bedCountLicense, value: row => row.orgTypeTitle, display: "orgTitle"},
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
export default PartsTab