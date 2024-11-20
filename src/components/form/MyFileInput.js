import React, {useRef} from "react";
import {Link} from "react-router-dom";
import Str from "../../dev/localization";


const MyFileInput = ({name, formik, onChange = () => {}}) => {
    const {setFieldValue, values} = formik;
    const value = values[name];
    const inputRef = useRef(null);
    const handleClick = () => {
        inputRef.current.click();
    }
    return (
        <div>
            <button className="custom-file-upload" onClick={handleClick}>
                <span className="file-upload-container"><i className="fa fa-file-upload upload-icon"/></span>
                <span className="upload-text">{Str.upload}</span>
            </button>
            <input id={name} ref={inputRef} className="d-none" type="file" name={name} onChange={(event) => {
                setFieldValue(name, event.currentTarget.files[0]);
                onChange(event.currentTarget.files[0])
            }} />
            {/*<span className="image-name">{value?.name}</span>*/}
        </div>
    )
}
export default MyFileInput
