import {useState} from "react";
import * as Yup from "yup";
import {Card, CardBody, CardHeader, Collapse} from "reactstrap";
import Str from "../../../dev/localization";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import ReactSelect from "../../../components/form/ReactSelect";
import MyErrorForm from "../../../components/form/MyErrorForm";

const ChangeEvaluationFilter = ({getFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        OrgTypeGuid: Yup.string().nullable(),
    })
    const exportExcel = ()=> {}
    return (<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
            <span className="ml-auto font-weight-bold">{Str.filter}</span>
            <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody>
                <Formik enableReinitialize={true} validationSchema={validationObj}
                        initialValues={{}}
                        onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, resetForm} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container">
                            <div className="row mb-4">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="UnivaersityId" label={Str.university} isRequired={false}/>
                                    <ReactSelect name="UnivaersityId" formik={props} options={[]}/>
                                    <MyErrorForm errorFor="UnivaersityId" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <button onClick={() => handleSubmit()}
                                            className="btn btn-save mx-1">{Str.search}</button>
                                    <button onClick={() => {
                                        resetForm()
                                        getFilters({})
                                    }} className="btn btn-cancel">{Str.allThing}</button>
                                    <button onClick={() => exportExcel(props)}
                                            className="btn btn-download">{Str.getExcel}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Collapse>
    </Card>)
}
export default ChangeEvaluationFilter