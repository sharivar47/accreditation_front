import {useEffect, useRef, useState} from "react";
import {Link, useSearchParams} from "react-router-dom";
import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../dev/localization";
import Address from "../../../dev/helpers/Address";
import ApiUrls from "../../../dev/service/ApiUrls";
import Grid from "../../../components/grid/Grid";
import Api from "../../../dev/service/Api";
import {MyAlert} from "../../../components/ui/MyAlert";
import MyModal from "../../../components/ui/MyModal";
import EnvStandardModal from "./EnvStandardModal";
import MyTooltip from "../../../components/ui/MyTooltip";
import TendencyModal from "./TendencyModal";
import EditMetric from "./EditMetric";
import BaseHelper from "../../../dev/helpers/BaseHelper";

const MetricList = () => {
    const [rows, setRows] = useState([]);
    const [searchParams] = useSearchParams();
    const [selectedMetric, setSelectedMetric] = useState({})
    const envRefModal = useRef(null);
    const tendencyRefModal = useRef(null);
    const editMetricRef = useRef(null);
    const columns = [
        {label: Str.metricTitle, value: row => row.title, display: "title"},
        {label: Str.metricCode, value: row => row.code, display: "code"},
        {label: Str.order, value: row => row.sortOrder, display: "order"},
        {label: Str.weightedCoefficient, value: row => row.weightedCoefficient, display: "weightedCoefficient"},
        {label: Str.environmentStandard, value: row => <i className="fa fa-star font-icon text-primary cursor-pointer" onClick={() => {
                setSelectedMetric(row)
                envRefModal.current.openModal()
            }}/>, display: ""},
        {label: 'NA', value: row => <i className="fa fa-caret-square-down font-icon text-success" onClick={() => {
                setSelectedMetric(row)
                tendencyRefModal.current.openModal()
            }}/>, display: ""},
        {label: Str.scoringRangeCalculation, value: row => <Link className="text-decoration-none" to={'/'}><i className="fa fa-calculator font-icon text-warning"/></Link>, display: ""},
        {label: Str.status, value: row => (<div className={`toggle-container ${!row.isDeleted ? 'active' : ''}`}>
                <button className={`toggle-button ${!row.isDeleted ? 'active' : ''}`} onClick={() => changeStatus(row)}>
                    <div className="slider" />
                </button>
            </div>), display: ""},
        {label: Str.edit, value: row => (<>{row.isDeleted ? <i className="fa fa-edit text-secondary font-icon"/> : <i className="fa fa-edit font-icon text-primary" onClick={() => {
            editMetricRef.current.openModal()
            setSelectedMetric(row)
            }}/>}</>), display: ""},
    ]
    const standardId = searchParams.get('standardId')
    useEffect(() => {
        getMetrics()
    }, []);
    const getMetrics = async () => {
        const result = await Api.get(ApiUrls.getMetrics(standardId))
        if (result.success) {
            setRows(result.data.items)
        }
    }
    const changeStatus = async (row) => {
      const result = await Api.patch(ApiUrls.changeStatus(row.guid))
        if (result.success) {
          getMetrics()
            MyAlert.success(Str.successChangeStatusMetric)
        }
    }
  return(
      <Card>
          <CardHeader>
              <div className="d-flex justify-content-between card-header-custom"><span
                  className="text-header">{Str.metricList}</span>
                  <Link to={Address.createMetric(ApiUrls.query({standardId: standardId}))} className="text-decoration-none create-link"><span className="btn-add btn d-inline-flex">{Str.createMetric}<i className="fa fa-plus px-1 add-icon"/></span></Link>
              </div>
          </CardHeader>
          <CardBody>
              <Grid
                  expandableRow={false}
                  columns={columns}
                  rows={rows}
                  totalCount={0}
                  withFooter={false}
                  goToPage={(page) => console.log(page)}
                  getPageSize={(ps) => console.log(ps)}
                  checkable={false}
                  pageNumber = {1}
                  sorted={(state) => setRows(state)}
                  sort={{key: "title", direction: "asc"}}
              />
          </CardBody>
           <MyModal title={ <MyTooltip content={selectedMetric?.title} placement="top">
              <span className="text-header">{Str.metricEnv + ' ' + BaseHelper.truncateText(selectedMetric?.title, 50)}</span>
          </MyTooltip>} size="lg" ref={envRefModal}>
              <EnvStandardModal metric={selectedMetric}/>
          </MyModal>
          <MyModal title={ <MyTooltip content={selectedMetric?.title} placement="top">
              <span className="text-header">{Str.tendencyTitleModal + ' (' + BaseHelper.truncateText(selectedMetric?.title, 50) + ')'}</span>
          </MyTooltip>} size="lg" ref={tendencyRefModal}>
              <TendencyModal metric={selectedMetric}/>
          </MyModal>
          <MyModal title={ <MyTooltip content={selectedMetric?.title} placement="top">
              <span className="text-header">{Str.editMetric + ' ' + BaseHelper.truncateText(selectedMetric?.title, 50)}</span>
          </MyTooltip>} size="lg" ref={editMetricRef}>
              <EditMetric selectedMetric={selectedMetric} afterEdit={() => getMetrics()}/>
          </MyModal>
      </Card>
  )
}
export default MetricList