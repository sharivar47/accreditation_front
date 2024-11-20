import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Str from "../../../dev/localization";
import React, {useEffect, useRef, useState} from "react";
import Grid from "../../../components/grid/Grid";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import MyModal from "../../../components/ui/MyModal";
import EditOrgRoleUser from "./EditOrgRoleUser";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import OrgUserFilter from "./OrgUserFilter";

const AllRoleUser = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const [filters, setFilters] = useState({});
    const editUserModalRef = useRef(null);
    const [selectedUser, setSelectedUser] = useState({})
    const columns = [
        {label: Str.name, value: row => row.fullName, display: "fullName"},
        {label: Str.nationalCode, value: row => row.nationalCode, display: "nationalCode"},
        {label: Str.role, value: row => row.description, display: "description"},
        {label: Str.institute, value: row => row.organizationTitle, display: "organizationTitle"},
        {label: Str.status, value: row => row.isActive ? Str.active : Str.deActive, display: "isActive"},
        {
            label: Str.edit,
            value: row => (<i className="fa fa-edit font-icon text-info" onClick={() => {
                setSelectedUser(row);
                editUserModalRef.current.openModal();
            }}/>),
            display: ""
        },
    ]
    useEffect(() => {
        getUsers()
    }, [pageNumber, pageSize, filters])
    const getUsers = async () => {
        const result = await Api.get(ApiUrls.getOrganizationUsers(ApiUrls.query({'PageNumber': pageNumber, 'PageSize': pageSize, ...filters})))
        if (result.success) {
            setRows(result.data.items)
            setTotalCount(result.data.totalItems)
        }
    }
   return(
      <Row>
          <Col xs={12}><OrgUserFilter getFilters={(state) => setFilters(state)} /></Col>
          <Col xs={12}>
              <Card>
                  <CardHeader>
                      <div className="d-flex justify-content-between card-header-custom bg-primary text-white"><span
                          className="text-header">{Str.userList}</span>
                          <span className="btn-add btn d-inline-flex">
                             <Link to={Address.addOrgUser()} className="text-decoration-none create-link">
                             {Str.addRoleUser}<i
                                 className="fa fa-plus px-1 add-icon"/>
                             </Link>
                         </span>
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
                          pageNumber={pageNumber}
                          sorted={(state) => setRows(state)}
                          sort={{key: "fullName", direction: "asc"}}
                      />
                      <MyModal ref={editUserModalRef} title={Str.editUser + ' ' + selectedUser.fullName} size="md">
                          <EditOrgRoleUser selectedUser={selectedUser} afterEdit={() => getUsers()}/>
                      </MyModal>
                  </CardBody>
              </Card>
          </Col>
      </Row>
   )
}
export default AllRoleUser