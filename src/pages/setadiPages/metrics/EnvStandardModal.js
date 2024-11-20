import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyCheckBoxGroup from "../../../components/form/MyCheckBoxGroup";
import {useEffect, useState} from "react";
import * as Yup from "yup";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";

const EnvStandardModal = ({metric}) => {
  const [init, setInit] = useState({environmentStandardsGuids: []});
  const [envStandards, setEnvStandards] = useState([])
    const validationObj = Yup.object().shape({
        environmentStandardsGuids: Yup.array()
            .min(1, Str.atLeastOneRequired)
            .of(Yup.string().required()),
    });
  useEffect(() => {
      getEnvStandards()
  }, [])
    useEffect(() => {
        getMetricEnvStandards()
    }, [envStandards])
    const getMetricEnvStandards = async () => {
      const result = await Api.get(ApiUrls.getMetricEnvStandards(metric.guid))
        if (result.success) {
            const envIds = result.data.value.map(item => item.guid)
            setInit({environmentStandardsGuids: envIds})
        }
    }
  const getEnvStandards = async () => {
   const result = await Api.get(ApiUrls.getEnvStandards(metric.etebarDorehGuid))
      if (result.success) {
          const envStandardList = result.data.value.filter(item => !item.isDeleted).map(item => {
              return {label: item.title, value: item.guid}
          })
          setEnvStandards(envStandardList)
      }
  }
  const save = async (model) => {
   const result = await Api.post(ApiUrls.saveMetricEnvStandard(), {...model, sanjehGuid: metric.guid})
      if (result.success) {
          MyAlert.success(Str.addSuccessMetricEnv)
      }
  }
  return(
      <div className="row">
        <div className="col-12 mb-4">
          <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
                  onSubmit={save}>
            {
              (props) => {
                const {handleSubmit, resetForm, values} = props;
                return (
                    <div className="form-wrapper">
                      <div className="row">
                        <div className="col-12">
                          <MyLabel label={Str.envStandards} htmlFor="environmentStandardsGuids" isRequired={true}/>
                          <MyCheckBoxGroup formik={props} options={envStandards} name="environmentStandardsGuids"/>
                          <MyErrorForm formik={props} errorFor="environmentStandardsGuids"/>
                        </div>
                      </div>
                      <div className="col-12">
                        <button className="btn btn-save"
                                onClick={() => handleSubmit()}>{Str.save}
                        </button>
                      </div>
                    </div>
                )
              }
            }
          </Formik>
        </div>
      </div>
  )
}
export default EnvStandardModal