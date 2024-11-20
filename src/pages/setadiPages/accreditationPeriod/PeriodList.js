import {useEffect, useRef, useState} from "react";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {Link} from "react-router-dom";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import Str from "../../../dev/localization";
import Address from "../../../dev/helpers/Address";
import {MyAlert} from "../../../components/ui/MyAlert";
import AccreditationFilter from "./AccreditationFilter";
import MyModal from "../../../components/ui/MyModal";
import EditAccreditationPeriod from "./EditAccreditationPeriod";


const PeriodList = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const [filters, setFilters] = useState({});
    const editAccreditationRef = useRef();
    const [selectAccreditation, setSelectAccreditation] = useState({})
    const columns = [
        {label: Str.accreditationListTitle, value: row => row.title, display: "title"},
        {label: Str.createBy, value: row => row.createdByFullUserName, display: "createdByFullUserName"},
        {label: Str.lastEditBy, value: row => row.updatedByFullUserName !== "" ? row.updatedByFullUserName : "--", display: "updatedByFullUserName"},
        {label: Str.currentPeriod, value: row => <span className={`font-weight-bold ${row.isCurrent ? 'text-success' : 'text-danger'}`}>{row.isCurrent ? Str.yes : Str.no}</span>, display: "isCurrent"},
        {label: Str.orgType, value: row => row.orgTypeTitle, display: "orgTypeTitle"},
        {label: Str.quickAccessSanjeh, value: row => <Link className="text-decoration-none" to={'/'}><i className="fa fa-gauge font-icon color-pink"/></Link>, display: ""},
        {label: Str.mehvars, value: row => <Link className="text-decoration-none" to={Address.getAxises(ApiUrls.query({accreditationId: row.guid}))}><i className="fa fa-door-open font-icon color-orange"/></Link>},
        {label: Str.copyOfPeriod, value: row => <Link className="text-decoration-none" to={'/'}><i className="fa fa-copy font-icon"/></Link>, display: ""},
        {label: Str.status, value: row => (<div className={`toggle-container ${!row.isDeleted ? 'active' : ''}`}>
                <button className={`toggle-button ${!row.isDeleted ? 'active' : ''}`} onClick={() => handleToggle(row)}>
                    <div className="slider" />
                </button>
            </div>), display: ""},
        {label: Str.edit, value: row => (<>{row.isDeleted ? <i className="fa fa-edit font-icon text-secondary"/> : <i className="fa fa-edit font-icon text-primary" onClick={() => {
                setSelectAccreditation(row);
                editAccreditationRef.current.openModal();
            }}/>}</>), display: ""},
    ]



    useEffect(() => {
        getCredibilityPeriod()
    }, [ pageNumber, pageSize, filters])
    const getCredibilityPeriod = async () => {
        const query = ApiUrls.query({...filters, PageNumber: pageNumber, PageSize: pageSize})
        const result = await Api.get(ApiUrls.getCredibilityList(query))
        if (result.success) {
            setRows(result.data.items)
            setTotalCount(result.data.totalItems)
        }
    }
    const handleToggle = async (item) => {
    const result = await Api.patch(ApiUrls.changeStatusAccreditationPeriod(item.guid))
        if (result.success) {
            getCredibilityPeriod()
            MyAlert.success(Str.successOperation)
        }
    }

    return (
        <Row>
            <Col xs="12">
                <AccreditationFilter getFilters={(state) => setFilters(state)}/>
            </Col>
            <Col xs="12">
                <Card>
                    <CardHeader>
                        <div className="d-flex justify-content-between card-header-custom"><span
                            className="text-header">{Str.accreditationPeriodList}</span>
                            <Link to={Address.createAccreditationPeriod()} className="text-decoration-none create-link"><span className="btn-add btn d-inline-flex">{Str.addAccreditationPeriod}<i className="fa fa-plus px-1 add-icon"/></span></Link>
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
                                sort={{key: "title", direction: "asc"}}
                            />
                    </CardBody>
                    <MyModal classContainer="overflow-visible" ref={editAccreditationRef} size="lg" title={Str.editAccreditation + ' ' + selectAccreditation?.title}>
                        <EditAccreditationPeriod afterEdit={() => getCredibilityPeriod()} selectAccreditation={selectAccreditation}/></MyModal>
                </Card>
            </Col>
        </Row>
    );
}
export default PeriodList