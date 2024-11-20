import React, {useEffect} from "react";

import {
  Collapse,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  UncontrolledDropdown,
  Navbar,
  NavLink,
  Nav,
  Container,
  NavbarToggler, NavItem,
} from "reactstrap";
import {useDispatch, useSelector} from "react-redux";
import {selectUserInfo, setToken, setUserInfo} from "../../dev/redux/userInfoSlice";
import useGetTokenInfo from "../../dev/hooks/useGetTokenInfo";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import Str from "../../dev/localization";
import {useNavigate} from "react-router-dom";
import DateObject from "react-date-object";
import Address from "../../dev/helpers/Address";

function AdminNavbar(props) {
  const [collapseOpen, setcollapseOpen] = React.useState(false);
  const dispatch = useDispatch();
  const tokenInfo = useGetTokenInfo();
  const navigate = useNavigate();
  const userInfo = useSelector(selectUserInfo)
  const toggleCollapse = () => {
    setcollapseOpen(!collapseOpen);
  };
  const logout = () => {
    dispatch(setToken(""))
  }
  useEffect(() => {
    getCurrentUserInfo()
  }, [])
const getCurrentUserInfo = async() => {
  const result = await Api.get(ApiUrls.getCurrentUserInfo());
  if (result.success) {
    dispatch(setUserInfo(result.data))
  }
}
const goToSelectRole = () => {
  const date = new DateObject();
  const formattedDate = date.format("MMM D YYYY hh:mmA");
  const id = tokenInfo.nameid;
  const url = `${Address.selectRoleInLogin()}?date=${encodeURIComponent(formattedDate)}&id=${id}`;
  navigate(url);
}
  return (
    <>
      <Navbar className="default-header"  expand="lg">
        <Container fluid>
          <div className="navbar-wrapper">
            <button onClick={props.toggleSidebar} type="button" className="toggle" id="toggle">
              <span></span>
            </button>
          </div>
          <NavbarToggler onClick={toggleCollapse}>
            <span className="navbar-toggler-bar navbar-kebab" />
            <span className="navbar-toggler-bar navbar-kebab" />
            <span className="navbar-toggler-bar navbar-kebab" />
          </NavbarToggler>
          <Collapse navbar isOpen={collapseOpen}>
            <Nav className="ml-auto pr-4">
              <NavItem className="w-100 menu-title ">
                {`(${Str.accreditationSite}) ${tokenInfo.UniversityTitle} ${tokenInfo.roleFarsi} ${tokenInfo.OrganizationTypeTitle} ${tokenInfo.OrganizationTitle}`}
              </NavItem>
            </Nav>
            <Nav className="mr-auto" navbar>
              <UncontrolledDropdown nav>
                <DropdownToggle
                  caret
                  nav
                  onClick={(e) => e.preventDefault()}
                >
                  <b className="caret d-none d-lg-block d-xl-block ml-1 color-dark ml-1"/>
                  <span className="username-navbar">{userInfo.firstName + ' ' + userInfo.lastName}</span>
                  <div className="photo">
                    <img alt="..." src={require("../../assets/img/user.png")} />
                  </div>
                </DropdownToggle>
                <DropdownMenu className="dropdown-navbar text-right" tag="ul">
                  <NavLink tag="li">
                    <DropdownItem className="nav-item font-weight-bold" onClick={logout}>{Str.logout}</DropdownItem>
                  </NavLink>
                  <NavLink tag="li">
                    <DropdownItem className="nav-item font-weight-bold" onClick={goToSelectRole}>{Str.selectRole}</DropdownItem>
                  </NavLink>
                </DropdownMenu>
              </UncontrolledDropdown>
            </Nav>
          </Collapse>
        </Container>
      </Navbar>
      {/*<div className="breadcrumb-container"><Breadcrumb/></div>*/}
    </>
  );
}

export default AdminNavbar;
