import {Card, CardBody, CardHeader} from "reactstrap";
import Str from "../../../../dev/localization";
import Grid from "../../../../components/grid/Grid";
import React, {useEffect, useRef, useState} from "react";
import Api from "../../../../dev/service/Api";
import ApiUrls from "../../../../dev/service/ApiUrls";
import {useSearchParams} from "react-router-dom";
import {AssessmentType} from "../../../../dev/enums/AssessmentType";
import {MyAlert} from "../../../../components/ui/MyAlert";
import MyModal from "../../../../components/ui/MyModal";
import UploadExcelModal from "./UploadExcelModal";
import JameAssessmentPdf from "../../../../components/pdfs/assessmentsPdf/JameAssessmentPdf";
import JameArshadAssessmentPdf from "../../../../components/pdfs/assessmentsPdf/JameArshadAssessmentPdf";
import MyLabel from "../../../../components/form/MyLabel";
import {Formik} from "formik";
import InLineLabel from "../../../../components/form/InLineLabel";
import MyFileInput from "../../../../components/form/MyFileInput";
import MyErrorForm from "../../../../components/form/MyErrorForm";
import * as Yup from "yup";
import MojadadAssessmentPdf from "../../../../components/pdfs/assessmentsPdf/MojadadAssessmentPdf";
import MojadadArshadAssessmentPdf from "../../../../components/pdfs/assessmentsPdf/MojadadArshadAssessmentPdf";
import RastiAssessmentPdf from "../../../../components/pdfs/assessmentsPdf/RastiAssessmentPdf";
import RastiArshadAssessmentPdf from "../../../../components/pdfs/assessmentsPdf/RastiArshadAssessmentPdf";

