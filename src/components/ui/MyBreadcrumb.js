import {Link, useLocation, useSearchParams} from 'react-router-dom'
import routes from "../../dev/routes";
import {useEffect, useState} from "react";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import {BreadcrumbType} from "../../dev/enums/BreadcrumbType";
import Address from "../../dev/helpers/Address";
const MyBreadcrumb = () => {
    const [type, setType] = useState({})
    const [searchParams] = useSearchParams();
    const getRouteName = (pathname, routes) => {
        const currentRoute = routes.find((route) => route.path === pathname)
        return currentRoute ? currentRoute.rtlName : false
    }
    const getBreadcrumbs = (location) => {
        const breadcrumbs = []
        location.split('/').reduce((prev, curr, index, array) => {
            const currentPathname = `${prev}/${curr}`
            const routeName = getRouteName(currentPathname, routes)
            routeName &&
            breadcrumbs.push({
                pathname: currentPathname,
                name: routeName,
                active: index + 1 === array.length,
            })
            return currentPathname
        })
        return breadcrumbs
    }
    const currentUrl = useLocation().pathname;
    const breadcrumbs = getBreadcrumbs(currentUrl)
    const [breadcrumbs2, setBreadcrumbs2] = useState([])

    useEffect(() => {
        if (Object.keys(type).length) {
            getBreadcrumbs2()
        } else {
            setBreadcrumbs2([])
        }
    }, [type])

    const path = window.location.pathname
    useEffect(() => {
        getBreadcrumbData()
    }, [path])
    const getBreadcrumbData = () => {
        const segments = removeSlashes(path).split('/')
        switch (segments[0]) {
            case 'accreditations':
              setType({id: "", type: ""})
                break;
            case 'axises':
                const accreditationId = searchParams.get('accreditationId')
                setType({id: accreditationId, type: BreadcrumbType.accreditation})
                break;
            case 'sub-axises':
                const axisId = searchParams.get('axisId')
                setType({id: axisId, type: BreadcrumbType.axis})
                break;
            case 'standards':
                const subAxisId = searchParams.get('subAxisId')
                setType({id: subAxisId, type: BreadcrumbType.subAxis})
                break;
            case 'metrics':
                const standardId = searchParams.get('standardId')
                setType({id: standardId, type: BreadcrumbType.standard})
                break;
            default :
                setType({})
        }
    }
    const removeSlashes = (url) => {
        return url.replace(/^\/+|\/+$/g, '');
    }

    const getBreadcrumbs2 = async() => {
        const result = await Api.get(ApiUrls.getBreadcrumb(ApiUrls.query({GUID: type.id, GuidType: type.type})))
        if (result.success) {
            setBreadcrumbs2(result.data.length > 0 ? result.data.reverse() : [])
        } else {
            setBreadcrumbs2([])
        }
    }
    const getBreadcrumbLink = (item) => {
        switch(item.guidType) {
            case BreadcrumbType.accreditation :
                return Address.accreditationPeriod()
            case BreadcrumbType.axis:
                const f = breadcrumbs2.find(item => item.guidType === BreadcrumbType.accreditation)
                return Address.getAxises(ApiUrls.query({accreditationId: f.guid}))
            case BreadcrumbType.subAxis:
                const b = breadcrumbs2.find(item => item.guidType === BreadcrumbType.axis)
                return Address.subAxises(ApiUrls.query({axisId: b.guid}))
            case BreadcrumbType.standard:
                const c = breadcrumbs2.find(item => item.guidType === BreadcrumbType.subAxis)
                return Address.standards(ApiUrls.query({subAxisId: c.guid}))
            case BreadcrumbType.metric:
                const d = breadcrumbs2.find(item => item.guidType === BreadcrumbType.standard)
                return Address.getMetrics(ApiUrls.query({standardId: d.guid}))
            default :
                return ""
        }
    }
    return (
        <>
            {
               breadcrumbs2.length > 0 ?  <nav className="breadcrumb-wrapper">
                   {breadcrumbs2.map((item, index) => (
                       <>
                           {item.guidType === BreadcrumbType.orgType ? <><i className="fa fa-home px-1"/><span className="text-dark font-weight-bold">{item.title}</span></> : <Link className="breadcrumb-link" to={getBreadcrumbLink(item)}>
                               {item.title}
                           </Link>}
                           {breadcrumbs2.length === index + 1 ? "" : <span className="px-1"><i className="fa fa-angle-left arrow"/></span>}
                       </>
                   ))}
               </nav> : <nav className="breadcrumb-wrapper">
                    {currentUrl !== '/dashboard' ? (<><Link to="/dashboard"><i className="fa fa-home px-1"/>داشبورد</Link><span className="px-1"><i className="fa fa-angle-left arrow"/></span></>) : ""}
                    {breadcrumbs.map((item, index) => (
                        <>
                            <Link className={item.active ? 'active' : ''} to={item.pathname}
                            >
                                {item.pathname === '/dashboard' ? (<i className="fa fa-home px-1"/>) : ""}
                                {item.name}
                            </Link>
                            {breadcrumbs.length === index + 1 ? "" : <span className="px-1"><i className="fa fa-angle-left arrow"/></span>}
                        </>
                    ))}
                </nav>
            }
        </>
    );
}
export default MyBreadcrumb