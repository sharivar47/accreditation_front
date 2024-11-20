import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Str from "../../../dev/localization";
import Grid from "../../../components/grid/Grid";
import {useEffect, useRef, useState} from "react";
import ApiUrls from "../../../dev/service/ApiUrls";
import UserFilter from "./UserFilter";
import Api from "../../../dev/service/Api";
import MyModal from "../../../components/ui/MyModal";
import ManageRoleUser from "./ManageRoleUser";
import {MyAlert} from "../../../components/ui/MyAlert";
import ManageUserPermissions from "./ManageUserPermissions";
import ShowUserPermissions from "./ShowUserPermissions";

const UserList = () => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const [filters, setFilters] = useState({});
    const manageRolesRef = useRef(null);
    const managePermissionRef = useRef(null);
    const showPermissionRef = useRef(null);
    const [selectedUser, setSelectedUser] = useState({})
    const columns = [
        {label: Str.name, value: row => row.firstName + ' ' + row.lastName, display: "firstName"},
        {label: Str.nationalCode, value: row => row.nationalCode, display: "nationalCode"},
        {label: Str.status, value: row => (<div className={`toggle-container cursor-pointer ${!row.isDelete ? 'active' : ''}`}>
                <button className={`toggle-button ${!row.isDelete ? 'active' : ''}`} onClick={() => handleToggle(row)}>
                    <div className="slider" />
                </button>
            </div>), display: ""},
        {
            label: Str.manageRoles,
            value: row => (<i className="fa fa-hat-hard font-icon text-primary cursor-pointer" onClick={() => {
                setSelectedUser(row);
                manageRolesRef.current.openModal();
            }}/>),
            display: ""
        },
        {
            label: Str.managePermissions,
            value: row => (<i className="fa fa-key font-icon text-success cursor-pointer" onClick={() => {
                setSelectedUser(row);
                managePermissionRef.current.openModal();
            }}/>),
            display: ""
        },
        {
            label: Str.showPermissions2,
            value: row => (<i className="fa fa-eye font-icon color-pink cursor-pointer" onClick={() => {
                setSelectedUser(row);
                showPermissionRef.current.openModal();
            }}/>),
            display: ""
        },
    ]
    const handleToggle = async (item) => {
        const result = await Api.patch(ApiUrls.changeStatusUserSetadi(item.userGuid))
        if (result.success) {
            getUsers()
            MyAlert.success(Str.successOperation)
        }
    }
    useEffect(() => {
        getUsers()
    }, [pageNumber, pageSize, filters])
    const getUsers = async () => {
        const result = await Api.get(ApiUrls.getUsers(ApiUrls.query({'PageNumber': pageNumber, 'PageSize': pageSize,...filters})))
        if (result.success) {
            setRows(result.data.items)
            setTotalCount(result.data.totalItems)
        }
    }
    return (
     <Row>
         <Col xs={12}><UserFilter getFilters={(state) => setFilters(state)} /></Col>
         <Col xs={12}>
             <Card>
                 <CardHeader>
                     <div className="d-flex justify-content-between card-header-custom"><span
                         className="text-header">{Str.userList}</span>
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
                         sort={{key: "firstName", direction: "asc"}}
                     />
                 </CardBody>
             </Card>
             <MyModal ref={manageRolesRef} title={Str.roles + ' ' + selectedUser.firstName + ' ' + selectedUser.lastName + ' (' + selectedUser.nationalCode + ')'} size="lg">
                 <ManageRoleUser selectedUser={selectedUser}/>
             </MyModal>
             <MyModal ref={managePermissionRef} title={Str.permissions + ' ' + selectedUser.firstName + ' ' + selectedUser.lastName + ' (' + selectedUser.nationalCode + ')'} size="lg">
                 <ManageUserPermissions selectedUser={selectedUser}/>
             </MyModal>
             <MyModal ref={showPermissionRef} title={Str.showPermissions + ' ' + selectedUser.firstName + ' ' + selectedUser.lastName + ' (' + selectedUser.nationalCode + ')'} size="lg">
                 <ShowUserPermissions selectedUser={selectedUser}/>
             </MyModal>
         </Col>
     </Row>
    )
}
export default UserList