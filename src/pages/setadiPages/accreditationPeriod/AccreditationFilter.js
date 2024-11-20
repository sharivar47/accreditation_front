import {useEffect, useRef, useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import SelectOrgType from "../../../components/feature/SelectOrgType";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";

const AccreditationFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const tokenInfo = useGetTokenInfo()
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        Orgtype: Yup.string().nullable(),
    })

    const initialValue = {Orgtype: tokenInfo.OrgTypeGUID}
    return (<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
         <span className="ml-auto font-weight-bold d-flex align-items-center filter-style"><i className="fa fa-filter px-1"/><span>{Str.filter}</span></span>
         <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody className="pt-2">
                <Formik enableReinitialize={true} validationSchema={validationObj}
                        initialValues={initialValue}
                        onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, resetForm} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container py-0">
                            <div className="row">
                                <div className="col-12 col-md-3">
                                    <SelectOrgType name="Orgtype" formik={props}/>
                                </div>
                                <div className="col-12 col-md-9 d-flex justify-content-end align-items-center">
                                    <button onClick={() => handleSubmit()}
                                            className="btn btn-save mx-1">{Str.search}</button>
                                    <button onClick={() => {
                                        resetForm()
                                        getFilters({})
                                    }} className="btn btn-cancel">{Str.allThing}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Collapse>
    </Card>)
}
export default AccreditationFilter