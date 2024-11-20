import Address from "../../dev/helpers/Address";
import Str from "../../dev/localization";
import {PermissionName} from "../../dev/enums/PermissionName";

let universityMenuItems = [
    {
        path: Address.manageOrgInfoUni(),
        name: Str.manageInstituteInfo,
        icon: "organization.png",
        permissions: [PermissionName.viewOrgInfoByUniUser],
    },
    {
        path: Address.selfExpressionReview(),
        name: Str.selfReportReview,
        icon: "review.png",
        permissions: [PermissionName.viewUniversityMainPage],
    },
    {
        path: Address.reportPeriodicAssessment(),
        name: Str.periodicEvaluationReport,
        icon: "report.png",
        permissions: [PermissionName.viewUniversityMainPage],
    },
];
export default universityMenuItems