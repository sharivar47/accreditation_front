import {useSelector} from "react-redux";
import {selectToken} from "../redux/userInfoSlice";
import {jwtDecode} from "jwt-decode";

const useGetPermissions = () => {
    const userToken = useSelector(selectToken)
    const decodeToken = jwtDecode(userToken);
    if (decodeToken['Permissions']) {
        if (!Array.isArray(decodeToken['Permissions'])) {
            decodeToken['Permissions'] = [decodeToken['Permissions']];
        }
        return decodeToken['Permissions'];
    }
    return []
}
export default useGetPermissions