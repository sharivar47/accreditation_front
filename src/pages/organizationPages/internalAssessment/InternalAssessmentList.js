import {useEffect, useState} from "react";
import Str from "../../../dev/localization";
import {Card, CardBody, CardHeader} from "reactstrap";
import Grid from "../../../components/grid/Grid";
import {Link} from "react-router-dom";
import Address from "../../../dev/helpers/Address";
import ApiUrls from "../../../dev/service/ApiUrls";
import MyLabel from "../../../components/form/MyLabel";
import SimpleSelect from "../../../components/form/SimpleSelect";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import Api from "../../../dev/service/Api";
import DateHelper from "../../../dev/helpers/DateHelper";
import Confirm from "../../../dev/helpers/Confirm";
import {MyAlert} from "../../../components/ui/MyAlert";
import {AnsweredStatus} from "../../../dev/enums/AssessmentType";

const InternalAssessmentList = () => {
    const [rows, setRows] = useState([]);
    const decodeToken = useGetTokenInfo()
    const [accreditations, setAccreditations] = useState([])
    const columns = [
        {label: Str.assessmentType, value: row => row.arzyabiType, display: "arzyabiType"},
        {label: Str.startDate, value: row => DateHelper.toJalali(row.startDate, DateHelper.slashFormat), display: "startDate"},
        {label: Str.university, value: row => row.universityName, display: "universityName"},
        {label: Str.institute, value: row => row.organizationName, display: "organizationName"},
        {label: Str.send, value: row => row.sendStatus ? <i className="fa fa-ban font-icon text-danger"/> : <span className="font-weight-bold text-primary cursor-pointer" onClick={() => {
                sendToUniversity(row)
            }}>{Str.send}</span>, display: "sendStatus"},
        {label: Str.link,
            value: row => <Link className="text-decoration-none text-info font-weight-bold" to={Address.internalAssessmentDetail(ApiUrls.query({accreditationId: selectedAccreditation, assessmentId: row.guid}))}>{row.actionLink}</Link>,
            display: ""
        },
        {label: Str.status, value: row => row.state, display: "state"},
    ]
    const sendToUniversity = async (row) => {
        const response = await Api.get(ApiUrls.evaluationGetAnswerStatus(row.guid))
        if (response.success) {
            Confirm.showConfirm(Str.sendToUniversity,response.data === AnsweredStatus.allAnswered ? Str.messageIsAllAnswered : Str.messageAtLeastOneAnswered, async () => {
            const result = await Api.put(ApiUrls.sendToUniversity(row.guid))
            if (result.success) {
                MyAlert.success(Str.sendDataSuccess)
                getInternalAssessmentList(selectedAccreditation)
            }
            })
        }
    }
    useEffect(() => {
        getAccreditations()
    }, [decodeToken.OrgTypeGUID])

    useEffect(() => {
        setSelectedAccreditation((accreditations.find(item => item.isCurrent))?.value)
    }, [accreditations])

    const [selectedAccreditation, setSelectedAccreditation] = useState("")

    useEffect(() => {
        if (selectedAccreditation) {
            getInternalAssessmentList(selectedAccreditation)
        }
    }, [selectedAccreditation])
    const getAccreditations = async () => {
        const result = await Api.get(ApiUrls.getSelectAccreditation(decodeToken.OrgTypeGUID))
        if (result.success) {
            const list = result.data.value.map(item => {
                return {label: item.title, value: item.guid, isCurrent: item.isCurrent}
            })
            setAccreditations(list)
        }
    }
    const getInternalAssessmentList = async (accreditationId) => {
        const result = await Api.get(ApiUrls.getInternalAssessmentsByAccreditation(ApiUrls.query({EtebarDorehId: accreditationId})))
        if (result.success) {
            setRows(result.data)
        }
    }
    return (
        <Card>
            <CardHeader>
                <div className="d-flex justify-content-between card-header-custom"><span
                    className="text-header">{Str.internalAssessment}</span>
                </div>
            </CardHeader>
            <CardBody>
                <div className="row mb-4">
                    <div className="col-12 col-md-3 d-flex align-items-end flex-column">
                        <label className="mb-1 label-font w-100" htmlFor="accreditation">{Str.instituteType}</label>
                        <span className="institute-label">{decodeToken.OrganizationTypeTitle}</span>
                    </div>
                    <div className="col-12 col-md-4">
                        <MyLabel label={Str.accreditationPeriod} isRequired={false} htmlFor="accreditation"/>
                        <SimpleSelect options={accreditations}
                                      value={selectedAccreditation}
                                      changeItem={(state) => {
                                          setSelectedAccreditation(state)
                                      }}/>
                    </div>
                </div>
                <Grid
                    expandableRow={false}
                    columns={columns}
                    rows={rows}
                    totalCount={0}
                    goToPage={(page) => console.log(page)}
                    getPageSize={(ps) => console.log(ps)}
                    checkable={false}
                    pageNumber={1}
                    withFooter={false}
                    sorted={(state) => setRows(state)}
                    sort={{key: "arzyabiType", direction: "asc"}}
                />
            </CardBody>
        </Card>
    )
}
export default InternalAssessmentList