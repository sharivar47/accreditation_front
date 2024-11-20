import {useEffect, useState} from "react";

const TreeNode = ({ node, nodeKey, onCheck }) => {
    const [expanded, setExpanded] = useState(false);
    useEffect(() => {
        setExpanded(false)
    }, [node])
    const handleExpand = () => {
        setExpanded(!expanded);
    };

    const handleCheck = (e) => {
        onCheck(nodeKey, e.target.checked);
    };

    return (
        <div style={{ paddingRight: (node.level-1) * 20 + 'px' }}>
            <div className="p-1">
                {node.children.length > 0 ? <i className={`fa ${expanded ? 'fa-caret-down' : 'fa-caret-left'} cursor-pointer expand-field-icon`} onClick={handleExpand}/> : ""}
                <input
                    type="checkbox"
                    checked={node.checked}
                    ref={el => {
                        if (el) {
                            el.indeterminate = node.indeterminate;
                        }
                    }}
                    onChange={handleCheck}
                    className="ml-1 cursor-pointer"
                />
                <span style={{fontWeight: expanded ? 'bold' : 'normal', fontSize: "0.9rem"}}>
                 {node.title}
               </span>
            </div>
            {expanded && node.children && (
                <div>
                    {node.children.map((childNode, index) => (
                        <TreeNode key={nodeKey + '-' + index} node={childNode} nodeKey={nodeKey + '-' + index} onCheck={onCheck} />
                    ))}
                </div>
            )}
        </div>
    );
};
export default TreeNode