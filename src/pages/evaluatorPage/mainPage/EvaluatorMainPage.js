import {Card, CardBody, Col, Row} from "reactstrap";
import {Link} from "react-router-dom";
import Str from "../../../dev/localization";
import Address from "../../../dev/helpers/Address";
import AccessList from "./AccessList";
import organizationMenuItems from "../../organizationPages/mainPage/OrganizationMenuItems";
import React from "react";
import evaluatorMenuItems from "./EvaluatorMenuItems";
import useGetPermissions from "../../../dev/hooks/useGetPermissions";

const EvaluatorMainPage = () => {
    const userPermissions  = useGetPermissions()

    return(
      <Row>
          <Col xs={12} className="mb-2">
              <Card>
                  <CardBody>
                          <div className="row">
                              {evaluatorMenuItems.map(menu => {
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
      </Row>
  )
}
export default EvaluatorMainPage