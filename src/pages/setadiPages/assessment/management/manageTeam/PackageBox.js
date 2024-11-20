import React from "react";

const PackageBox = ({formik, options, name, selectedPackage}) => {
    const {setFieldValue, values} = formik
    const onChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setFieldValue(name, [...values[name], value]);
        } else {
            setFieldValue(name, values[name].filter((item) => item !== value));
        }
    }
    return(
        <div className="radio d-flex flex-wrap">
            {
                options.map(item => (
                    <div className="p-2 d-flex">
                        <input
                            type="checkbox"
                            value={item.value}
                            onChange={onChange}
                            name={name}
                            disabled={selectedPackage.includes(item.value) ? false : item?.disable}
                            checked={values[name] && values[name].length > 0 ? values[name].includes(item.value) : false}
                            className="mx-1"
                        />
                        <label className="label-font" htmlFor={item.value}>
                            {item.label}
                        </label>
                    </div>
                ))
            }
        </div>
    )
}
export default PackageBox