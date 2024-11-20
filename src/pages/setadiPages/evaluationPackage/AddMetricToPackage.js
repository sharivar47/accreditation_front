import MyLabel from "../../../components/form/MyLabel";
import Str from "../../../dev/localization";
import SimpleSelect from "../../../components/form/SimpleSelect";
import React, {useEffect, useState} from "react";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import TreeNode from "./TreeNode";
import {MyAlert} from "../../../components/ui/MyAlert";

const AddMetricToPackage = ({accreditationId, evPackage}) => {
    const [axises, setAxises] = useState([])
    const [selectedAxis, setSelectedAxis] = useState('')
    const [errorObj, setErrorObj] = useState({axis: "", metric: ""});
    const [treeData, setTreeData] = useState([])
    useEffect(() => {
        getAxises()
    }, [])
    const getAxises = async () => {
        const result = await Api.get(ApiUrls.selectListAxis(accreditationId))
        if (result.success) {
            const axisList = result.data.map(item => {
                return {label: item.title, value: item.guid}
            })
            setAxises(axisList)
        }
    }
    useEffect(() => {
        if (selectedAxis) {
            getHierarchy()
        }
    }, [selectedAxis])
    const getHierarchy = async () => {
        const result = await Api.get(ApiUrls.getHierarchyField(selectedAxis))
        if (result.success) {
            const filteredData = filterTreeData(result.data)
            setTreeData(filteredData)
            const result2 = await Api.get(ApiUrls.getSanjehField(evPackage.guid, ApiUrls.query({mehvarguid: selectedAxis})));
            if (result.success) {
                let updatedTreeData = markCheckedItems(filteredData, result2.data.map(item => item.guid));
                updatedTreeData = updateParentState(updatedTreeData, null);
                setTreeData(updatedTreeData);
            }
        }
    }
    const filterTreeData = (nodes) => {
        return nodes
            .map(node => {
                let filteredChildren = [];
                if (node.children && node.children.length > 0) {
                    filteredChildren = filterTreeData(node.children);
                }
                if (node.level === 1 && filteredChildren.some(child => child.level === 2)) {
                    return { ...node, children: filteredChildren };
                }
                if (node.level === 2 && filteredChildren.some(child => child.level === 3)) {
                    return { ...node, children: filteredChildren };
                }
                if (node.level === 3) {
                    return node;
                }
                return null;
            })
            .filter(node => node !== null);
    };


    const markCheckedItems = (data, checkedItems) => {
        return data.map(node => {
            if (checkedItems.includes(node.guid)) {
                node.checked = true;
            }
            if (node.children && node.children.length > 0) {
                node.children = markCheckedItems(node.children, checkedItems);
            }
            return node;
        });
    };

    const updateChildrenCheckedState = (children, isChecked) => {
        return children.map(child => ({
            ...child,
            checked: isChecked,
            indeterminate: false,
            children: child.children.length > 0 ? updateChildrenCheckedState(child.children, isChecked) : [],
        }));
    };
    const updateParentState = (nodes, parent) => {
        nodes.forEach(node => {
            if (node.children && node.children.length > 0) {
                node.children = updateParentState(node.children, node);
                const allChecked = node.children.every(child => child.checked);
                const someChecked = node.children.some(child => child.checked || child.indeterminate);

                node.checked = allChecked;
                node.indeterminate = !allChecked && someChecked;
            }
        });

        if (parent) {
            const allChecked = nodes.every(child => child.checked);
            const someChecked = nodes.some(child => child.checked || child.indeterminate);

            parent.checked = allChecked;
            parent.indeterminate = !allChecked && someChecked;
        }

        return nodes;
    };

    const handleCheck = (key, isChecked) => {
        const updateTree = (nodes, currentKey) => {
            return nodes.map((node, index) => {
                const nodeKey = currentKey ? `${currentKey}-${index}` : `${index}`;
                if (nodeKey == key) {
                    node.checked = isChecked;
                    node.indeterminate = false;
                    if (node.children) {
                        node.children = updateChildrenCheckedState(node.children, isChecked);
                    }
                } else if (node.children) {
                    node.children = updateTree(node.children, nodeKey);
                }
                return node;
            });
        };
        let newTreeData = updateTree([...treeData], '');
        newTreeData = updateParentState(newTreeData, null);
        setTreeData(newTreeData);
    };
    const checkLastLevelItems = (nodes) => {
        let foundChecked = false;
        const traverse = (nodes) => {
            for (const node of nodes) {
                if (!node.children || node.children.length === 0) {
                    if (node.checked) {
                        foundChecked = true;
                        return;
                    }
                }
                if (node.children) {
                    traverse(node.children);
                }
            }
        };
        traverse(nodes);
        return foundChecked;
    };
    useEffect(() => {
        if (selectedAxis) {
            setErrorObj((prevState) => ({
                ...prevState,
                axis: ""
            }));
        }
    }, [selectedAxis, treeData])
    const collectCheckedLastLevelChildren = (nodes) => {
        let checkedLastLevelChildren = [];
        const traverse = (nodes) => {
            nodes.forEach(node => {
                if (node.checked && (!node.children || node.children.length === 0)) {
                    checkedLastLevelChildren.push(node);
                }
                if (node.children) {
                    traverse(node.children);
                }
            });
        };
        traverse(nodes);
        return checkedLastLevelChildren;
    };

    const handleCollectChecked = async () => {
        if (selectedAxis) {
            const checkedLastLevelChildren = collectCheckedLastLevelChildren(treeData);
                const result = await Api.post(ApiUrls.addMetricToField(), {
                    fieldGuid: evPackage.guid,
                    sanjehGuids: checkedLastLevelChildren.map(item => item.guid)
                })
                if (result.success) {
                    MyAlert.success(Str.successAddMetricPackage)
                    setErrorObj({axis: "", metric: ""})
                }
        } else {
            setErrorObj((prevState) => ({
                ...prevState,
                axis: Str.requiredAxis
            }));
        }
    };

    return (<div className="row">
        <div className="col-12 row d-flex align-items-end mb-4">
            <div className="col-12 col-md-4">
                <MyLabel htmlFor="etebarDoreh" label={Str.axis} isRequired={true}/>
                <SimpleSelect name="etebarDoreh" options={axises} changeItem={(state) => {
                    setSelectedAxis(state)
                }}/>
                {errorObj.axis !== "" ? <span className="form-error__message">{errorObj.axis}</span> : ""}
            </div>
            <div className="col-12 col-md-8 d-flex justify-content-end">
                <button className="btn btn-save" onClick={() => handleCollectChecked()}>{Str.save}
                </button>
            </div>
        </div>
        <div className="col-12">
            {errorObj.metric !== "" ? <span className="form-error__message">{errorObj.metric}</span> : ""}
            <div className="form-wrapper border-dash-primary form-sanjeh-field">
                {treeData.length > 0 ? (treeData.map((rootNode, index) => (
                    <TreeNode key={index} node={rootNode} nodeKey={`${index}`} onCheck={(key, isCheck) => handleCheck(key, isCheck)}/>
                ))) : <div className="not-exist-item">{Str.notExist}</div>}
            </div>
        </div>
    </div>)
}
export default AddMetricToPackage