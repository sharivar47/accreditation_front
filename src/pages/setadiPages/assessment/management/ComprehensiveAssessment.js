import MyLabel from "../../../../components/form/MyLabel";
import Str from "../../../../dev/localization";
import MyErrorForm from "../../../../components/form/MyErrorForm";
import MyDatePicker from "../../../../components/form/MyDatePicker";
import MyModal from "../../../../components/ui/MyModal";
import SelectBaseAssessment from "./SelectBaseAssessment";
import {useRef} from "react";
import MyCheckBox from "../../../../components/form/MyCheckBox";
import {AssessmentType} from "../../../../dev/enums/AssessmentType";
import DateHelper from "../../../../dev/helpers/DateHelper";
import SearchUser from "../../../../components/feature/SearchUser";

const ComprehensiveAssessment = ({props, assessType, accreditationId, instituteId, selectedBaseAssessment, baseAssess, removeBaseAssessment}) => {
    const selectBaseAssessment = useRef(null);
    return(
      <>
          <div className="row p-2">
              <div className="col-12 col-md-4">
                  <MyLabel label={Str.supervisor} htmlFor="arzyabSarparastGuid" isRequired={true}/>
                  <SearchUser name="arzyabSarparastGuid" formik={props} selectUser={(state) => {
                      props.setFieldValue('arzyabSarparastGuid', state)
                  }}/>
                  <MyErrorForm formik={props} errorFor="arzyabSarparastGuid"/>
              </div>
              <div className="col-12 col-md-4">
                  <MyLabel htmlFor="fromDate" label={Str.assessmentStartDate}
                           isRequired={true}/>
                  <MyDatePicker formik={props} name="fromDate"/>
                  <MyErrorForm errorFor="fromDate" formik={props}/>
              </div>
              <div className="col-12 col-md-4">
                  <MyLabel htmlFor="toDate" label={Str.assessmentEndDate} isRequired={true}/>
                  <MyDatePicker formik={props} name="toDate"/>
                  <MyErrorForm errorFor="toDate" formik={props}/>
              </div>
          </div>
          <div className="row mb-1 p-2">
              <div className="col-12 d-flex flex-column">
                  <div className="d-flex ">
                      <MyLabel label={Str.selectBaseAssessment} htmlFor="accreditationInstanceGuid" isRequired={true}/>
                      {Object.keys(baseAssess).length > 0 ? <span className="text-success font-tiny">{`(${baseAssess.instanceTypeName} ${Str.doInDate} \u202B ${DateHelper.toJalali(baseAssess.dateTo)} \u202A(`}</span> : <span className="null-baseAssessment">({Str.withoutBaseAssessment})</span>}
                      <div>
                          <i className="text-primary fa fa-edit font-icon mr-1"
                             onClick={() => {
                                 selectBaseAssessment.current.openModal();
                             }}/>
                          {(Object.keys(baseAssess).length > 0) ? <i className="text-danger fa font-icon fa-times-square mr-1"
                                                                   onClick={() => {
                                                                       removeBaseAssessment()
                                                                   }}/> : ""}
                      </div>
                  </div>
                  <MyErrorForm errorFor="accreditationInstanceGuid" formik={props}/>
              </div>
              <MyModal title={Str.selectBaseAssessment} size="lg"
                       ref={selectBaseAssessment}>
                  <SelectBaseAssessment runSelect={(state) => {
                      selectBaseAssessment.current.closeModal();
                      selectedBaseAssessment(state)
                  }} assessType={assessType} instituteId={instituteId} accreditationId={accreditationId}/>
              </MyModal>
          </div>
      </>
  )
}
export default ComprehensiveAssessment