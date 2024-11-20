import React from "react";


const MyCheckBox = ({name, className, formik, readonly = false, onChange = (checked) => {}}) => {
    const {setFieldValue, values} = formik;
    const value = values[name];
    const setChange = (e) => {
        setFieldValue(name, e.target.checked)
        onChange(e.target.checked)
    }
    return (<input type="checkbox" className="custom-checkbox mx-1" onChange={(e) => setChange(e)} name={name} checked={value} value={value}/>)
}
export default MyCheckBox
