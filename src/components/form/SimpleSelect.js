import Select from "react-select";
import Str from "../../dev/localization";

const SimpleSelect = ({withAll = true, placeholder = "انتخاب...", className= "", name, options, value, searchable = true, isMulti = false, changeItem = (selectedItem) => {}}) => {

    const change = (selected) => {
        changeItem(selected.value)
    }
    if (withAll) {
        options = [{label: Str.all, value: ""}, ...options]
    }
    return(
       <Select
           className={className}
           name={name}
           isMulti={isMulti}
           placeholder={placeholder}
           onChange={(selected) => {
               change(selected)
           }}
           noOptionsMessage={() => 'موردی نیست'}
           options={options}
           isSearchable={searchable}
           value={options.find(option => option.value === value)}
       />
   )
}
export default SimpleSelect