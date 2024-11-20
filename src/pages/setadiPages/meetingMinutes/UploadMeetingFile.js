import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import {Formik} from "formik";
import Str from "../../../dev/localization";
import MyErrorForm from "../../../components/form/MyErrorForm";
import MyFileInput from "../../../components/form/MyFileInput";
import React from "react";
import * as Yup from "yup";
import InLineLabel from "../../../components/form/InLineLabel";
import {MyAlert} from "../../../components/ui/MyAlert";

const UploadMeetingFile = ({selectedMeeting, afterUpdate}) => {
    const SUPPORTED_FORMATS = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const FILE_SIZE = 1024 * 1024;
    const save = async (model, {setFieldValue}) => {
        const formData = new FormData()
        formData.append("File", model.File)
        const result = await Api.put(ApiUrls.editMeetingMinute(
            ApiUrls.query({etebarDorehGUID:selectedMeeting.etebarDoreId, instanceType: selectedMeeting.instanceTypeId})),
            formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        })
        if (result.success) {
            MyAlert.success(Str.meetingUpdateSuccess)
            setFieldValue("File", null)
            afterUpdate()
        }
    }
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
    return(
        <Formik enableReinitialize={true}
                validateOnChange={false}
                validateOnBlur={false}
                validationSchema={validationObj} initialValues={{File: null}}
                onSubmit={save}>
            {
                (props) => {
                    const {handleSubmit, values} = props;
                    return (<form className="form-wrapper" onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                    }}>
                        <div className="row mb-3">
                            <div className="col-12">
                                <span className="image-upload-tip text-success px-1">(فایل ها باید از نوع doc,docx,pdf باشند و حجم فایل کمتر از 1 مگابایت باشد)</span>
                            </div>
                            <div className="col-12 d-flex">
                                <InLineLabel htmlFor="File" isRequired={true} label={Str.meetingMinuteFile}/>
                                <div className="d-flex">
                                    <MyFileInput name="File" formik={props}/>
                                    {values.File ?
                                        <span className="image-name">{values.File?.name}</span> : ""}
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
                    </form>)
                }
            }
        </Formik>
    )
}
export default UploadMeetingFile