import {useEffect, useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import MyTextInput from "../../../components/form/MyTextInput";
import MyErrorForm from "../../../components/form/MyErrorForm";
import Location from "../../../components/feature/Location";
import ReactSelect from "../../../components/form/ReactSelect";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";

const Filter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [roles, setRoles] = useState([]);
    useEffect(() => {
        getRoles()
    }, [])
    const getRoles = async () => {
        const result = await Api.get(ApiUrls.getOrganizationUserRoles());
        if (result.success) {
            setRoles([{value: result.data.roleId, label: result.data.roleDescription}])
        }
    }
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        fullName: Yup.string().nullable(),
        nationalCode: Yup.string().nullable(),
        RoleID: Yup.string().nullable(),
    })
    const handleReset = (props) => {
        props.resetForm();
        getFilters({})
    };
    return(
        <Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
          <span className="ml-auto font-weight-bold d-flex align-items-center filter-style"><i className="fa fa-filter px-1"/><span>{Str.filter}</span></span>
          <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody className="py-2">
                <Formik validationSchema={validationObj} initialValues={{fullName: "", RoleID: "", NationalCode: ""}} onSubmit={save}>
                    {(props) => {
                        const { handleSubmit} = props;
                        return(<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}>
                            <div className="row mb-2">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="RoleID" label={Str.role} isRequired={false}/>
                                    <ReactSelect name="RoleID" formik={props} options={roles}/>
                                    <MyErrorForm errorFor="RoleID" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="fullName" label={Str.firstName} isRequired={false}/>
                                    <MyTextInput name="fullName" formik={props}/>
                                    <MyErrorForm errorFor="fullName" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="NationalCode" label={Str.nationalCode} isRequired={false}/>
                                    <MyTextInput name="NationalCode" formik={props}/>
                                    <MyErrorForm errorFor="NationalCode" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <button onClick={() => handleSubmit()} className="btn btn-save mx-1">{Str.search}</button>
                                    <button onClick={() => handleReset(props)} className="btn btn-cancel">{Str.allThing}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Collapse>
    </Card>
    )
}
export default Filter