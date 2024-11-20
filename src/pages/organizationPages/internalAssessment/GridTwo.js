import {Table} from "reactstrap";
import Pagination from "../../../components/grid/Pagination";
import PageSize from "../../../components/grid/PageSize";
import {useEffect, useState} from "react";
import Str from "../../../dev/localization";


const Grid = ({
                  columns,
                  rows,
                  totalCount,
                  goToPage,
                  getPageSize,
                  withFooter = true,
                  pageNumber,
              }) => {
    const [pageSize, setPageSize] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    useEffect(
        () => {
            window.addEventListener('scroll', handleScroll,  true);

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
           {
               withFooter && rows.length > 0 ? <div className="d-flex justify-content-end mb-2">
                   <Pagination
                       currentPage={currentPage}
                       totalCount={totalCount}
                       pageSize={pageSize}
                       onPageChange={(page) => {
                           goToPage(page)
                           setCurrentPage(page)
                       }}
                   />
               </div> : ""
           }
          <div className="react-grid-wrapper">
              <Table className="mb-0" striped={true} responsive={true} border={1}>
                  <thead>
                  <tr>
                      <th>{Str.row}</th>
                      {columns.map((item) => {
                          return(<th className={item.className ? item.className : ""}><span className="d-inline">{item.label}</span></th>)
                      })}
                  </tr>
                  </thead>
                  <tbody>
                  {rows.length > 0 ? (<>
                      {rows.map((item, i) => {
                          const r = ((pageNumber - 1) * pageSize) + (i + 1)
                          return(
                              <tr key={`mykey-${item.guid}`}>
                                  <td>{r}</td>
                                  {columns.map((column, index) => {
                                      return(
                                          <td className={column.className ? column.className : ""}>{column.value(item)}</td>
                                      )
                                  })}
                              </tr>
                          )
                      })}
                  </>) : (<tr><td colSpan={columns.length + 2}>موردی برای نمایش وجود ندارد</td></tr>)}
                  </tbody>
              </Table>
          </div>
           {withFooter && rows.length > 0 ? (
               <div className="mt-4 mb-3 row">
                   <div className="col-12 col-md-6">
                       <Pagination
                       currentPage={currentPage}
                       totalCount={totalCount}
                       pageSize={pageSize}
                       onPageChange={(page) => {
                           goToPage(page)
                           setCurrentPage(page)
                       }}
                   />
                   </div>
                   <div className="col-12 col-md-6 d-flex justify-content-end"><PageSize changePageSize={(ps) => {
                       setPageSize(ps)
                       getPageSize(ps)
                   }}/></div>
               </div>
           ) : ""}
       </div>
    )
}
export default Grid