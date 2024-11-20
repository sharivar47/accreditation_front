import {useEffect, useState} from "react";
import Str from "../../../dev/localization";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import CommitteeFilter from "../committee/CommitteeFilter";
import Grid from "../../../components/grid/Grid";
import EvaluationReportFilter from "./EvaluationReportFilter";

const EvaluationReport = () => {
    const [filters, setFilters] = useState({});
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.university, value: row => row.name, display: "name"},
        {label: Str.instituteName, value: row => row.orgGerayeshTitle, display: "orgGerayeshTitle"},
        {label: Str.city, value: row => row.title, display: "title"},
        {label: Str.tendency, value: row => row.title, display: "title"},
        {label: Str.numberPeriodicEvaluation, value: row => row.title, display: "title"},
        {label: Str.detailsPeriodicAssessment, value: row => row.title, display: "title"},
        {label: Str.showInstituteInfo, value: row => row.title, display: "title"},
    ]
    useEffect(() => {
        getEvaluationReport()
    }, [])
    const getEvaluationReport = async () => {
        const result = await Api.get(ApiUrls.getAssessments())
        if (result.success) {
            setTotalCount(result.data.length)
            setRows(result.data)
        }
    }

    return(<Row>
        <Col xs={12}>
            <EvaluationReportFilter getFilters={(state) => setFilters(state)}/>
        </Col>
        <Col xs={12}>
            <Card>
                <CardHeader>
                    <div className="d-flex justify-content-between card-header-custom"><span
                        className="text-header">{Str.periodicEvaluationReport}</span>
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
                        pageNumber = {pageNumber}
                        sorted={(state) => setRows(state)}
                        sort={{key: "name", direction: "asc"}}
                    />
                </CardBody>
            </Card>
        </Col>
    </Row>)
}
export default EvaluationReport