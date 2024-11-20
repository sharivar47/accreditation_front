import Str from "../../dev/localization";
import React, {useEffect, useState} from "react";
import SimpleSelect from "../form/SimpleSelect";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";

const Location = ({formik}) => {
    const {setFieldValue, values} = formik;
    const [states, setStates] = useState([]);
    const [towns, setTowns] = useState([]);
    const [parts, setParts] = useState([]);
    const [cities, setCities] = useState([]);
    useEffect(() => {
        getStates()
    }, [])

    useEffect(() => {
        getTowns()
        setFieldValue("BakhshLocationId", "");
        setFieldValue("ShahrestanId", "");
        setFieldValue("ShahrId", "");
    }, [values["OstanId"]])
    useEffect(() => {
        getParts()
        setFieldValue("BakhshLocationId", "");
        setFieldValue("ShahrId", "");
    }, [values["ShahrestanId"]]);
    useEffect(() => {
        getCities()
        setFieldValue("ShahrId", "");
    }, [values["BakhshLocationId"]]);
    const getStates = async () => {
        const result = await Api.get(ApiUrls.getStates())
        if (result.success) {
            const stateList = result.data.value.map(item => {
                return {value: item.id, label: item.title}
            })
            setStates(stateList)
        }
    }
    const getTowns = async () => {
        if (values["OstanId"] && values["OstanId"] !== "") {
            const result = await Api.get(ApiUrls.getTowns(values["OstanId"]))
            if (result.success) {
                const townList = result.data.value.map(item => {
                    return {label: item.title, value: item.id}
                })
                setTowns(townList)
            }
        }
    }
    const getParts = async () => {
        if (values["ShahrestanId"] && values["ShahrestanId"] !== "") {
            const result = await Api.get(ApiUrls.getParts(values["ShahrestanId"]))
            if (result.success) {
                const partList = result.data.value.map(item => {
                    return {label: item.title, value: item.id}
                })
                setParts(partList)
            }
        }
    }
    const getCities = async () => {
        if (values["BakhshLocationId"] && values["BakhshLocationId"] !== "") {
          const result = await Api.get(ApiUrls.getCities(values["BakhshLocationId"]))
            if (result.success) {
                const cityList = result.data.value.map(item => {
                    return {label: item.title, value: item.id}
                })
               setCities(cityList)
            }
        }
    }
    return (
        <div className="row mb-2">
            <div className="col-12 col-md-3">
                <label className="mb-1 label-font" htmlFor="OstanId">{Str.state}</label>
                <SimpleSelect searchable={true} name="OstanId" options={states} value={values["OstanId"]} changeItem={(state) => {
                    setFieldValue("OstanId", state);
                }}/>
            </div>
            <div className="col-12 col-md-3">
                <label className="mb-1 label-font" htmlFor="town">{Str.town}</label>
                <SimpleSelect searchable={true} name="ShahrestanId" options={towns} value={values["ShahrestanId"]} changeItem={(state) => {
                    setFieldValue("ShahrestanId", state);
                }}/>
            </div>
            <div className="col-12 col-md-3">
                <label className="mb-1 label-font" htmlFor="BakhshLocationId">{Str.part}</label>
                <SimpleSelect searchable={true} name="BakhshLocationId" options={parts} value={values["BakhshLocationId"]} changeItem={(state) => {
                    setFieldValue("BakhshLocationId", state);
                }}/>
            </div>
            <div className="col-12 col-md-3">
                <label className="mb-1 label-font" htmlFor="ShahrId">{Str.city}</label>
                <SimpleSelect searchable={true} name="ShahrId" options={cities} value={values["ShahrId"]} changeItem={(state) => {
                    setFieldValue("ShahrId", state);
                }}/>
            </div>
        </div>
    )
}
export default Location