import {useEffect, useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import MyTextInput from "../../../components/form/MyTextInput";
import MyErrorForm from "../../../components/form/MyErrorForm";

const Filter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        FirstName: Yup.string().nullable(),
        LastName: Yup.string().nullable(),
        NationalCode: Yup.string().nullable(),
        PhoneNumber: Yup.string().nullable(),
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
            <CardBody className="pt-2 pb-1">
                <Formik validationSchema={validationObj} initialValues={{FirstName: "", LastName: "", NationalCode: "", PhoneNumber: ""}} onSubmit={save}>
                    {(props) => {
                        const { handleSubmit} = props;
                        return(<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="pt-0">
                            <div className="row mb-0">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="FirstName" label={Str.firstName} isRequired={false}/>
                                    <MyTextInput placeholder={Str.firstName} name="FirstName" formik={props}/>
                                    <MyErrorForm errorFor="FirstName" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="LastName" label={Str.lastName} isRequired={false}/>
                                    <MyTextInput placeholder={Str.lastName} name="LastName" formik={props}/>
                                    <MyErrorForm errorFor="LastName" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="NationalCode" label={Str.nationalCode} isRequired={false}/>
                                    <MyTextInput placeholder={Str.nationalCode} name="NationalCode" formik={props}/>
                                    <MyErrorForm errorFor="NationalCode" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="PhoneNumber" label={Str.mobileNumber} isRequired={false}/>
                                    <MyTextInput placeholder={Str.mobileNumber} name="PhoneNumber" formik={props}/>
                                    <MyErrorForm errorFor="PhoneNumber" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12 col-md-6 d-flex">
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