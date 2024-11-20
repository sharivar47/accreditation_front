import Grid from "../../../../components/grid/Grid";
import Str from "../../../../dev/localization";
import {Link} from "react-router-dom";
import Address from "../../../../dev/helpers/Address";
import ApiUrls from "../../../../dev/service/ApiUrls";
import {useState} from "react";

const AssessmentHistory = () => {
    const [rows, setRows] = useState([]);

    const columns = [
        {label: Str.hospital, value: row => row.title, display: "title"},
        {label: Str.assessmentType, value: row => row.etebarDorehTitle, display: "accreditationTitle"},
        {label: Str.startDate, value: row => row.orgTypeTitle, display: "orgTitle"},
        {label: Str.endDate, value: row => row.sortOrder, display: "order"},
        {label: Str.supervisor, value: row => row.weightedCoefficient, display: "weightedCoefficient"},
        {label: Str.status, value: row => row.weightedCoefficient, display: "weightedCoefficient"},
        {label: Str.percentageRealization, value: row => row.weightedCoefficient, display: "weightedCoefficient"},
        {label: Str.changeProgram, value: row => <Link className="text-decoration-none" to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i className="fa fa-exchange-alt font-icon text-danger"/></Link>, display: ""},
        {label: Str.showCheckList, value: row => <Link className="text-decoration-none" to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i className="fa fa-exchange-alt font-icon text-danger"/></Link>, display: ""},
        {label: Str.manageAssessmentTeam, value: row => <Link className="text-decoration-none" to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i className="fa fa-exchange-alt font-icon text-danger"/></Link>, display: ""},
        {label: Str.determiningPackageMeasures, value: row => <Link className="text-decoration-none" to={Address.subAxises(ApiUrls.query({axisId: row.guid}))}><i className="fa fa-exchange-alt font-icon text-danger"/></Link>, display: ""},
        {label: Str.edit, value: row => (<Link to={Address.editAxis(row.guid)}><i className="fa fa-edit font-icon"/></Link>), display: ""},
        {label: Str.returnEditMode, value: row => (<Link to={Address.editAxis(row.guid)}><i className="fa fa-edit font-icon"/></Link>), display: ""},
    ]
    return(
        <Grid
            withFooter={false}
            expandableRow={false}
            columns={columns}
            rows={rows}
            totalCount={0}
            goToPage={(page) => console.log(page)}
            getPageSize={(ps) => console.log(ps)}
            checkable={false}
            pageNumber = {1}
            sorted={(state) => setRows(state)}
            sort={{key: "title", direction: "asc"}}
        />
    )
}
export default AssessmentHistory