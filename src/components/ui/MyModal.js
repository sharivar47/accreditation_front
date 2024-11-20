import React, {useImperativeHandle, useState} from "react";
import Modal from "react-modal";
// interface IProp {
//     children: any;
//     size: 'xs'|'sm'|'md'|'lg';
//     title: string;
// }
Modal.setAppElement('#root');
const MyModal = React.forwardRef( (props, ref) => {
    const { children, size, title, classContainer = ""} = props
    const [isShow , setIsShow] = useState(false)

    useImperativeHandle(ref, () => ({
        closeModal() {
            setIsShow(false)
        },
        openModal() {
            setIsShow(true)
        },
    }));

    return (<Modal className={`modal-${size} ${classContainer}`} isOpen={isShow}>
        <div>
            <div className="d-flex justify-content-between modal-title custom-title">
                <div className="font-weight-bold">{title}</div>
                <div className="mb-3 close-container-modal"><i className="fa fa-1x fa-close cursor-pointer" onClick={() => setIsShow(false)}/></div>
            </div>
            <div className="modal-inner-content">
                {children}
            </div>
        </div>
    </Modal>)
})
export default MyModal
