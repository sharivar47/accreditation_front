import {useState} from "react";
import Str from "../../../dev/localization";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import PeriodicResultFilter from "../perodicResult/PeriodicResultFilter";
import Grid from "../../../components/grid/Grid";
import ChangeEvaluationFilter from "./ChangeEvaluationFilter";

const ChangeEvaluationList = () => {
    const [filters, setFilters] = useState({});
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.university, value: row => row.universityName, display: "universityName"},
        {label: Str.programCount, value: row => row.sharestanName, display: "sharestanName"},
        {label: Str.rateChange, value: row => row.gerayeshName, display: "gerayeshName"},
        {label: Str.changesByInstitute, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement()}><i className="fa fa-tasks font-icon text-success"/></Link>, display: ""},
    ]

    return(<Row>
        <Col xs={12}><ChangeEvaluationFilter getFilters={(state) => setFilters(state)}/></Col>
        <Col xs={12}>
            <Card>
                <CardHeader>
                    <div className="d-flex justify-content-between card-header-custom"><span
                        className="text-header">{Str.changeEvaluationList}</span>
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
export default ChangeEvaluationList