import Grid from "../grid/Grid";
import {useEffect, useState} from "react";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import Str from "../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../form/MyLabel";
import MyTextInput from "../form/MyTextInput";
import MyErrorForm from "../form/MyErrorForm";
import * as Yup from "yup";

const UserPicker = ({returnUser = () => {}}) => {
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const [filters, setFilters] = useState({});
    const columns = [
        {label: Str.name, value: row => row.firstName + ' ' + row.lastName, display: "firstName"},
        {label: Str.nationalCode, value: row => row.nationalCode, display: "nationalCode"},
        {label: Str.status, value: row => <span className={`font-weight-bold ${row.isDelete ? "text-danger" : "text-success"}`}>{row.isDelete ? Str.deActive : Str.active}</span>},
        {label: Str.select, value: row => <i className="fa fa-circle text-primary cursor-pointer font-icon fa-2x" onClick={() => {
            returnUser(row)
            }}/>}
    ]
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
    const handleReset = (props) => {
        props.resetForm();
        setFilters({})
    };
    const validationObj = Yup.object().shape({
        FirstName: Yup.string().nullable(),
        LastName: Yup.string().nullable(),
        NationalCode: Yup.string().nullable(),
        PhoneNumber: Yup.string().nullable(),
    })
    const applyFilter = (model) => {
        setFilters(model)
    }
    return(
        <div className="row">
            <div className="col-12 mb-3">
                <Formik validationSchema={validationObj} initialValues={{FirstName: "", LastName: "", NationalCode: "", PhoneNumber: ""}} onSubmit={applyFilter}>
                    {(props) => {
                        const { handleSubmit} = props;
                        return(<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="p-2 form-wrapper ">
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
            </div>
            <div className="col-12">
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
            </div>
        </div>
    )
}
export default UserPicker