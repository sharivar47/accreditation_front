import {useState} from "react";
import Str from "../../../dev/localization";
import Address from "../../../dev/helpers/Address";
import ApiUrls from "../../../dev/service/ApiUrls";
import {Card, CardBody, CardHeader} from "reactstrap";
import Grid from "../../../components/grid/Grid";

const AssessmentList = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.assessmentType, value: row => row.title, display: "title"},
        {label: Str.startDate, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.currentStatus, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.sendDate, value: row => row.sortOrder, display: "order"},
    ]
    return (
        <Card>
            <CardHeader>
                <div className="second-header">{Str.yourAssessment}</div>
            </CardHeader>
            <CardBody>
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
            </CardBody>
        </Card>
    )
}
export default AssessmentList