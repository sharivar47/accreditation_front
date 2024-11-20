import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../dev/localization";
import {Link, useSearchParams} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import Grid from "../../../components/grid/Grid";
import {useEffect, useRef, useState} from "react";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import MyModal from "../../../components/ui/MyModal";
import EditStandard from "./EditStandard";

const StandardList = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const [searchParams] = useSearchParams();
    const id = searchParams.get('subAxisId')
    const [selectedStandard, setSelectedStandard] = useState({})
    const editStandardRef = useRef(null)
    useEffect(() => {
        getStandards()
    }, [id, pageNumber, pageSize])
    const getStandards = async () => {
        const query = ApiUrls.query({PageNumber: pageNumber, PageSize: pageSize})
        const result = await Api.get(ApiUrls.getStandards(id, query))
        if (result.success) {
            setRows(result.data.items)
            setTotalCount(result.data.totalItems)
        }
    }
    const changeStatus = async (item) => {
        const result = await Api.patch(ApiUrls.changeStatusStandard(item.guid));
        if (result.success) {
            getStandards()
            MyAlert.success(Str.standardChangeStatus)
        }
    }
    const columns = [
        {label: Str.standardTitle, value: row => row.title, display: "title"},
        {label: Str.standardCode, value: row => row.code, display: "code"},
        {label: Str.order, value: row => row.sortOrder, display: "order"},
        {label: Str.weightedCoefficient, value: row => row.weightedCoefficient, display: "weightedCoefficient"},
        {label: Str.operation, value: row => <Link className="text-decoration-none" to={'/'}><i className="fa fa-sitemap font-icon color-green"/></Link>, display: ""},
        {label: Str.metrics, value: row => <Link className="text-decoration-none" to={Address.getMetrics(ApiUrls.query({standardId: row.guid}))}><i className="fa fa-gauge font-icon text-danger"/></Link>, display: ""},
        {label: Str.status, value: row => (<div className={`toggle-container ${!row.isDeleted ? 'active' : ''}`}>
                <button className={`toggle-button ${!row.isDeleted ? 'active' : ''}`} onClick={() => changeStatus(row)}>
                    <div className="slider" />
                </button>
            </div>), display: ""},
        {label: Str.edit, value: row => (<>{row.isDeleted ? <i className="fa fa-edit text-secondary font-icon"/> : <i className="fa fa-edit font-icon text-primary" onClick={() => {
            setSelectedStandard(row)
            editStandardRef.current.openModal()
            }}/>}</>), display: ""},
    ]
    return (
        <Card>
            <CardHeader>
                <div className="d-flex justify-content-between card-header-custom"><span
                    className="text-header">{Str.standardList}</span>
                    <Link to={Address.createStandard(ApiUrls.query({subAxisId: id}))} className="text-decoration-none create-link"><span className="btn-add btn d-inline-flex">{Str.createStandard}<i className="fa fa-plus px-1 add-icon"/></span></Link>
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
            <MyModal ref={editStandardRef} size="lg" title={Str.editStandard + ' ' + selectedStandard?.title?.substring(0, 50) + '...'}>
            <EditStandard afterEdit={() => getStandards()} selectedStandard={selectedStandard}/></MyModal>
        </Card>
    )
}
export default StandardList