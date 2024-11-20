import React from "react";

export const MyRadioButton = ({formik, options, name, direction = 'row', changeItem = (state) => {}}) => {
  const {setFieldValue, values} = formik
  const value = values[name]
  const onChange = (e) => {
    changeItem(e.target.value)
    setFieldValue(name, e.target.value)
  }
  return(
    <div className={`radio flex-wrap d-flex ${direction !== "row" ? "flex-column" : "" }`}>
      {
        options.map(item => (
         <div className="px-2 d-flex">
           <input
             type="radio"
             id={`${name}-${item.value}`}
             value={item.value}
             onChange={onChange}
             name={name}
             className="mx-1"
             checked={value == item.value}
           />
           <label htmlFor={`${name}-${item.value}`}>
             {item.label}
           </label>
         </div>
        ))
      }
    </div>
  )
}
