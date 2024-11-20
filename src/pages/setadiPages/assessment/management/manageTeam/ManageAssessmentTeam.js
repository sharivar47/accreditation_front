import Grid from "../../../../../components/grid/Grid";
import Str from "../../../../../dev/localization";
import MyTooltip from "../../../../../components/ui/MyTooltip";
import {useEffect, useState} from "react";
import Api from "../../../../../dev/service/Api";
import ApiUrls from "../../../../../dev/service/ApiUrls";
import MyLabel from "../../../../../components/form/MyLabel";
import MyTextInput from "../../../../../components/form/MyTextInput";
import MyErrorForm from "../../../../../components/form/MyErrorForm";
import {Formik} from "formik";
import * as Yup from "yup";
import MyCheckBox from "../../../../../components/form/MyCheckBox";
import MyCheckBoxGroup from "../../../../../components/form/MyCheckBoxGroup";
import {MyAlert} from "../../../../../components/ui/MyAlert";
import {EvaluatorRoleId} from "../../../../../dev/enums/AssessmentType";
import SearchUser from "../../../../../components/feature/SearchUser";
import Confirm from "../../../../../dev/helpers/Confirm";
import PackageBox from "./PackageBox";
import {MyRadioButton} from "../../../../../components/form/MyRadioButton";

