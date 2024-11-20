import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import AssessmentFilter from "./AssessmentFilter";
import {useEffect, useState} from "react";
import Str from "../../../dev/localization";
import Grid from "../../../components/grid/Grid";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";

const AssessmentPlanning = () => {
    const [filters, setFilters] = useState({});
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.instituteType, value: row => row.orgTypeName, display: "orgTypeName"},
        {label: Str.institute, value: row => row.name, display: "name"},
        {label: Str.tendency, value: row => row.gerayeshName, display: "gerayeshName"},
        {label: Str.city, value: row => row.sharestanName, display: "sharestanName"},
        {label: Str.university, value: row => row.universityName, display: "universityName"},
        {label: Str.manageAssessment, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement(ApiUrls.query({id: row.guid}))}><i className="fa fa-tasks font-icon text-success"/></Link>, display: ""},
    ]
    useEffect(() => {
        getAssessment()
    }, [pageNumber, pageSize, filters])
    const getAssessment = async () => {
      const result = await Api.get(ApiUrls.getAssessments(ApiUrls.query({PageNumber: pageNumber, PageSize: pageSize, ...filters})))
        if (result.success) {
            setTotalCount(result.data.totalItems)
            setRows(result.data.items)
        }
    }

    return(<Row>
        <Col xs={12}><AssessmentFilter getFilters={(state) => setFilters(state)}/></Col>
        <Col xs={12}>
            <Card>
                <CardHeader>
                    <div className="d-flex justify-content-between card-header-custom"><span
                        className="text-header">{Str.instituteList}</span>
                        <span className="btn-add btn d-inline-flex"><span className="text-decoration-none create-link">{Str.createInternalAssessment}</span><i className="fa fa-plus px-1 add-icon"/></span>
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
export default AssessmentPlanning