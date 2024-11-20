import Address from "../../../dev/helpers/Address";
import Str from "../../../dev/localization";
import {PermissionName} from "../../../dev/enums/PermissionName";

let organizationMenuItems = [
    {
        path: Address.addOrganizationUsers(),
        name: Str.addOrganizationUser,
        icon: "users.png",
        permissions: [PermissionName.viewOrganizationUsers],
    },
    {
        path: Address.internalAssessmentList(),
        name: Str.internalAssessment,
        icon: "evaluation.png",
        permissions: [PermissionName.viewInternalAssessmentList],
    },
    {
        path: Address.reportCard(),
        name: Str.reportCard,
        icon: "certificate.png",
        permissions: [],
    },
]
export default organizationMenuItems