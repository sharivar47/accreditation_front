import {useSelector} from "react-redux";
import {selectUserInfo} from "../redux/userInfoSlice";

const useGetUserInfo = () => {
    return useSelector(selectUserInfo)

}
export default useGetUserInfo