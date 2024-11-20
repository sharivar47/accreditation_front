import Tooltip from 'rc-tooltip';
const MyTooltip = ({children, placement = "top", content}) => {
    return( <Tooltip
        placement={placement}
        overlay={content}
        mouseEnterDelay={0.2}
        mouseLeaveDelay={0.2}
        trigger="hover"
        arrowContent={<div className="rc-tooltip-arrow-inner"></div>}>{children}</Tooltip>)
}
export default MyTooltip