const EvaluationPackageList = () => {
    const [rows, setRows] = useState([]);
    const [searchParams] = useSearchParams();
    const id = searchParams.get('evaluationId')
    const uploadModalRef = useRef(null);
    const [selectedPackage, setSelectedPackage] = useState({});
    const [evInfo, setEvInfo] = useState({});

    const columns = [
        {label: Str.evaluationPackage, value: row => row.fieldTitle, display: "fieldTitle"},
        {label: Str.lastStatus, value: row => row.arzyabiFieldStatusTypeTitle ?? '--', display: "fieldStatusType"},
        {
            label: Str.exportPdf,
            value: row => row.canDownloadPdf ? getDownloadPdfComp(row) :
                <i className="fa fa-file-pdf font-icon text-secondary"/>,
            display: "canDownloadPdf"
        },
        {
            label: Str.exportExcel,
            value: row => row.canDownloadExcel ? <i className="fa fa-file-excel text-success font-icon cursor-pointer"
                                                    onClick={() => downloadExcel(row)}/> :
                <i className="fa fa-file-excel font-icon text-secondary"/>,
            display: "canDownloadExcel"
        },
        {
            label: Str.upload,
            value: row => row.canUploadExcel ?
                <i className="fa fa-file-upload color-orange font-icon cursor-pointer" onClick={() => {
                    uploadModalRef.current.openModal();
                    setSelectedPackage(row)
                }}/> : <i className="fa fa-file-upload font-icon text-secondary"/>,
            display: "canUploadExcel"
        },
        ...(evInfo.isSarparast ? [{
            label: Str.endOfUpload,
            value: row => {
                return (
                    <>
                        {row.canTerminateUploading ? (<>
                            {row.isUploadEndingChecked ?
                                <i className="fa fa-check-square font-icon text-primary cursor-pointer" onClick={() => {
                                    unlockUploadingMethod(row)
                                }}/> : <i onClick={(event) => {
                                    terminateUploading(row)
                                }} className="fa fa-square text-primary font-icon cursor-pointer"/>}
                        </>) : (<>{row.isUploadEndingChecked ?
                            <i className="fa fa-check-square font-icon text-secondary"/> :
                            <i className="fa fa-square font-icon text-secondary"/>}</>)
                        }
                    </>
                )
            },
            display: "canTerminateUploading"
        }] : []),
    ]
    const getDownloadPdfComp = (row) => {
        switch (evInfo.instanceTypeId) {
            case AssessmentType.arzyabiJame:
                if (evInfo.isArshad) {
                    return <JameArshadAssessmentPdf row={row} accInstanceId={id}/>
                } else {
                    return (<JameAssessmentPdf accInstanceId={id} row={row}/>)
                }
            case AssessmentType.arzyabiMojadad:
                if (evInfo.isArshad) {
                  return <MojadadArshadAssessmentPdf row={row} accInstanceId={id}/>
                } else {
                   return <MojadadAssessmentPdf row={row} accInstanceId={id}/>
                }
            case AssessmentType.rastiAzmai:
                if (evInfo.isArshad) {
                    return <RastiArshadAssessmentPdf row={row} accInstanceId={id}/>
                } else {
                    return <RastiAssessmentPdf row={row} accInstanceId={id}/>
                }
        }
    }

    const getUrlDownloadExcel = (row) => {
        switch (evInfo.instanceTypeId) {
            case AssessmentType.arzyabiJame:
                if (evInfo.isArshad) {
                    return ApiUrls.downloadExcelJameArshad(ApiUrls.query({
                        accInstanceGuid: id,
                        FieldGuid: row.fieldGUID,
                        arzyabUserGUID: row.arzyabUserGUID,
                        arzyabArshadUserGUID: row.arzyabArshadUserGUID
                    }))
                } else {
                    return ApiUrls.downloadExcelJame(ApiUrls.query({
                        accInstanceGuid: id,
                        FieldGuid: row.fieldGUID,
                        arzyabUserGUID: row.arzyabUserGUID
                    }))
                }
            case AssessmentType.arzyabiMojadad:
                if (evInfo.isArshad) {
                    return ApiUrls.downloadExcelMojadadArshad(ApiUrls.query({
                        accInstanceGuid: id,
                        FieldGuid: row.fieldGUID,
                        arzyabArshadUserGUID: row.arzyabArshadUserGUID,
                        arzyabUserGUID: row.arzyabUserGUID
                    }))
                } else {
                    return ApiUrls.downloadExcelMojadad(ApiUrls.query({
                        accInstanceGuid: id,
                        FieldGuid: row.fieldGUID,
                        arzyabUserGUID: row.arzyabUserGUID,
                    }))
                }
            case AssessmentType.rastiAzmai:
                if (evInfo.isArshad) {
                    return ApiUrls.downloadExcelRastiAzmaiArshad(ApiUrls.query({
                        accInstanceGuid: id,
                        FieldGuid: row.fieldGUID,
                        arzyabUserGUID: row.arzyabUserGUID,
                        arzyabArshadUserGUID: row.arzyabArshadUserGUID,
                    }))
                } else {
                    return ApiUrls.downloadExcelRastiAzmai(ApiUrls.query({
                        accInstanceGuid: id,
                        FieldGuid: row.fieldGUID,
                        arzyabUserGUID: row.arzyabUserGUID,
                    }))
                }
        }
    }
    const downloadExcel = async (row) => {
        const apiUrl = getUrlDownloadExcel(row)
        const result = await Api.downloadFile(apiUrl, 'downloaded-file.xlsx')
        if (result.success) {
            changeEvaluatorField(row)
        }
    }
    const changeEvaluatorField = async (row) => {
        if (evInfo.isArshad) {
            const result = await Api.put(ApiUrls.changeEvArshadArzyabFieldId(row.evaluationArzyabFieldGUID))
            if (result.success) {
                getEvaluationPackage()
            }
        } else {
            const result = await Api.put(ApiUrls.changeEvArzyabFieldId(row.evaluationArzyabFieldGUID))
            if (result.success) {
                getEvaluationPackage()
            }
        }
    }
    const terminateUploading = async (row) => {
        const result = await Api.put(ApiUrls.terminateUploading(row.evaluationArzyabFieldGUID))
        if (result.success) {
            MyAlert.success(Str.changeStatusSuccess)
            getEvaluationPackage()
        }
    }

    const unlockUploadingMethod = async (row) => {
        const result = await Api.put(ApiUrls.unlockUploading(row.evaluationArzyabFieldGUID))
        if (result.success) {
            MyAlert.success(Str.changeStatusSuccess)
            getEvaluationPackage()
        }
    }
    useEffect(() => {
        getEvaluationPackage()
    }, [])
    const getEvaluationPackage = async () => {
        const result = await Api.get(ApiUrls.myEvaluationPackageForEvaluator(ApiUrls.query({AccreditationInstanceGUID: id})))
        if (result.success) {
            setRows(result.data.fields)
            setEvInfo({isLockOpen:result.data.isLockOpen ,pureSooratJalasehId: result.data.pureSooratJalasehId ,isArshad:result.data.isArshad, isSarparast: result.data.isSarparast, instanceTypeId: result.data.instanceTypeId ,city: result.data.city, orgType: result.data.orgType, organization: result.data.organization})
        }
    }
    const downloadMeetingFile = async () => {
         await Api.downloadFile(ApiUrls.downloadFileMeeting(evInfo.pureSooratJalasehId), 'sooratjalaseh')
    }
    const uploadMeetingFile = async (model, {setFieldValue}) => {
        const formData = new FormData();
        formData.append('File', model.File)
        formData.append('AccreditationInstanceId', id)
        const result = await Api.post(ApiUrls.uploadMeetingBySupervisor(), formData)
        if (result.success) {
            MyAlert.success(Str.successOperation)
            setFieldValue("File", null)
        }
    }
    const SUPPORTED_FORMATS = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const FILE_SIZE = 1024 * 1024;
    const validationObj = Yup.object().shape({
        File: Yup.mixed()
            .required(Str.requiredFile)
            .test(
                'fileFormat',
                Str.unSupportedFile,
                (value) => !value || SUPPORTED_FORMATS.includes(value.type)
            )
            .test(
                'fileSize',
                Str.fileIsTooLarge,
                (value) => !value || value.size <= FILE_SIZE
            )
    })
    const lock = async () => {
        const url = evInfo.isArshad ? ApiUrls.terminateAuditing(id) : ApiUrls.terminateResulting(id)
        const result = await Api.put(url)
        if (result.success) {
            MyAlert.success(Str.successOperation)
            getEvaluationPackage()
        }
    }
    return (
        <div className="row">
            <div className="col-12 mb-2">
                <Card>
                    <CardHeader>
                        <div className="d-flex justify-content-between card-header-custom">
                            <span className="text-header">{`${Str.evaluationOperation} ${evInfo.orgType} ${evInfo.organization} ${evInfo.city}`}</span>
                            {evInfo.isArshad || evInfo.isSarparast ? <div>
                                <span className="text-info-assessment px-1">{evInfo.isArshad ? Str.endOfAudit : Str.endOfResult}</span>
                                {evInfo.isLockOpen ? <i className="fa fa-lock-open text-white font-icon cursor-pointer" onClick={lock}/> : <i className="fa fa-lock text-light font-icon"/>}
                            </div> : ""}
                        </div>
                    </CardHeader>
                    <CardBody>
                        <Grid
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
                    </CardBody>
                    <MyModal
                        title={`${Str.upload} ${selectedPackage.fieldTitle}`}
                        size="md"
                        ref={uploadModalRef}>
                        <UploadExcelModal evArField={{...selectedPackage, isArshad: evInfo.isArshad, instanceTypeId: evInfo.instanceTypeId}} afterUpload={() => {
                            getEvaluationPackage()
                        }}/>
                    </MyModal>
                </Card>
            </div>
            {evInfo.isSarparast ? <div className="col-12">
                <Card className="p-3">
                    <div className="row">
                        <div className="col-12 col-md-6">
                            <span className="label-font px-1">{Str.downloadMeetingMinute}</span>
                            <button className="btn btn-success" onClick={downloadMeetingFile}><i className="fa fa-download"/></button>
                        </div>
                        <div className="col-12 col-md-6">
                            <Formik enableReinitialize={true}
                                    validationSchema={validationObj} initialValues={{File: null}}
                                    onSubmit={uploadMeetingFile}>
                                {
                                    (props) => {
                                        const {handleSubmit, values} = props;
                                        return (
                                            <form className="bg-light-blue p-1" onSubmit={(e) => {
                                                e.preventDefault()
                                                e.stopPropagation()
                                            }}>
                                                <div className="row">
                                                    <div className="col-12">
                                                        <span className="image-upload-tip text-success px-1">(فایل ها باید از نوع doc,docx,pdf باشند و حجم فایل کمتر از 1 مگابایت باشد)</span>
                                                    </div>
                                                    <div className="col-12 d-flex">
                                                        <InLineLabel htmlFor="File" isRequired={true}
                                                                     label={Str.uploadMeetingMinute}/>
                                                        <div className="d-flex">
                                                            <MyFileInput name="File" formik={props}/>
                                                            {values.File ?
                                                                <span
                                                                    className="image-name">{values.File?.name}</span> : ""}
                                                        </div>
                                                        <MyErrorForm errorFor="File" formik={props}/>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-12 text-end">
                                                        <button className="btn btn-save"
                                                                onClick={() => handleSubmit()}>{Str.save}
                                                        </button>
                                                    </div>
                                                </div>
                                            </form>
                                        )
                                    }
                                }
                            </Formik>
                        </div>
                    </div>
                </Card>
            </div> : ""}
        </div>
    )
}
export default EvaluationPackageList