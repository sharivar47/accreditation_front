import {Table} from "reactstrap";
import {useEffect, useState} from "react";
import Str from "../../../../../../dev/localization";


const GridVerificationPackage = ({
                               columns,
                               rows,
                               withRowCounter = true
                           }) => {
    useEffect(
        () => {
            window.addEventListener('scroll', handleScroll, true);

            return () => {
                window.removeEventListener('scroll', handleScroll, true);
            };
        },
        []
    );
    const handleScroll = () => {
        const headerHeight = 0;
        const thead = document.querySelector(".react-grid-wrapper thead");
        const tableHeight = document.querySelector(".react-grid-wrapper").getBoundingClientRect().y
        if (headerHeight > tableHeight) {
            thead.classList.add('tableSticky')
            if (tableHeight < 0) {
                thead.style.top = `${(Math.abs(tableHeight) + headerHeight - 1)}px`
            } else {
                thead.style.top = `${(headerHeight - tableHeight - 1)}px`
            }
        } else {
            thead.classList.remove('tableSticky')
            thead.style.top = "unset"
        }
    }

    return (
        <div>
            <div className="react-grid-wrapper">
                <Table className="mb-0" striped={true} responsive={true} border={1}>
                    <thead>
                    <tr>
                        {withRowCounter ? <th className="counter-column">{Str.row}</th> : ""}
                        {columns.map((item, index) => {
                            let classSticky = ''
                            switch (index) {
                                case 0 :
                                    classSticky = 'sticky-col verification-package-column';
                                    break;
                                case 1 :
                                    classSticky = 'sticky-col second-col';
                                    break;
                            }
                            return (<th className={classSticky}><span className="d-inline">{item.label}</span>
                            </th>)
                        })}
                    </tr>
                    </thead>
                    <tbody>
                    {rows.length > 0 ? (<>
                        {rows.map((item, i) => {
                            const r = i + 1
                            return (
                                <tr>
                                    {withRowCounter ? <td className="counter-column">{r}</td> : ""}
                                    {columns.map((column, index) => {
                                        let classSticky = ''
                                        switch (index) {
                                            case 0 :
                                                classSticky = 'sticky-col verification-package-column';
                                                break;
                                            case 1 :
                                                classSticky = 'sticky-col second-col';
                                                break;
                                        }
                                        return (
                                            <td className={classSticky}>{column.value(item)}</td>
                                        )
                                    })}
                                </tr>
                            )
                        })}
                    </>) : (<tr>
                        <td colSpan={columns.length + 2}>موردی برای نمایش وجود ندارد</td>
                    </tr>)}
                    </tbody>
                </Table>
            </div>
        </div>
    )
}
export default GridVerificationPackage