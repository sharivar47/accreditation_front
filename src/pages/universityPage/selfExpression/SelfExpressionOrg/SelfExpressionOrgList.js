import {Card, CardBody, CardHeader, Col, Row} from "reactstrap";
import Str from "../../../../dev/localization";
import Grid from "../../../../components/grid/Grid";
import React, {useEffect, useState} from "react";
import useGetTokenInfo from "../../../../dev/hooks/useGetTokenInfo";
import SelfExpressionOrgFilter from "./SelfExpressionOrgFilter";
import Api from "../../../../dev/service/Api";
import ApiUrls from "../../../../dev/service/ApiUrls";
import {useParams, useSearchParams} from "react-router-dom";
import {MyAlert} from "../../../../components/ui/MyAlert";
import GridTwo from "../../../organizationPages/internalAssessment/GridTwo";

const SelfExpressionOrgList = () => {
    const [filters, setFilters] = useState({});
    const [rows, setRows] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const [opinionTxt, setOpinionTxt] = useState("")
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id')
    const tokenInfo = useGetTokenInfo()
    const columns = [
        {label: Str.axis, value: row => row.mehvar, display: "mehvar"},
        {label: Str.subAxis, value: row => row.zirMehvar, display: "zirMehvar"},
        {label: Str.metric, value: row => row.sanjeh, display: "sanjeh"},
        {label: Str.opinionOrganization, value: row => row.answerText, display: "answerText"},
        {
            label: Str.opinionUniversity, value: row => <div>
                <div className="radio flex-wrap d-flex flex-column w-100">
                    {
                        [{label: Str.acceptOrganizationOpinion, value: "true"},
                            {label: Str.rejectOrganizationOpinion, value: "false"}].map(item => {
                                return (
                                <div className="px-2 d-flex">
                                    <input
                                        type="radio"
                                        id={`opinion-${row.guid}`}
                                        value={item.value}
                                        onChange={(event) => setUniversityOpinion(event, row)}
                                        name={`opinion-${row.guid}`}
                                        className="mx-1"
                                        checked={row.universityOpinion?.toString() == item.value}
                                    />
                                    <label htmlFor={`opinion-${item.value}`}>
                                        {item.label}
                                    </label>
                                </div>
                            )
                        })
                    }
                </div>
                <div>
                  <textarea placeholder={Str.universityOpinionPlaceholder}
                            name={`my-textarea-${row.guid}`} id={`my-${row.guid}`}
                            className="form-control mx-1"
                            onChange={(event) => {
                                setOpinionTxt(event.currentTarget.value)
                            }}
                  >{row.universityOpinionText}</textarea>
                </div>
            </div>, display: "universityOpinion"
        },
    ]
    const setUniversityOpinion = async (e, row) => {
        const result = await Api.put(ApiUrls.sendUniversityOpinion(row.guid), {
            isApproved: JSON.parse(e.target.value),
            opinionText: opinionTxt === "" && row.universityOpinionText ? row.universityOpinionText : opinionTxt
        })
        if (result.success) {
            MyAlert.success(Str.sendUniversityOpinion)
            setOpinionTxt("")
            getSelfExpressionOrg()
        }
    }
    useEffect(() => {
        getSelfExpressionOrg()
    }, [filters, pageNumber, pageSize])
    const getSelfExpressionOrg = async () => {
        const result = await Api.get(ApiUrls.getOrgSelfExpressionList(id, ApiUrls.query({
            ...filters,
            PageNumber: pageNumber,
            PageSize: pageSize
        })))
        if (result.success) {
            setRows(result.data.items)
            setTotalCount(result.data.totalItems)
        }
    }
    const backToOrg = async () => {
      const result = await Api.put(ApiUrls.backToOrg(id))
        if (result.success) {
            getSelfExpressionOrg()
          MyAlert.success(Str.successOperation)
        }
    }
    const sendToOffice = async () => {
        const result = await Api.put(ApiUrls.sendToMinistry(id))
        if (result.success) {
            MyAlert.success(Str.successOperation)
        }
    }
    return (<Row>
        <Col xs={12}><SelfExpressionOrgFilter getFilters={(state) => setFilters(state)}/></Col>
        <Col xs={12}>
            <Card>
                <CardHeader>
                    <div className="d-flex justify-content-between card-header-custom"><span
                        className="text-header">{Str.selfExpressionList}</span>
                    </div>
                </CardHeader>
                <CardBody>
                    <div className="row">
                        <div className="col-12">
                            <GridTwo
                                expandableRow={false}
                                columns={columns}
                                rows={rows}
                                totalCount={totalCount}
                                goToPage={(page) => setPageNumber(page)}
                                getPageSize={(ps) => setPageSize(ps)}
                                checkable={false}
                                pageNumber={pageNumber}
                                sorted={(state) => setRows(state)}
                                sort={{key: "name", direction: "asc"}}
                            />
                        </div>
                        <div className="col-12 d-flex mb-5 justify-content-center">
                            <button className="btn-send-org" onClick={backToOrg}>{Str.backToOrg(tokenInfo.OrganizationTypeTitle)}</button>
                            <button className="btn-send-org" onClick={sendToOffice}>{Str.sendToOffice}</button>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </Col>
    </Row>)
}
export default SelfExpressionOrgList