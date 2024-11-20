import {useEffect, useState} from "react";
import ApiUrls from "../../../../../dev/service/ApiUrls";
import Api from "../../../../../dev/service/Api";
import Grid from "../../../../../components/grid/Grid";
import Str from "../../../../../dev/localization";
import {MyAlert} from "../../../../../components/ui/MyAlert";
import GridVerificationPackage from "./table/GridVerificationPackage";

const VerificationAssessment = ({selectedAssessment}) => {
const [rows, setRows] = useState([])
    const [checkboxState, setCheckboxState] = useState([])
    const columns = [
        {label: Str.axis, value: row => row.mehvarTitle, display: "mehvarTitle"},
        {label: Str.subAxis, value: row => <div className="d-flex flex-column ">
                {row.zirMehvars.map(zirMehvar => {
                    return (<div className="p-2 d-flex justify-content-start" key={zirMehvar.id}>
                        <span className="d-flex ">
                        <input name={zirMehvar.id} checked={checkboxState[zirMehvar.id]} onChange={(event) => changeIsAllowed(event, zirMehvar)} type="checkbox"/>
                       </span>
                        <span className="px-2">{zirMehvar.zirMehvarTitle}</span>
                    </div>)
                })}</div>, display: "zirMehvars"},
        ]
    useEffect(() => {
        const initialState = {};
        rows.forEach(row => {
            row.zirMehvars.forEach(item => {
                initialState[item.id] = item.isAllowed;
            });
        });
         setCheckboxState(initialState);
    }, [rows])

    useEffect(() => {
        getEvaluationPackages()
    }, [])
    const changeIsAllowed = async (event, zirMehvar) => {
        const { checked } = event.currentTarget;
        setCheckboxState(prevState => ({
            ...prevState,
            [zirMehvar.id]: checked
        }));
    }
    const saveIsAllowed = async () => {
        const result = await Api.put(ApiUrls.changeIsAllowedInVeriPack(), {
            zirmehvars: checkboxState
        })
        if (result.success) {
            MyAlert.success(Str.successOperation)
            getEvaluationPackages()
        }
    }
 const getEvaluationPackages = async () => {
    const result = await Api.get(ApiUrls.getEvPackageVerifiAssess(selectedAssessment.guid))
     if (result.success) {
         setRows(result.data)
     }
 }
 return(
    <div className="row">
        <div className="col-12 mb-2">
            <GridVerificationPackage
                columns={columns}
                rows={rows}
            />
        </div>
        <div className="col-12">
             <span className="btn btn-primary" onClick={() => {
                 saveIsAllowed()
             }}>{Str.save}</span>
        </div>
    </div>
 )
}
export default VerificationAssessment