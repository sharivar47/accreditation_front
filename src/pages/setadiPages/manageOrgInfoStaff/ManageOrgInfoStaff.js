import {useState} from "react";
import Str from "../../../dev/localization";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import OrgInfoFilter from "./OrgInfoFilter";

const ManageOrgInfoStaff = () => {
   const [filters, setFilters] = useState({});
   const [rows, setRows] = useState([]);
   const [totalCount, setTotalCount] = useState(0);
   const [pageSize, setPageSize] = useState(10)
   const [pageNumber, setPageNumber] = useState(1)
   const columns = [
      {label: Str.instituteName, value: row => row.name, display: "name"},
      {label: Str.tendency, value: row => row.orgGerayeshTitle, display: "orgGerayeshTitle"},
      {label: Str.city, value: row => row.title, display: "title"},
      {label: Str.university, value: row => "", display: ""},
      {label: Str.moreDetail, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement()}><i className="fa fa-eye font-icon text-success"/></Link>, display: ""},
      {label: Str.objectionInstitution, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement()}><i className="fa fa-tasks font-icon text-success"/></Link>, display: ""},
      {label: Str.managementUserInstitute, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement()}><i className="fa fa-users font-icon text-success"/></Link>, display: ""},
      {label: Str.manageAssessment, value: row => <Link className="text-decoration-none" target="_blank" to={Address.assessmentManagement()}><i className="fa fa-check-square font-icon text-success"/></Link>, display: ""},
   ]
   return(<Row>
      <Col xs={12}><OrgInfoFilter getFilters={(state) => setFilters(state)}/></Col>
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
export default ManageOrgInfoStaff