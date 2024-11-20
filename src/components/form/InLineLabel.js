const InLineLabel = ({htmlFor, label, isRequired}) => {
    return (<label className="mb-1 label-font px-1 d-flex align-items-center" htmlFor={htmlFor}>{label}{isRequired ? <i className="text-danger px-1">*</i> : ""}</label>)
}
export default InLineLabel