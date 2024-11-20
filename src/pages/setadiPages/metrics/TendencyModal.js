import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import MyCheckBoxGroup from "../../../components/form/MyCheckBoxGroup";
import MyErrorForm from "../../../components/form/MyErrorForm";
import {useEffect, useState} from "react";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import * as Yup from "yup";

const TendencyModal = ({metric}) => {
const [init, setInit] = useState({orgGerayeshGuids: []})
    const [tendencies, setTendencies] = useState([])
    const validationObj = Yup.object().shape({
        orgGerayeshGuids: Yup.array()
            .min(1, Str.atLeastOneRequired)
            .of(Yup.string().required()),
    });
    useEffect(() => {
        getTendencies()
    }, [])
    useEffect(() => {
        getTendenciesInMetric()
    }, [metric.guid])
    const getTendenciesInMetric = async() => {
        const result = await Api.get(ApiUrls.getTendencyInMetric(metric.guid))
        if (result.success) {
           const tendencyIds = result.data.value.map(item => item.guid)
            setInit({orgGerayeshGuids: tendencyIds})
        }
    }
    const getTendencies = async()=> {
     const result = await Api.get(ApiUrls.getTendenciesOfOrgType(ApiUrls.query({orgTypeGuid: metric.orgTypeGuid})))
        if (result.success) {
            const tendencyList = result.data.value.map(item => {
                return {label: item.title, value: item.guid}
            })
            setTendencies(tendencyList)
        }
    }
    const save = async (model)=> {
    const result = await Api.post(ApiUrls.addMetricNa(), {orgGerayeshGuids: model.orgGerayeshGuids, sanjehGuid: metric.guid})
        if (result.success) {
            MyAlert.success(Str.addSuccessTendency)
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
                                            <MyLabel label={Str.tendencies} htmlFor="orgGerayeshGuids" isRequired={true}/>
                                            <MyCheckBoxGroup formik={props} options={tendencies} name="orgGerayeshGuids"/>
                                            <MyErrorForm formik={props} errorFor="orgGerayeshGuids"/>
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
export default TendencyModal