const ManageAssessmentTeam = ({selectedAssessment, accreditationId, refreshTable}) => {
    const [rows, setRows] = useState([]);
    const [selectedPackage, setSelectedPackage] = useState([])
    const [assessmentRoutes, setAssessmentRoutes] = useState([])
    const [init, setInit] = useState({teamId: "", arzyabRoleId: "", fieldIds: [], arzyabUserGuid: ""})
    const columns = [
        {label: Str.evaluator, value: row => row.arzyabName, display: "arzyabName"},
        {label: Str.nationalCode, value: row => row.nationalCode, display: "nationalCode"},
        {label: Str.mobileNumber, value: row => row.mobileNo, display: "mobileNo"},
        {label: Str.role, value: row => row.roleName, display: "roleName"},
        {label: Str.assignedRoutes, value: row => row.fieldDtos.length > 0 ? row.fieldDtos.map(field => field.name).join(",") : "--", display: "fieldIds"},
        {label: Str.edit, value: row => (<MyTooltip content={Str.edit}><i style={{fontSize: "17px"}} className="fa fa-edit text-success cursor-pointer" onClick={() => {
            setInit({teamId: row.guid, arzyabRoleId: row.roleId, fieldIds: row.fieldIds, arzyabUserGuid: row.arzyabName + " (" + row.nationalCode + ")"})
                setSelectedPackage(row.fieldIds)
            }}/></MyTooltip>), display: "edit"},
        {label: Str.delete, value: row => (<MyTooltip content={Str.delete}><i style={{fontSize: "17px"}} className="fa fa-trash text-danger cursor-pointer" onClick={() => deleteEvaluator(row.guid)}/></MyTooltip>), display: "delete"}
    ]
    useEffect(() => {
        getAssessmentRoutes()
        getAssessmentTeam()
    }, [])
    const deleteEvaluator =  (id) => {
        Confirm.showConfirm(Str.deleteEvaluator, Str.sureDeleteEvaluator, async () => {
            const result = await Api.delete(ApiUrls.deleteEvaluator(id))
            if (result.success) {
                MyAlert.success(Str.deleteSuccessEvaluator)
                getAssessmentTeam()
                getAssessmentRoutes()
                setInit({teamId: "", arzyabRoleId: "", fieldIds: [], arzyabUserGuid: ""})
            }
        })
    }
    console.log(init)
    const getAssessmentTeam = async () => {
     const result = await Api.get(ApiUrls.getAssessmentTeam(ApiUrls.query({ accreditationalInstaneGuid: selectedAssessment.guid})))
     if (result.success) {
         setRows(result.data)
     }
    }
    const validationObj = Yup.object().shape({
        arzyabUserGuid: Yup.string().required(Str.requiredField),
        arzyabRoleId: Yup.string().required(Str.requiredField),
        fieldIds: Yup.array()
            .of(Yup.string())
            .when('arzyabRoleId', {
                is: (value) => {
                    return value != EvaluatorRoleId.seniorEvaluator
                },
                then: schema => {
                    return schema.min(1, Str.atLeastOneRequired);
                },
                otherwise: schema => {
                    return schema;
                }
            })
    });
    const getAssessmentRoutes = async() => {
       const result = await Api.get(ApiUrls.getAssessmentRoutes(ApiUrls.query({etebardorehGuid: accreditationId, accreditationalInstaneGuid: selectedAssessment.guid})))
       if (result.success) {
           const routeList = result.data.map(item => {
               return {value: item.guid, label: item.name, disable: item.isUsed}
           })
           setAssessmentRoutes(routeList)
       }
    }
    const save = async (model, { setFieldValue}) => {
        if (model.arzyabRoleId == EvaluatorRoleId.seniorEvaluator) {
           model.fieldIds = [];
        }
        if (model.teamId) {
          const result = await Api.put(ApiUrls.editAssessmentTeam(model.teamId), {
              arzyabRoleId: Number(model.arzyabRoleId),
              fieldIds: model.fieldIds})
          if (result.success) {
              setFieldValue('arzyabUserGuid', "")
              setFieldValue('fieldIds', [])
              setFieldValue('arzyabRoleId', "")
              setFieldValue('teamId', "")
              setInit({teamId: "", arzyabRoleId: "", fieldIds: [], arzyabUserGuid: ""})
              getAssessmentTeam()
              refreshTable()
              setSelectedPackage([])
              getAssessmentRoutes()
              MyAlert.success(Str.editSuccess)
          }
        } else {
            const result = await Api.post(ApiUrls.addAssessmentTeam(), {
                arzyabRoleId: Number(model.arzyabRoleId),
                etebarDorehGuid: accreditationId,
                accreditationInstanceGuid: selectedAssessment.guid,
                fieldIds: model.fieldIds,
                arzyabUserGuid: model.arzyabUserGuid
            })
            if (result.success) {
                setFieldValue('arzyabUserGuid', "")
                setFieldValue('fieldIds', [])
                setFieldValue('arzyabRoleId', "")
                setFieldValue('teamId', "")
                setInit({teamId: "", arzyabRoleId: "", fieldIds: [], arzyabUserGuid: ""})
                getAssessmentTeam()
                refreshTable()
                setSelectedPackage([])
                getAssessmentRoutes()
                MyAlert.success(Str.addSuccessEvaluator)
            }
        }
    }
  return(
      <div className="row">
          <div className="col-12 mb-4">
              <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
                      onSubmit={save}>
                  {
                      (props) => {
                          const {handleSubmit, resetForm, values,setFieldValue, errors} = props;
                          return (
                              <div className="form-wrapper border-dashed-green">
                                  <div className="row mb-2">
                                      <div className="col-12 col-md-3">
                                          <MyLabel label={Str.evaluator} htmlFor="arzyabUserGuid" isRequired={true}/>
                                          {values.teamId && values.teamId !== "" ? <MyTextInput formik={props} readonly={true} name="arzyabUserGuid"/>
                                              :<SearchUser name="arzyabUserGuid" formik={props} selectUser={(state) => {
                                              setFieldValue('arzyabUserGuid', state)
                                          }}/>}
                                          <MyErrorForm formik={props} errorFor="arzyabUserGuid"/>
                                      </div>
                                      <div className="col-auto col-12 col-md-4">
                                          <MyLabel label={Str.role} htmlFor="arzyabRoleId" isRequired={true}/>
                                          <MyRadioButton options={[{label: Str.seniorEvaluator, value: EvaluatorRoleId.seniorEvaluator}, {label: Str.evaluator, value: EvaluatorRoleId.evaluator}, {label: Str.supervisor, value: EvaluatorRoleId.supervisor}]} formik={props} name="arzyabRoleId"/>
                                          <MyErrorForm formik={props} errorFor="arzyabRoleId"/>
                                      </div>
                                      <div className="col-auto col-12 col-md-5">
                                      {values.arzyabRoleId != EvaluatorRoleId.seniorEvaluator ? <>
                                          <MyLabel label={Str.assessmentRoutes} htmlFor="fieldIds" isRequired={true}/>
                                          <PackageBox formik={props} options={assessmentRoutes} name="fieldIds" selectedPackage={selectedPackage}/>
                                          <MyErrorForm formik={props} errorFor="fieldIds"/>
                                      </> : ""

                                      }</div>
                                  </div>
                                 <div className="row">
                                     <div className="col-12">
                                         <button className="btn btn-save"
                                                 onClick={() => handleSubmit()}>{Str.save}
                                         </button>
                                         <button className="btn btn-cancel mx-1" onClick={() => {
                                             resetForm()
                                             setInit({teamId: "", arzyabRoleId: "", fieldIds: [], arzyabUserGuid: ""})
                                             setSelectedPackage([])
                                             getAssessmentRoutes()
                                         }}>{Str.newCase}</button>
                                     </div>
                                 </div>
                              </div>
                          )
                      }
                  }
              </Formik>
          </div>
          <div className="col-12">
              <Grid
                  withFooter={false}
                  expandableRow={false}
                  columns={columns}
                  rows={rows}
                  totalCount={0}
                  goToPage={(page) => console.log(page)}
                  getPageSize={(ps) => console.log(ps)}
                  checkable={false}
                  pageNumber={1}
                  sorted={(state) => setRows(state)}
                  sort={{key: "arzyabName", direction: "asc"}}
              />
          </div>
      </div>
  )
}
export default ManageAssessmentTeam