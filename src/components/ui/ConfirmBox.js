import React from "react";
import Str from "../../dev/localization";

const ConfirmBox = (props) => {
    return(
        <div>
            <div className="confirm-alert-title">{props.title}</div>
            <div className="confirm-alert-container">
                <div className="my-3">{props.body}</div>
                <div className="text-center"><span className="btn btn-info" onClick={() => {
                    props.confirmAction()
                    props.onClose()
                }}>{Str.yes}</span><span className="btn btn-danger" onClick={() => props.onClose()}>{Str.no}</span></div>
            </div>
        </div>
    )
}

export default ConfirmBox