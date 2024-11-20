import Str from "../../../dev/localization";
import {Card, CardBody, Col, Row} from "reactstrap";
import AccessList from "./AccessList";
import AssessmentList from "./AssessmentList";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import React from "react";
import setadiMenuItems from "../../setadiPages/mainPage/SetadiMenuItems";
import useGetPermissions from "../../../dev/hooks/useGetPermissions";
import organizationMenuItems from "./OrganizationMenuItems";

const MenuPage = () => {
    const userPermissions  = useGetPermissions()
    return (
        <Row>
            <Col xs={12} className="mb-2">
                <Card>
                    <CardBody>
                        <div className="row">
                            {organizationMenuItems.map(menu => {
                                if (userPermissions && userPermissions.length > 0 && userPermissions?.some(role => menu.permissions.includes(role))) {
                                    return (
                                        <div className="col-12 col-md-4">
                                            <Link to={menu.path} className="text-decoration-none menu-button">
                                      <span className="menu-icon-wrapper">
                                          <img alt="..." src={require(`../../../assets/img/mainPage/${menu.icon}`)}/>
                                      </span>
                                                <span className="menu-name">{menu.name}</span>
                                            </Link>
                                        </div>
                                    )
                                }
                            })}
                        </div>
                    </CardBody>
                </Card>
            </Col>
            <Col xs={12} className="mb-2">
                <AccessList/>
            </Col>
            <Col xs={12} className="mb-2">
                <AssessmentList/>
            </Col>
        </Row>
    )
}
export default MenuPage