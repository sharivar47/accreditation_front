import {useState} from "react";
import Str from "../../../dev/localization";
import Grid from "../../../components/grid/Grid";

const OperationLicenseTab = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.licenseNumber, value: row => row.title, display: "title"},
        {label: Str.issueDate, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.validityDate, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.licensePicture, value: row => (<div><button className={`toggle-button ${!row.isDeleted ? 'active' : ''}`} onClick={() => console.log(row)}></button></div>), display: ""},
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
export default OperationLicenseTab