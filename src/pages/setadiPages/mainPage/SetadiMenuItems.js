import Address from "../../../dev/helpers/Address";
import Str from "../../../dev/localization";
import {PermissionName} from "../../../dev/enums/PermissionName";

let setadiMenuItems = [
    {
        path: Address.accreditationPeriod(),
        name: Str.accreditationPeriod,
        icon: "accreditation.png",
        permissions: [PermissionName.viewAccreditation],
    },
    {
        path: Address.userList(),
        name: Str.manageRolePermission,
        icon: "users.png",
        permissions: [PermissionName.viewAllUsers],
    },
    {
        path: Address.scheduleAssessment(),
        name: Str.scheduleAssessment,
        icon: "calender.png",
        permissions: [PermissionName.viewEvaluationPlaning],
    },
    {
        path: Address.manageOrgInfoStaff(),
        name: Str.manageOrganizationInfo,
        icon: "hospital.png",
        permissions: [PermissionName.viewOrgInfoByStaffUser],
    },
    {
        path: Address.profileInfo(),
        name: Str.profileInfo,
        icon: "profile.png",
        permissions: [PermissionName.viewEvaluationPlaning],
    },
    {
        path: Address.issuingCertificate(),
        name: Str.issuingCertificate,
        icon: "certificate.png",
        permissions: [],
    },
    {
        path: Address.executiveCommittee(),
        name: Str.executiveCommittee,
        icon: "committee.png",
        permissions: [],
    },
    {
        path: Address.periodicEvaluationReports(),
        name: Str.periodicEvaluationReports,
        icon: "report.png",
        permissions: [],
    },
    {
        path: Address.checkMetrics(),
        name: Str.checkMetrics,
        icon: "organization.png",
        permissions: [],
    },
    {
        path: Address.periodicResult(),
        name: Str.periodicResult,
        icon: "result.png",
        permissions: [],
    },
    {
        path: Address.reportChangeAssessment(),
        name: Str.reportChangeAssessment,
        icon: "change-report.png",
        permissions: [],
    },
    {
        path: Address.getMeetingMinutes(),
        name: Str.meetingMinutes,
        icon: "conversation.png",
        permissions: [PermissionName.viewEvaluationPlaning],
    },
 ]
 export default setadiMenuItems