import Address from "../../../dev/helpers/Address";
import Str from "../../../dev/localization";
import {PermissionName} from "../../../dev/enums/PermissionName";

const evaluatorMenuItems = [
    {
        path: Address.addRoleToUser(),
        name: Str.profileInfo,
        icon: "profile.png",
        permissions: [PermissionName.viewArzyabMainPage],
    },
    {
        path: Address.myEvaluationForEvaluator(),
        name: Str.myEvaluation,
        icon: "evaluation.png",
        permissions: [PermissionName.viewArzyabMainPage],
    },
]
export default evaluatorMenuItems