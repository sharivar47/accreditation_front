import {useSelector} from "react-redux";
import {selectToken} from "../redux/userInfoSlice";
import {jwtDecode} from "jwt-decode";

const useGetTokenInfo = () => {
    const userToken = useSelector(selectToken)
    return jwtDecode(userToken);
}
export default useGetTokenInfo