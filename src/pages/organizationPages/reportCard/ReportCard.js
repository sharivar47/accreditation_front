import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../dev/localization";
import Filter from "./Filter";
import {useState} from "react";
import Grid from "../../../components/grid/Grid";

const ReportCard = () => {
    const [filters, setFilters] = useState({})
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.hospitalName, value: row => row.title, display: "title"},
        {label: Str.accreditationPeriod, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.assessmentType, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.reportSendDate, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
    ]
    return (
        <div className="row">
            <div className="col-12 mb-2"><Filter getFilters={(state) => setFilters(state)}/></div>
            <div className="col-12">
                <Card>
                    <CardHeader>
                        <div className="d-flex justify-content-between card-header-custom"><span
                            className="text-header">{Str.reportCardHospital}</span>
                        </div>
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
                            pageNumber={pageNumber}
                            sorted={(state) => setRows(state)}
                            sort={{key: "title", direction: "asc"}}
                        />
                    </CardBody>
                </Card>
            </div>
        </div>
    )
}
export default ReportCard