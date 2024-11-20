import {useEffect, useState} from "react";
import Str from "../../../dev/localization";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import CertificateFilter from "./CertificateFilter";

const IssuingCertificate = () => {
    const [filters, setFilters] = useState({});
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.university, value: row => row.name, display: "name"},
        {label: Str.institute, value: row => row.orgGerayeshTitle, display: "orgGerayeshTitle"},
        {label: Str.registerCertificateInfo, value: row => row.title, display: "title"},
        {label: Str.rank, value: row => "", display: ""},
        {label: Str.reasonIssuingCertificate, value: row => "", display: ""},
        {label: Str.actingExpert, value: row => "", display: ""},
        {label: Str.actionTime, value: row => "", display: ""},
        {label: Str.uploadCertificate, value: row => "", display: ""},
        {label: Str.status, value: row => "", display: ""},
        {label: Str.getCertificate, value: row => "", display: ""},
    ]
    useEffect(() => {
        getCertificateList()
    }, [])
    const getCertificateList = async () => {
        const result = await Api.get(ApiUrls.getAssessments())
        if (result.success) {
            setTotalCount(result.data.length)
            setRows(result.data)
        }
    }

    return(<Row>
        <Col xs={12}>
            <CertificateFilter getFilters={(state) => setFilters(state)}/>
        </Col>
        <Col xs={12}>
            <Card>
                <CardHeader>
                    <div className="d-flex justify-content-between card-header-custom"><span
                        className="text-header">{Str.certificateList}</span>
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
export default IssuingCertificate