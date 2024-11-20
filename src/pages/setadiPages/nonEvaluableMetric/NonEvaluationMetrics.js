import {useEffect, useState} from "react";
import Str from "../../../dev/localization";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import FilterBox from "./FilterBox";

const NonEvaluationMetrics = () => {
   const [filters, setFilters] = useState({});
   const [rows, setRows] = useState([]);
   const [totalCount, setTotalCount] = useState(0);
   const [pageSize, setPageSize] = useState(10)
   const [pageNumber, setPageNumber] = useState(1)
   const columns = [
      {label: Str.accreditationPeriod, value: row => row.name, display: "name"},
      {label: Str.university, value: row => row.universityName, display: "universityName"},
      {label: Str.city, value: row => row.sharestanName, display: "sharestanName"},
      {label: Str.institute, value: row => row.gerayeshName, display: "gerayeshName"},
      {label: Str.getDate, value: row => row.gerayeshName, display: "gerayeshName"},
      {label: Str.statusInternalEvaluation, value: row => row.gerayeshName, display: "gerayeshName"},
      {label: Str.select, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement()}><i className="fa fa-tasks font-icon text-success"/></Link>, display: ""},
   ]

   return(<Row>
      <Col xs={12}><FilterBox getFilters={(state) => setFilters(state)}/></Col>
      <Col xs={12}>
         <Card>
            <CardHeader>
               <div className="d-flex justify-content-between card-header-custom"><span
                   className="text-header">{Str.nonEvaluationMetric}</span>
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
export default NonEvaluationMetrics