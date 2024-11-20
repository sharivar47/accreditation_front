import Str from "../../../../dev/localization";
import React, {useRef, useState} from "react";
import Api from "../../../../dev/service/Api";
import ApiUrls from "../../../../dev/service/ApiUrls";
import Grid from "../../../../components/grid/Grid";
import {MyAlert} from "../../../../components/ui/MyAlert";
import {AssessmentType} from "../../../../dev/enums/AssessmentType";

const UploadExcelModal = ({
                              evArField, afterUpload = () => {
    }
                          }) => {
    const inputRef = useRef(null);
    const [file, setFile] = useState({});
    const [rows, setRows] = useState([]);
    const [info, setInfo] = useState({});
    const [errorMsg, setErrorMsg] = useState("");
    const columns = [
        {label: Str.answer, value: row => row.answer, display: "answer"},
        {label: Str.count, value: row => row.count, display: "fieldStatusType"},
    ]
    const handleClick = () => {
        inputRef.current.click();
    }
    const getUrlForFirstUpload = () => {
        switch (evArField.instanceTypeId) {
            case AssessmentType.arzyabiJame:
                if (evArField.isArshad) {
                    return ApiUrls.jamehArshadUploadForAnswer(evArField.evaluationArzyabFieldGUID)
                } else {
                    return ApiUrls.jamehUploadForAnswer(evArField.evaluationArzyabFieldGUID)
                }
            case AssessmentType.rastiAzmai:
                if (evArField.isArshad) {
                    return ApiUrls.rastiAzmaiArshadUploadForAnswer(evArField.evaluationArzyabFieldGUID)
                } else {
                    return ApiUrls.rastiAzmaiUploadForAnswer(evArField.evaluationArzyabFieldGUID)
                }
            case AssessmentType.arzyabiMojadad:
                if (evArField.isArshad) {
                    return ApiUrls.mojadadArshadUploadForAnswer(evArField.evaluationArzyabFieldGUID)
                } else {
                    return ApiUrls.mojadadUploadForAnswer(evArField.evaluationArzyabFieldGUID)
                }
        }
    }
    const validateFile = (file) => {
        const allowedTypes = ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel"];
        const maxSizeInMB = 0.5;
        const maxSizeInBytes = maxSizeInMB * 1024 * 1024;

        if (!file) {
            setErrorMsg(Str.requiredFile);
            return false;
        }
        if (!allowedTypes.includes(file.type)) {
            setErrorMsg(Str.invalidTypeExcel);
            return false;
        }
        if (file.size > maxSizeInBytes) {
            setErrorMsg(Str.fileSizeLimited(maxSizeInMB));
            return false;
        }
        return true;
    };
    const firstUpload = async () => {
        if (!validateFile(file)) {
            return;  // Exit if file is not valid
        }

        const formData = new FormData()
        formData.append('file', file)
        const result = await Api.post(getUrlForFirstUpload(), formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        })
        if (result.success) {
            setRows(result.data.answersCount)
            setInfo({
                    city: result.data.city,
                    orgType: result.data.orgType,
                    organization: result.data.organization,
                    university: result.data.university
                }
            )
            setErrorMsg("");
        }

    }
    const getUrlForConfirmExcel = () => {
        switch (evArField.instanceTypeId) {
            case AssessmentType.arzyabiJame:
                if (evArField.isArshad) {
                    return ApiUrls.jamehArshadConfirmExcel(evArField.evaluationArzyabFieldGUID)
                } else {
                    return ApiUrls.jamehConfirmExcel(evArField.evaluationArzyabFieldGUID)
                }
            case AssessmentType.rastiAzmai:
                if (evArField.isArshad) {
                    return ApiUrls.rastiAzmaieArshadConfirm(evArField.evaluationArzyabFieldGUID)
                } else {
                    return ApiUrls.rastiAzmaieConfirmExcel(evArField.evaluationArzyabFieldGUID)
                }
            case AssessmentType.arzyabiMojadad:
                if (evArField.isArshad) {
                    return ApiUrls.mojadadArshadConfirmExcel(evArField.evaluationArzyabFieldGUID)
                } else {
                    return ApiUrls.mojadadConfirmExcel(evArField.evaluationArzyabFieldGUID)
                }
        }
    }
    const confirmExcel = async () => {
        const formData = new FormData()
        formData.append('file', file)
        const result = await Api.post(getUrlForConfirmExcel(), formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        })
        if (result.success) {
            MyAlert.success(Str.successFileUpload)
            changeStatusAfterUpload()
        }
        setErrorMsg("")
    }
    const changeStatusAfterUpload = async () => {
        if (evArField.isArshad) {
            const result = await Api.put(ApiUrls.changeStateAfterUploadExcelArzyabArshad(evArField.evaluationArzyabFieldGUID))
            if (result.success) {
                afterUpload()
            }
        } else {
            const result = await Api.put(ApiUrls.changeStateAfterUploadExcelArzyab(evArField.evaluationArzyabFieldGUID))
            if (result.success) {
                afterUpload()
            }
        }
    }
    return (
        <div className="row">
            <div className="col-12">
                <span className="image-upload-tip text-success px-1">(فایل ها باید از نوع excel باشند و حجم فایل کمتر از500 کیلو بایت باشد)</span>
            </div>
            <div className="col-12 d-flex mb-3">
                <button className="btn btn-success" onClick={() => firstUpload()}>{Str.send}</button>
                    <button className="btn btn-primary" disabled={Object.keys(file).length > 0} onClick={handleClick}><i
                        className="fa fa-upload px-1"/>{Str.upload}</button>
                    <input id="upload-excel" ref={inputRef} className="d-none" name="upload-excel" type="file"
                           onChange={(event) => {
                               setFile(event.target.files[0])
                               setErrorMsg("")
                               event.target.value = null;
                           }}/>
                    <button className="btn btn-danger" onClick={() => {
                        setFile({})
                        setRows([])
                        setInfo({})
                        setErrorMsg("")
                    }}>{Str.newCase}</button>
                    {errorMsg ? <span className="form-error__message px-2">{errorMsg}</span> :
                        <span className="image-name">{file?.name}</span>}

            </div>
            <div className="col-12 row">
                <div className="col-12 col-md-6 answer-table-wrapper">
                    <Grid
                        withRowCounter={false}
                        withFooter={false}
                        expandableRow={false}
                        columns={columns}
                        rows={rows}
                        totalCount={0}
                        goToPage={(page) => console.log(page)}
                        getPageSize={(ps) => console.log(ps)}
                        checkable={false}
                        pageNumber={1}
                        sorted={(state) => setRows(state)}
                        sort={{key: "name", direction: "asc"}}
                    />
                </div>
                <div className="col-12 col-md-6 d-flex flex-column bg-light-blue position-relative align-items-center">
                    {Object.keys(info).length > 0 ? <div className="mb-3 d-flex flex-column">
                        <span
                            className="p-2 text-info-assessment">{`${info.orgType} : ${info.organization} (${info.city})`}</span>
                        <span className="p-2 text-info-assessment">{info.university}</span>
                    </div> : ""}
                    {rows.length > 0 ? (
                        <button className="btn btn-success" onClick={confirmExcel}>{Str.confirm}</button>) : ""}
                </div>
            </div>
        </div>
    )
}
export default UploadExcelModal