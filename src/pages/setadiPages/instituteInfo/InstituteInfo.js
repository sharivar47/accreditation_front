import {useState} from "react";
import Str from "../../../dev/localization";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import FilterInstitute from "./FilterInstitute";

const InstituteInfo = () => {
    const [filters, setFilters] = useState({});
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.instituteName, value: row => row.name, display: "name"},
        {label: Str.tendency, value: row => row.orgGerayeshTitle, display: "orgGerayeshTitle"},
        {label: Str.city, value: row => row.title, display: "title"},
        {label: Str.university, value: row => "", display: ""},
        {label: Str.moreDetail, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement()}><i className="fa fa-tasks font-icon text-success"/></Link>, display: ""},
        {label: Str.doneDate, value: row => "", display: ""},
        {label: Str.lastStatus, value: row => "", display: ""},
        {label: Str.checkDocument, value: row => "", display: ""},
        {label: Str.recordLicense, value: row => "", display: ""},
        {label: Str.percentageRealization, value: row => "", display: ""},
        {label: Str.reportCards, value: row => "", display: ""},
        {label: Str.showInfo, value: row => "", display: ""},
        {label: Str.edit, value: row => "", display: ""},
    ]
    return(<Row>
        <Col xs={12}><FilterInstitute getFilters={(state) => setFilters(state)}/></Col>
        <Col xs={12}>
            <Card>
                <CardHeader>
                    <div className="d-flex justify-content-between card-header-custom"><span
                        className="text-header">{Str.assessmentList}</span>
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
export default InstituteInfo