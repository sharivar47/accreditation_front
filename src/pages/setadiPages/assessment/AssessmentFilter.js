import {useEffect, useRef, useState} from "react";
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
import SelectOrgType from "../../../components/feature/SelectOrgType";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";

const AssessmentFilter = ({getFilters}) => {
    const tokenInfo = useGetTokenInfo()
    const [isOpen, setIsOpen] = useState(false);
    const [fields, setFields] = useState([]);
    const [selectedInstituteType, setSelectedInstitute] = useState(tokenInfo.OrgTypeGUID)
    const [university, setUniversity] = useState([]);
    useEffect(() => {
        getUniversity()
    }, [])
    useEffect(() => {
        if (selectedInstituteType) {
            getTendency()
        }
    }, [
        selectedInstituteType
    ])
    const toggle = () => {
        setIsOpen(!isOpen)
    }
    const save = (model) => {
        getFilters(model)
    }
    const validationObj = Yup.object().shape({
        OrgTypeGuid: Yup.string().nullable(),
        OrgGerayeshGuid: Yup.string().nullable(),
        OstanId: Yup.string().nullable(),
        ShahrestanId: Yup.string().nullable(),
        BakhshLocationId: Yup.string().nullable(),
        ShahrId: Yup.string().nullable(),
        UnivaersityId: Yup.string().nullable(),
        OrganizationName: Yup.string().nullable(),
    })

    const getUniversity = async () => {
      const result = await Api.get(ApiUrls.getAllUniversity())
        if (result.success) {
            const universityList = result.data.map(item => {
                return {value: item.id, label: item.title}
            })
            setUniversity(universityList)
        }
    }

    const getTendency = async () => {
       const result = await Api.get(ApiUrls.getTendenciesOfOrgType(ApiUrls.query({orgTypeGuid: selectedInstituteType})))
      if (result.success) {
          const tendencyList = result.data.value.map(item => {
              return {label: item.title, value: item.guid}
          })
          setFields(tendencyList)
      }
    }
    const exportExcel = ()=> {}
    const initialValue = {ShahrId: "", UnivaersityId: "", OrganizationName: "", BakhshLocationId: "", ShahrestanId: "", OstanId: "", OrgGerayeshGuid: "", OrgTypeGuid: tokenInfo.OrgTypeGUID}
    return (<Card>
        <CardHeader>
        <span className="d-flex pb-2" onClick={toggle}>
         <span className="ml-auto font-weight-bold d-flex align-items-center filter-style"><i className="fa fa-filter px-1"/><span>{Str.filter}</span></span>
          <i className="fa fa-caret-down" aria-hidden="true"></i>
        </span>
        </CardHeader>
        <Collapse isOpen={isOpen}>
            <CardBody>
                <Formik enableReinitialize={true} validationSchema={validationObj}
                        initialValues={initialValue}
                        onSubmit={save}>
                    {(props) => {
                        const {handleSubmit, resetForm} = props;
                        return (<form onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }} className="search-form-container pt-0">
                            <Location formik={props}/>
                            <div className="row mb-2">
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="UnivaersityId" label={Str.university} isRequired={false}/>
                                    <ReactSelect searchable={true} name="UnivaersityId" formik={props} options={university}/>
                                    <MyErrorForm errorFor="UnivaersityId" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <SelectOrgType changeOrgType={(value) => setSelectedInstitute(value)} formik={props} name="OrgTypeGuid"/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrgGerayeshGuid" label={Str.tendency} isRequired={false}/>
                                    <ReactSelect searchable={true} name="OrgGerayeshGuid" formik={props} options={fields}/>
                                    <MyErrorForm errorFor="OrgGerayeshGuid" formik={props}/>
                                </div>
                                <div className="col-12 col-md-3">
                                    <MyLabel htmlFor="OrganizationName" label={Str.instituteName} isRequired={false}/>
                                    <MyTextInput name="OrganizationName" formik={props}/>
                                    <MyErrorForm errorFor="OrganizationName" formik={props}/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <button onClick={() => handleSubmit()}
                                            className="btn btn-save mx-1">{Str.search}</button>
                                    <button onClick={() => {
                                        resetForm()
                                        getFilters({})
                                    }}
                                            className="btn btn-cancel">{Str.allThing}</button>
                                    <button onClick={() => exportExcel(props)}
                                            className="btn btn-download">{Str.reportAssessmentStatus}</button>
                                </div>
                            </div>
                        </form>)
                    }}
                </Formik>
            </CardBody>
        </Collapse>
    </Card>)
}
export default AssessmentFilter