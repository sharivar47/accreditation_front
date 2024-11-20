import {useSelector} from "react-redux";
import { selectUserInfo} from "../redux/userInfoSlice";

const useIsUserInfo = () => {
    const userInfo = useSelector(selectUserInfo)
    if (userInfo && userInfo.date && userInfo.date !== "") {
      return true
    } else {
        return false
    }
}
export default useIsUserInfo