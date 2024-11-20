import {useEffect, useRef, useState} from "react";
import Str from "../../../dev/localization";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import MyEvaluationFilter from "./MyEvaluationFilter";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import DateHelper from "../../../dev/helpers/DateHelper";
import MyModal from "../../../components/ui/MyModal";
import BaseHelper from "../../../dev/helpers/BaseHelper";
import EvaluationTeam from "./EvaluationTeam";
import ReportCardPdf from "../../../components/pdfs/ReportCardPdf";

const MyEvaluationList = () => {
    const [filters, setFilters] = useState({});
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const tokenInfo = useGetTokenInfo();
    const evaluationTeamRef = useRef(null)
    const [selectedEv, setSelectedEv] = useState({})
    const orgType = tokenInfo.OrganizationTypeTitle ? tokenInfo.OrganizationTypeTitle : Str.institute;
    const columns = [
        {label: Str.accreditationPeriod, value: row => row.etebarDoreh, display: ""},
        {label: Str.university, value: row => row.university, display: "university"},
        {label: Str.city, value: row => row.city, display: "city"},
        {label: orgType, value: row => row.organization, display: "organization"},
        {label: Str.assessmentType, value: row => row.instanceType, display: "instanceType"},
        {label: Str.dispatchDate, value: row => DateHelper.toJalali(row.fromDate, DateHelper.slashFormat), display: "fromDate"},
        {label: Str.endDateResult, value: row => "", display: ""},
        {label: Str.assessmentTeam, value: row => <i className="fa fa-users font-icon text-primary" onClick={() => {
            evaluationTeamRef.current.openModal();
                setSelectedEv(row)
            }}/>, display: ""},
        {label: Str.evaluationOperation, value: row => <Link target="_blank" to={Address.myEvaluationPackage(ApiUrls.query({evaluationId: row.guid}))}><i className="fa fa-cog font-icon text-danger"/></Link>, display: ""},
    ]
    useEffect(() => {
        if (filters.EtebarDorehId) {
            getMyEvaluations()
        }
    }, [filters, pageNumber, pageSize])
    const getMyEvaluations = async () => {
    const result = await Api.get(ApiUrls.getMyEvaluationsForEvaluator(ApiUrls.query({...filters, PageSize: pageSize, PageNumber: pageNumber})))
        if (result.success) {
            setRows(result.data.items)
            setTotalCount(result.data.totalItems)
        }
    }
    return(<Row>
        <Col xs={12}><MyEvaluationFilter getFilters={(state) => setFilters(state)}/></Col>
        <Col xs={12}>
            <Card>
                <CardHeader>
                    <div className="d-flex justify-content-between card-header-custom"><span
                        className="text-header">{Str.myEvaluation}</span>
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
                <MyModal
                    title={`${Str.assessmentTeam} ، ${selectedEv.instanceType} \u202B ${DateHelper.toJalali(selectedEv.fromDate)} \u202A ${BaseHelper.institute(orgType, selectedEv.organization)}`}
                    size="lg"
                    ref={evaluationTeamRef}>
                    <EvaluationTeam selectedAssessment={selectedEv}/>
                </MyModal>
            </Card>
        </Col>
    </Row>)
}
export default MyEvaluationList