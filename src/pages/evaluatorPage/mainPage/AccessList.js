import Grid from "../../../components/grid/Grid";
import {Card, CardBody, CardHeader} from "reactstrap";
import {useState} from "react";
import Str from "../../../dev/localization";


const AccessList = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const columns = [
        {label: Str.serviceLocation, value: row => row.title, display: "title"},
        {label: Str.role, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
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