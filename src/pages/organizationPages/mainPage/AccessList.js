import Grid from "../../../components/grid/Grid";
import {Card, CardBody, CardHeader} from "reactstrap";
import {useState} from "react";
import {Link, useSearchParams} from "react-router-dom";
import Str from "../../../dev/localization";
import Address from "../../../dev/helpers/Address";
import ApiUrls from "../../../dev/service/ApiUrls";

const AccessList = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.name, value: row => row.title, display: "title"},
        {label: Str.university, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.hospital, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.tendency, value: row => row.sortOrder, display: "order"},
        {label: Str.role, value: row => row.weightedCoefficient, display: "weightedCoefficient"},
        {label: Str.subAxis, value: row => <Link className="text-decoration-none" to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i className="fa fa-exchange-alt font-icon text-danger"/></Link>, display: ""},
        {label: Str.status, value: row => row.weightedCoefficient, display: "weightedCoefficient"},
    ]
    return (
      <Card>
          <CardHeader>
              <div className="second-header">{Str.yourAccess}</div>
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
      </Card>
    )
}
export default AccessList