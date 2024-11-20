import {Card, Col, Row} from "reactstrap";
import MyLabel from "../../../components/form/MyLabel";
import React, {useEffect, useState} from "react";
import MyTooltip from "../../../components/ui/MyTooltip";
import Str from "../../../dev/localization";
import {useSearchParams} from "react-router-dom";
import ApiUrls from "../../../dev/service/ApiUrls";
import Api from "../../../dev/service/Api";
import GridTwo from "./GridTwo";
import useGetTokenInfo from "../../../dev/hooks/useGetTokenInfo";
import BaseHelper from "../../../dev/helpers/BaseHelper";
import {AssessmentFlagState} from "../../../dev/enums/AssessmentType";

const InternalAssessmentDetail = () => {
    const [rows, setRows] = useState([]);
    const [selectedSanjehLevel, setSelectedSanjehLevel] = useState(1)
    const [naCheck, setNaCheck] = useState(false)
    const [searchParams] = useSearchParams()
    const accreditationInstanceId = searchParams.get('assessmentId')
    const [accreditation, setAccreditation] = useState({})
    const [axises, setAxises] = useState([])
    const [subAxises, setSubAxises] = useState([])
    const [standards, setStandards] = useState([])
    const [typeList, setTypeList] = useState(1)
    const [selectedAxis, setSelectedAxis] = useState({});
    const [selectedSubAxis, setSelectedSubAxis] = useState({});
    const [selectedStandard, setSelectedStandard] = useState({});
    const columns = [
        {label:  Str.metric, value: row => row.sanjehTitle, className: "sanjeh-column1"},
        {label:  Str.user, value: row => row.fullUserName},
        {label:  Str.answer, value: row => {
            return (<div className="d-flex align-items-center">
                <select className="mx-1 sanjeh-result form-control" disabled={row.isLock} onChange={(e) => {
                    if (!row.isLock) {
                        saveAnswerMetric({
                            result: e.target.value,
                            answerText: row.answerText,
                            accInsAnswerId: row.guid
                        })
                    }
                } } value={row.result ?? -2}>{row.sanjehValidResults.map(item => {return(<option value={item.resultValue}>{item.resultText}</option>)})}</select>
                <textarea disabled={row.isLock} placeholder={Str.sanjehAnswerPlaceholder} name={`my-textarea-${row.guid}`} id={`my-${row.guid}`} className="form-control mx-1"
                          onBlur={(e) => {
                              if (!row.isLock) {
                                  saveAnswerMetric({
                                      answerText: e.target.value,
                                      result: row.result,
                                      accInsAnswerId: row.guid
                                  })
                              }
                          }}>{row.answerText}</textarea>
            </div>)
            }},
        {label:  Str.document, value: row => ""},
    ]
    const saveAnswerMetric = async(model) => {
        const result = await Api.put(ApiUrls.saveMetricAnswerResult(), model)
        if (result.success) {
            getMetric(selectedStandard.id)
            getStandards(selectedSubAxis.id)
        }
    }
    useEffect(() => {
        getAccreditationDetail()
    }, [searchParams.get('accreditationId')])
    const getAccreditationDetail = async () => {
        const result = await Api.get(ApiUrls.getAccreditation(searchParams.get('accreditationId')))
        if(result.success) {
            setAccreditation(result.data.value)
        }
    }

    useEffect(() => {
        if (typeList === 1)
        getAxisInInternalAssessment()
    }, [accreditation.guid, naCheck, selectedSanjehLevel, typeList])
    useEffect(() => {
        setTypeList(1)
    }, [ naCheck, selectedSanjehLevel])
    const getAxisInInternalAssessment = async() => {
        if (accreditation.guid) {
            const result = await Api.get(ApiUrls.getAxisInInternalAssessment(ApiUrls.query({ SanjehNA: naCheck, SanjehLevelId: selectedSanjehLevel, AccInstanceID: accreditationInstanceId})))
            if (result.success) {
              setAxises(result.data)
            }
        }
    }
    const getSubAxis = async (axisId) => {
        const result = await Api.get(ApiUrls.getSubAxisInInternalAssessment(ApiUrls.query({MehvarId: axisId, SanjehNA: naCheck, SanjehLevelId: selectedSanjehLevel, AccInstanceID: accreditationInstanceId})))
        if (result.success) {
            setSubAxises(result.data)
        }
    }
    const getStandards = async (subAxisId) => {
        const result = await Api.get(ApiUrls.getStandardsInInternalAssessment(ApiUrls.query({SanjehNA: naCheck, SanjehLevelId: selectedSanjehLevel ,ZirMehvarGUID:subAxisId, AccInstanceID: accreditationInstanceId})))
        if (result.success) {
            setStandards(result.data)
        }
    }

    const getMetric = async(standardId) => {
       const result = await Api.get(ApiUrls.getMetricInInternalAssessment(ApiUrls.query({SanjehMe: false ,SanjehNA: naCheck, SanjehLevelId: selectedSanjehLevel, StandardGUID: standardId, AccInstanceID: accreditationInstanceId, EtebardorehId : accreditation.guid})))
        if (result.success) {
            setRows(result.data)
        } else {
            setRows([])
        }
    }
    useEffect(() => {
        if (typeList === 2 && Object.keys(selectedAxis).length > 0) {
            getSubAxis(selectedAxis.id)
        }
    }, [selectedAxis])
    useEffect(() => {
        if (typeList === 3 && Object.keys(selectedSubAxis).length > 0) {
            getStandards(selectedSubAxis.id)
        }
    }, [ selectedSubAxis])
    useEffect(() => {
        if (typeList === 3 && Object.keys(selectedStandard).length > 0) {
            getMetric(selectedStandard.id)
        } else {
            setRows([])
        }
    }, [selectedStandard, typeList])
    useEffect(() => {
        setSelectedStandard({})
    }, [naCheck, selectedSanjehLevel])




    const renderList = () => {
        switch (typeList) {
            case 1:
                return(<div className="item-list">
                    {axises.map(item => {
                        let flagColor = item.flagColor === AssessmentFlagState.green ? "text-success" : (item.flagColor === AssessmentFlagState.yellow ? "text-warning" : "text-danger");
                        return(
                            <MyTooltip content={item.mehvarTitle}>
                            <div className="item cursor-pointer" onClick={() => {
                                setTypeList(2)
                                setSelectedAxis({title: item.mehvarTitle, id: item.mehvarGUID})
                            }}><div className="d-flex"><span className="pl-2">{BaseHelper.truncateText(item.mehvarTitle,50)}</span>
                                <i className="fa fa-angle-left pl-2"/>
                                <span className="text-success number-item">({item.totalSanjehCount})</span>
                            </div>
                                <i className={`fa fa-flag ${flagColor}`}/></div>
                            </MyTooltip>
                        )
                    })}
                </div>)
            case 2:
                return(<div className="item-list">
                    {subAxises.map(item => {
                        let flagColor = item.flagColor === AssessmentFlagState.green ? "text-success" : (item.flagColor === AssessmentFlagState.yellow ? "text-warning" : "text-danger");
                        return(
                            <MyTooltip content={item.zirMehvarTitle}>
                            <div className="item cursor-pointer" onClick={() => {
                                setTypeList(3)
                                setSelectedSubAxis({title: item.zirMehvarTitle, id: item.zirMehvarGUID})
                            }}><div className="d-flex"><span className="pl-2">{BaseHelper.truncateText(item.zirMehvarTitle,50)}</span>
                                <i className="fa fa-angle-left pl-2"/>
                                <span className="text-success number-item">({item.totalSanjehCount})</span>
                            </div><i className={`fa fa-flag ${flagColor}`}/></div></MyTooltip>
                        )
                    })}
                </div>)
            case 3:
                return(<div className="item-list">
                    {standards.map(item => {
                        let flagColor = item.flagColor === AssessmentFlagState.green ? "text-success" : (item.flagColor === AssessmentFlagState.yellow ? "text-warning" : "text-danger");
                        return(
                            <MyTooltip placement="top" content={item.standardTitle}>
                            <div className="item cursor-pointer" onClick={() => {
                                setSelectedStandard({title: item.standardTitle, id: item.standardGUID})
                            }}><div className="d-flex"><span className="pl-2">{BaseHelper.truncateText(item.standardTitle, 50)}</span><i className="fa fa-angle-left pl-2"/>
                                <span className="text-success number-item">({item.totalSanjehCount})</span>
                            </div><i className={`fa fa-flag ${flagColor}`}/></div></MyTooltip>
                        )
                    })}
                </div>)
        }
    }
    useEffect(() => {
        if (typeList === 1) {
            setSelectedStandard({})
            setSelectedSubAxis({})
            setSelectedAxis({})
        } else if (typeList === 2) {
            setSelectedSubAxis({})
            setSelectedStandard({})
        } else {
            setSelectedStandard({})
        }
    }, [typeList])
    const renderListHead = () => {
        switch (typeList) {
            case 1:
                return Str.axis
            case 2:
                return Str.subAxis
            case 3:
                return Str.standards
        }
    }
    const updateStatusMetricLevel = async (id) => {
     await Api.put(ApiUrls.updateStatusMetricLevel(accreditationInstanceId), {
         sanjehLevel: id
     })
    }
    return(
        <Card className="p-3 mb-2">
            <Row>
                <Col xs={12} md={4}>
                    <div className="sanjeh-level">
                        {
                            [
                                {label: Str.internalAssessmentPackageOne, value: 1},
                                {label: Str.internalAssessmentPackageTwo, value: 2},
                                {label: Str.internalAssessmentPackageThree, value: 3}
                            ].map(item => {
                                return(<button className={`btn-sanjeh-level ${item.value === selectedSanjehLevel ? 'active': ''}`} onClick={() => {
                                    updateStatusMetricLevel(item.value)
                                    setSelectedSanjehLevel(item.value)
                                }}>{item.label}</button>)
                            })
                        }
                    </div>
                    <div className="pt-3 pb-3">
                     <div className="select-sanjeh">
                         <div>
                             <input type="checkbox" className="custom-checkbox ml-2" checked={naCheck} onChange={(e) => setNaCheck(e.target.checked)}/>
                             <MyLabel htmlFor="active" label={Str.justNaIntroduce} isRequired={false}/>
                         </div>
                     </div>
                        <div className="mt-2">
                            <button className="btn-sanjeh-level w-100 mb-3">{accreditation.title}</button>
                            <div className="item-wrapper">
                                <span className="items-title"> <i className="fa fa-arrow-alt-right cursor-pointer" onClick={() => {
                                    if (typeList >= 2) {
                                        setTypeList(prevState => prevState -1)
                                    }
                                }}/><span className="pr-2">{renderListHead()}</span></span>
                                {renderList()}
                            </div>
                        </div>
                    </div>
                </Col>
                <Col xs={12} md={8}>
                    <div>
                        {Object.keys(selectedAxis).length > 0 ? <div className="mb-3 evaluation-step">
                            <MyTooltip content={Str.axis}><span className="pl-1">{selectedAxis.title}</span></MyTooltip>
                            {Object.keys(selectedSubAxis).length > 0 ? <i className="fa fa-angle-double-left pl-1"/> : ""}
                            <MyTooltip content={Str.subAxis}><span className="pl-1">{selectedSubAxis.title}</span></MyTooltip>
                            {Object.keys(selectedStandard).length > 0 ? <i className="fa fa-angle-double-left pl-1"/> : ""}
                            <MyTooltip content={Str.standard}><span>{selectedStandard.title}</span></MyTooltip>
                        </div> : ""}
                        {rows.length > 0 ?
                            <GridTwo
                                columns={columns}
                                rows={rows}
                                totalCount={0}
                                goToPage={(page) => console.log(page)}
                                getPageSize={(ps) => console.log(ps)}
                                pageNumber = {1}
                                withFooter={false}
                            />
                        : <span className="not-exist-style">{Str.notExist}</span>}
                    </div>
                </Col>
            </Row>
        </Card>
    )
}
export default InternalAssessmentDetail