import React from "react";

const MyNumberInput = ({className = "", name, formik, readonly = false, changeValue = (value) => {}}) => {
    const {setFieldValue, values, errors} = formik;
    const value = values[name];
    const error = errors[name];
    return (<input readOnly={readonly} name={name} type="number" className={`form-control ${error !== "" ? "" : "error"} ${className}`} value={value} onChange={(event) => {
        setFieldValue(name, event.currentTarget.value);
        changeValue(event.currentTarget.value)
    }} />)

}
export default MyNumberInput