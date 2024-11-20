import {useState} from "react";
import Str from "../../../dev/localization";
import Grid from "../../../components/grid/Grid";

const EquipmentTab = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.name, value: row => row.title, display: "title"},
        {label: Str.partName, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.manufacturingCountry, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.serial, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.index, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.operationDate, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.dateCollection, value: row => row.orgTypeTitle, display: "orgTitle"},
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
export default EquipmentTab