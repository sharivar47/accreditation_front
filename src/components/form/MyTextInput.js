import React from "react";


const MyTextInput = ({className = "", name, placeholder, formik, readonly = false, changeValue = (value) => {}}) => {
    const {setFieldValue, values, errors} = formik;
    const value = values[name];
    const error = errors[name];
    return (<input readOnly={readonly} name={name} type="text" autoComplete="off" placeholder={placeholder} className={`form-control ${error !== "" ? "" : "error"} ${className}`} value={value} onChange={(event) => {
        setFieldValue(name, event.currentTarget.value);
        changeValue(event.currentTarget.value)
    }} />)
}
export default MyTextInput
