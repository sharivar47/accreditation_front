import Str from "../../../dev/localization";
import MyModal from "../../../components/ui/MyModal";
import {useEffect, useRef, useState} from "react";
import UserPicker from "../../../components/feature/UserPicker";
import {Card, CardBody, CardHeader} from "reactstrap";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import MyErrorForm from "../../../components/form/MyErrorForm";
import * as Yup from "yup";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import Grid from "../../../components/grid/Grid";

const AddOrganizationUsers = () => {
    const [rows, setRows] = useState([]);
    const userPickerRef = useRef(null);
    const [selectedUser, setSelectedUser] = useState({});
    const validationObj = Yup.object().shape({
        userGuid: Yup.string().required(Str.requiredUser)
    })
    useEffect(() => {
        getOrgRelatedUsers()
    }, [])
    const columns = [
        {label: Str.firstNameLastName, value: row => row.fullName, display: "fullName"},
        {label: Str.orgType, value: row => row.orgTypeTitle, display: "orgTypeTitle"},
        {label: Str.role, value: row => row.roleTitle, display: "roleTitle"},
        {label: Str.status, value: row => (<div className={`toggle-container ${row.isActive ? 'active' : ''}`}>
                <button className={`toggle-button ${row.isActive ? 'active' : ''}`} onClick={() => handleToggle(row)}>
                    <div className="slider" />
                </button>
            </div>), display: ""},
    ]
    const handleToggle = async (row) => {
        const result = await Api.patch(ApiUrls.toggleUserInOrgByRole(row.organizationMemberId))
        if (result.success) {
            getOrgRelatedUsers()
            MyAlert.success(Str.successOperation)
        }

    }
    const save = async (model, {resetForm}) => {
        const result = await Api.post(ApiUrls.addOrgUser(), {
            userGuid: model.userGuid
        })
        if(result.success) {
            MyAlert.success(Str.addSuccessOrgUser)
            resetForm();
            setSelectedUser({});
            getOrgRelatedUsers()
        }
    }
    const getOrgRelatedUsers = async () => {
        const result = await Api.get(ApiUrls.getOrgUsers())
        if (result.success) {
            setRows(result.data)
        }
    }
    return (
        <Card>
            <CardHeader>
                <div className="d-flex justify-content-between card-header-custom"><span
                    className="text-header">{Str.addOrganizationUser}</span>
                </div>
            </CardHeader>
            <CardBody>
                <div className="row">
                    <div className="col-12 mb-3">
                        <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={{}}
                                onSubmit={save}>
                            {
                                (props) => {
                                    const {handleSubmit, resetForm, setFieldValue} = props;
                                    return (<form className="form-wrapper" onSubmit={(e) => {
                                        e.preventDefault()
                                        e.stopPropagation()
                                    }}>
                                        <div className="row mb-4">
                                            <div className="col-12 col-md-4 d-flex flex-column">
                                                <div>
                                                    <MyLabel htmlFor="userGuid" label={Str.selectUser} isRequired={true}/>
                                                    {Object.keys(selectedUser).length > 0 ? <span className="org-userName">{selectedUser.firstName + ' ' + selectedUser.lastName + ' (' + selectedUser.nationalCode + ')'}</span> : <i className="fa fa-plus-square font-icon text-primary" onClick={() => {
                                                        userPickerRef.current.openModal()
                                                    }}/>}
                                                </div>
                                                <MyErrorForm errorFor="userGuid" formik={props}/>
                                                <MyModal ref={userPickerRef} title={Str.selectUser} size="lg">
                                                    <UserPicker returnUser={(state) => {
                                                        setSelectedUser(state)
                                                        setFieldValue('userGuid', state.userGuid)
                                                        userPickerRef.current.closeModal()
                                                    }}/>
                                                </MyModal>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-12">
                                                <button className="btn btn-save" onClick={() => handleSubmit()}>{Str.save}
                                                </button>
                                                <button className="btn btn-cancel mx-1" onClick={() => {
                                                    resetForm()
                                                    setSelectedUser({})
                                                }}>{Str.newCase}</button>
                                            </div>
                                        </div>
                                    </form>)
                                }
                            }
                        </Formik>
                    </div>
                    <div className="col-12">
                        <Grid
                            expandableRow={false}
                            columns={columns}
                            withFooter={false}
                            rows={rows}
                            totalCount={0}
                            goToPage={(page) => console.log(page)}
                            getPageSize={(ps) => console.log(ps)}
                            checkable={false}
                            pageNumber = {1}
                            sorted={(state) => setRows(state)}
                            sort={{key: "fullName", direction: "asc"}}
                        />
                    </div>
                </div>
            </CardBody>
        </Card>)
}
export default AddOrganizationUsers