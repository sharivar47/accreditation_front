import {useEffect, useState} from "react";
import Str from "../../../dev/localization";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import SelfExpressionFilter from "./SelfExpressionFilter";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import DateHelper from "../../../dev/helpers/DateHelper";

const SelfExpressionList = ()=> {
  const [filters, setFilters] = useState({});
  const [rows, setRows] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(1)
  const tokenInfo = useGetTokenInfo()

  const columns = [
    {label: Str.accreditationPeriod, value: row => row.etebarDorehTitle, display: "etebarDorehTitle"},
    {label: tokenInfo.OrganizationTypeTitle ? tokenInfo.OrganizationTypeTitle : Str.institute, value: row => row.organizationTitle, display: "organizationTitle"},
    {label: Str.city, value: row => row.city, display: "city"},
    {label: Str.getDateFromInstitute, value: row => row.receivedDate ? DateHelper.toJalali(row.receivedDate, DateHelper.slashFormat) : "--", display: "receivedDate"},
    {label: Str.sendDateToSuperVision, value: row => row.sentDate ? DateHelper.toJalali(row.sentDate, DateHelper.slashFormat) : "--", display: "sentDate"},
    {label: Str.select, value: row => <Link className="text-decoration-none" target="_blank" to={Address.selfExpressionOrg( ApiUrls.query({id: row.guid, accreditationId: row.etebarDorehGUID}))}><i className="fa fa-check-square font-icon text-success"/></Link>, display: ""},
  ]
  useEffect(() => {
    if (Object.keys(filters).length > 0 && filters.EtebarDorehGUID && filters.StatusType) {
      getSelfExpressionList()
    }
  }, [pageNumber, pageSize, filters])
  const getSelfExpressionList = async () => {
    const result = await Api.get(ApiUrls.getSelfExpressionList(ApiUrls.query({...filters, PageNumber: pageNumber, PageSize: pageSize})))
    if (result.success) {
      setRows(result.data.items)
      setTotalCount(result.data.totalItems)
    }
  }

  return(<Row>
    <Col xs={12}><SelfExpressionFilter getFilters={(state) => setFilters(state)}/></Col>
    <Col xs={12}>
      <Card>
        <CardHeader>
          <div className="d-flex justify-content-between card-header-custom"><span
              className="text-header">{Str.instituteList}</span>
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
export default SelfExpressionList