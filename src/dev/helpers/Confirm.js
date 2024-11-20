import {confirmAlert} from "react-confirm-alert";
import ConfirmBox from "../../components/ui/ConfirmBox";

class Confirm {
    static showConfirm(title, body, confirmAction) {
        return confirmAlert({
            customUI: ({ onClose }) => <ConfirmBox body={body} title={title} confirmAction={() => confirmAction()} onClose={() => onClose()}/>,
            overlayClassName: "custom-confirm-overlay"
        });
    }
}
export default Confirm