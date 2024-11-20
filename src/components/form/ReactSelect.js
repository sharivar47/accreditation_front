import Select from "react-select";
import Str from "../../dev/localization";
import {useEffect} from "react";

const ReactSelect = ({name, formik, withAll = true, options, searchable = true,
                         isMulti = false,
                         changeItem = (selectedItem) => {}
                     }) => {

    const {setFieldValue, values} = formik;
    const change = (selected) => {
        setFieldValue(name, selected.value)
        changeItem(selected.value)
    }
    const value = values[name]
    if (withAll) {
        options = [{label: Str.all, value: ""}, ...options]
    }

    return (
        <Select
            name={name}
            isMulti={isMulti}
            placeholder="انتخاب..."
            onChange={(selected) => {
                change(selected)
            }}
            noOptionsMessage={() => 'موردی نیست'}
            menuPlacement="auto"
            menuPortalTarget={document.body}
            styles={{
                menuPortal: base => ({...base, zIndex: 999}),
                menu: base => ({
                    ...base,
                    position: 'absolute',
                    zIndex: 999,
                }),
            }}
            options={options}
            isSearchable={searchable}
            value={options && options.length > 0 && value !== "" ? options.find(option => option.value === value) : null}
        />
    );
}
export default ReactSelect