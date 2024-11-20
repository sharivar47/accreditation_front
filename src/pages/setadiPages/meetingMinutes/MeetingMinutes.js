import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import {Formik} from "formik";
import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import MyErrorForm from "../../../components/form/MyErrorForm";
import Grid from "../../../components/grid/Grid";
import * as Yup from "yup";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {MyAlert} from "../../../components/ui/MyAlert";
import React, {useEffect, useRef, useState} from "react";
import MyFileInput from "../../../components/form/MyFileInput";
import ReactSelect from "../../../components/form/ReactSelect";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import MyModal from "../../../components/ui/MyModal";
import UploadMeetingFile from "./UploadMeetingFile";

const MeetingMinutes = () => {

    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10)
    const [pageNumber, setPageNumber] = useState(1)
    const [instanceTypes, setInstanceTypes] = useState([]);
    const tokenInfo = useGetTokenInfo();
    const [init, setInit] = useState({orgType: tokenInfo.OrgTypeGUID, EtebarDorehGUID: "", InstanceType: "", File: null})
    const FILE_SIZE = 1024 * 1024;
    const SUPPORTED_FORMATS = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const [orgTypes, setOrgTypes] = useState([]);
    const [accreditations, setAccreditations] = useState([]);
    const [selectOrgType, setSelectOrgType] = useState(tokenInfo.OrgTypeGUID);
    const editModalRef =useRef(null);
    const [selectedMeeting, setSelectedMeeting] = useState({})
    useEffect(() => {
        getOrgTypes()
    }, [])

    useEffect(() => {
        getAccreditations()
    }, [selectOrgType])
    const getOrgTypes = async () => {
        const result = await Api.get(ApiUrls.getOrgType());
        if (result.success) {
            const orgTypeList = result.data.value.map(item => {
                return {label: item.title, value: item.guid}
            });
            setOrgTypes(orgTypeList)
        }
    }
    const getAccreditations = async () => {
        if (selectOrgType) {
            const result = await Api.get(ApiUrls.getSelectAccreditation(selectOrgType))
            if (result.success) {
                const accreditationList = result.data.value.map(item => {
                    return {value: item.guid, label: item.title, isCurrent: item.isCurrent}
                })
                setAccreditations(accreditationList)
            }
        }
    }
    useEffect(() => {
        const current = accreditations.find(item => item.isCurrent)
        setInit(prevState => ({...prevState, EtebarDorehGUID: current?.value}))
    }, [accreditations])
    useEffect(() => {
        if (init.EtebarDorehGUID) {
            getMeetingMinuteList()
        }
    }, [init, pageSize, pageNumber])

    const columns = [
        {label: Str.orgType, value: row => row.orgType, display: "orgType"},
        {label: Str.accreditationPeriod, value: row => row.etebarDore, display: "etebarDore"},
        {label: Str.assessmentType, value: row => row.instanceType, display: "instanceType"},
        {
            label: Str.sampleMeetingMinute,
            value: row => <i className="fa fa-download text-primary cursor-pointer font-icon" onClick={() => downloadMeetingFile(row)}/>,
            display: "sampleMeetingMinute"
        },
        {
            label: Str.edit, value: row => <i className="fa fa-edit cursor-pointer text-success font-icon" onClick={() => {
               setSelectedMeeting(row)
               editModalRef.current.openModal()
            }}/>, display: "edit"
        },
        {label: Str.delete, value: row => <i className="fa fa-trash text-danger cursor-pointer font-icon" onClick={() => deleteMeetingMinute(row)}/>, display: "delete"},
    ]
    const deleteMeetingMinute = async (row) => {
        const result = await Api.delete(ApiUrls.deleteMeetingMinute(ApiUrls.query({etebarDorehGUID: row.etebarDoreId, instanceType: row.instanceTypeId})))
        if (result.success) {
            MyAlert.success(Str.deleteMeetingMinute)
            getMeetingMinuteList(row.etebarDoreId)
        }
    }
    useEffect(() => {
        getInstanceTypes()
    }, [])

    const downloadMeetingFile = async (row) => {
        const result = await Api.downloadFile(ApiUrls.downloadFileMeeting(row.fileId), 'download-file.pdf')
        if (!result.success) {
            MyAlert.error(Str.operationFail)
        }
    }
    const getInstanceTypes = async () => {
        const result = await Api.get(ApiUrls.instanceTypeMeeting())
        if (result.success) {
            const instanceList = result.data.value.map(item => {
                return {label: item.title, value: item.id}
            })
            setInstanceTypes(instanceList)
        }
    }
    const validationObj = Yup.object().shape({
        EtebarDorehGUID: Yup.string().required(Str.requiredField),
        InstanceType: Yup.string().required(Str.requiredField),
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

    const getMeetingMinuteList = async (EtebarDorehGUID = init.EtebarDorehGUID) => {
        const result = await Api.get(ApiUrls.getMeetingMinuteList(ApiUrls.query({
            EtebarDorehGUID: EtebarDorehGUID,
            PageNumber: pageNumber,
            PageSize: pageSize
        })))
        if (result.success) {
            setTotalCount(result.data.totalItems)
            setRows(result.data.items)
        }
    }
    const save = async (model, {setFieldValue}) => {
        const formData = new FormData();
        formData.append("File", model.File)
        formData.append("EtebarDorehGUID", model.EtebarDorehGUID)
        formData.append("InstanceType", model.InstanceType)
        if (init.guid) {
            const res = await Api.put(ApiUrls.editMeetingMinute(), formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })
            if (res.success) {
                MyAlert.success(Str.editEvaluationPackageSuccess)
                setFieldValue('InstanceType', "");
                setFieldValue('File', null);
                getMeetingMinuteList(model.EtebarDorehGUID)
            }
        } else {
            const result = await Api.post(ApiUrls.saveMeetingMinute(), formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })
            if (result.success) {
                MyAlert.success(Str.addSuccessMeeting)
                setFieldValue('InstanceType', "");
                setFieldValue('File', null);
                getMeetingMinuteList(model.EtebarDorehGUID)
            }
        }
    }
    return (
        <Row>
            <Col xs={12} className="mb-1">
                <Card>
                    <CardBody>
                        <Formik enableReinitialize={true} validationSchema={validationObj} initialValues={init}
                                validateOnChange={false}
                                validateOnBlur={false}
                                onSubmit={save}>
                            {
                                (props) => {
                                    const {handleSubmit, setFieldValue, values} = props;
                                    return (<form className="form-wrapper" onSubmit={(e) => {
                                        e.preventDefault()
                                        e.stopPropagation()
                                    }}>
                                        <div className="row mb-1">
                                            <div className="col-12 col-md-3">
                                                <MyLabel htmlFor="orgType" label={Str.orgType} isRequired={true}/>
                                                <ReactSelect withAll={false} name="orgType" formik={props}
                                                             options={orgTypes} changeItem={(state) => {
                                                    setSelectOrgType(state);
                                                }}/>
                                            </div>
                                            <div className="col-12 col-md-3">
                                                <MyLabel htmlFor="EtebarDorehGUID" label={Str.accreditationPeriod}
                                                         isRequired={true}/>
                                                <ReactSelect withAll={false} formik={props} name="EtebarDorehGUID"
                                                             options={accreditations}/>
                                                <MyErrorForm errorFor="EtebarDorehGUID" formik={props}/>
                                            </div>
                                            <div className="col-12 col-md-3">
                                                <MyLabel htmlFor="InstanceType" label={Str.assessmentType}
                                                         isRequired={true}/>
                                                <ReactSelect withAll={false} options={instanceTypes} name="InstanceType"
                                                             formik={props}/>
                                                <MyErrorForm errorFor="InstanceType" formik={props}/>
                                            </div>
                                            <div className="col-12 col-md-3 d-flex flex-column">
                                                <MyLabel htmlFor="File" isRequired={true} label={Str.meetingMinuteFile}/>
                                                <div className="d-flex">
                                                    <MyFileInput name="File" formik={props}/>
                                                    {values.File ?
                                                        <span className="image-name">{values.File?.name}</span> : ""}
                                                </div>
                                                <MyErrorForm errorFor="File" formik={props}/>
                                                <span className="image-upload-tip text-success px-1">(فایل ها باید از نوع doc,docx,pdf باشند و حجم فایل کمتر از 1 مگابایت باشد)</span>

                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-12">
                                                <button className="btn btn-save"
                                                        onClick={() => handleSubmit()}>{Str.save}
                                                </button>
                                                <button className="btn btn-search"
                                                        onClick={() => getMeetingMinuteList(values.EtebarDorehGUID)}>{Str.search}
                                                </button>
                                                <button className="btn btn-cancel" onClick={() => {
                                                    setFieldValue('InstanceType', "");
                                                    setFieldValue('File', null);
                                                }}>{Str.newCase}</button>
                                            </div>
                                        </div>
                                    </form>)
                                }
                            }
                        </Formik>
                    </CardBody>
                </Card>
            </Col>
            <Col xs={12}>
                <Card>
                    <CardHeader>
                        <div className="d-flex justify-content-between card-header-custom"><span
                            className="text-header">{Str.meetingMinuteList}</span>
                        </div>
                    </CardHeader>
                    <CardBody>
                        <Grid
                            expandableRow={false}
                            columns={columns}
                            rows={rows}
                            totalCount={totalCount}
                            goToPage={(page) => setPageNumber(page)}
                            getPageSize={(ps) => setPageSize(ps)}
                            checkable={false}
                            pageNumber={pageNumber}
                            sorted={(state) => setRows(state)}
                            sort={{key: "title", direction: "asc"}}
                        />
                    </CardBody>
                </Card>
                <MyModal ref={editModalRef} size="sm" title={`${Str.uploadMeeting} ${selectedMeeting.etebarDore} ${selectedMeeting.orgType} ${selectedMeeting.instanceType}`}>
                    <UploadMeetingFile selectedMeeting={selectedMeeting} afterUpdate={() => {
                        getMeetingMinuteList(selectedMeeting.etebarDoreId)
                    }}/>
                </MyModal>
            </Col>
        </Row>
    )
}
export default MeetingMinutes