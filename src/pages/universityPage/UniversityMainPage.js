import {Card, CardBody} from "reactstrap";
import {Link} from "react-router-dom";
import Address from "../../dev/helpers/Address";
import Str from "../../dev/localization";
import React from "react";
import useGetPermissions from "../../dev/hooks/useGetPermissions";
import setadiMenuItems from "../setadiPages/mainPage/SetadiMenuItems";
import universityMenuItems from "./UniversityMenuItems";

const UniversityMainPage = () => {
    const userPermissions  = useGetPermissions()
    return(
        <Card>
            <CardBody>
                <div className="d-flex align-items-center justify-content-center">
                    <div className="row">
                        {universityMenuItems.map(menu => {
                            if (userPermissions && userPermissions.length > 0 && userPermissions?.some(role => menu.permissions.includes(role))) {
                                return (
                                    <div className="col-12 col-md-4">
                                        <Link to={menu.path} className="text-decoration-none menu-button">
                                      <span className="menu-icon-wrapper">
                                          <img alt="..." src={require(`../../assets/img/mainPage/${menu.icon}`)}/>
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
    )
}
export default UniversityMainPage