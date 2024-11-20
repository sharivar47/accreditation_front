import {Card, CardBody, Col, Row} from "reactstrap";
import {Link} from "react-router-dom";
import AccessList from "./AccessList";
import React from "react";
import setadiMenuItems from "./SetadiMenuItems";
import useGetPermissions from "../../../dev/hooks/useGetPermissions";

const MainPage = () => {
    const userPermissions  = useGetPermissions()
  return(
      <Row>
          <Col xs={12} className="mb-2">
              <Card>
                  <CardBody>
                      <div className="d-flex align-items-center justify-content-center">
                          <div className="row w-100">
                              {setadiMenuItems.map(menu => {
                                  if (userPermissions && userPermissions.length > 0 && userPermissions?.some(role => menu.permissions.includes(role))) {
                                      return (
                                          <div className="col-12 col-md-3">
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
export default MainPage