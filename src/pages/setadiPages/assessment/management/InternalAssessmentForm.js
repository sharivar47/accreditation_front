import MyLabel from "../../../../components/form/MyLabel";
import Str from "../../../../dev/localization";
import MyErrorForm from "../../../../components/form/MyErrorForm";
import MyDatePicker from "../../../../components/form/MyDatePicker";

const InternalAssessmentForm = ({props}) => {
  return(
      <>
          <div className="row mb-3 p-3">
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
      </>
  )
}
export default InternalAssessmentForm