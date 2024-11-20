import Dashboard from "../pages/setadiPages/dashboard/Dashboard";
import PeriodList from "../pages/setadiPages/accreditationPeriod/PeriodList";
import CreateAccreditationPeriod from "../pages/setadiPages/accreditationPeriod/CreateAccreditationPeriod";
import AxisList from "../pages/setadiPages/axis/AxisList";
import CreateAxis from "../pages/setadiPages/axis/CreateAxis";
import EditAxis from "../pages/setadiPages/axis/EditAxis";
import SubAxisList from "../pages/setadiPages/subAxis/SubAxisList";
import EditSubAxis from "../pages/setadiPages/subAxis/EditSubAxis";
import CreateSubAxis from "../pages/setadiPages/subAxis/CreateSubAxis";
import StandardList from "../pages/setadiPages/standard/StandardList";
import CreateStandard from "../pages/setadiPages/standard/CreateStandard";
import InternalAssessmentDetail from "../pages/organizationPages/internalAssessment/InternalAssessmentDetail";
import AssessmentPlanning from "../pages/setadiPages/assessment/AssessmentPlanning";
import MetricList from "../pages/setadiPages/metrics/MetricList";
import CreateMetric from "../pages/setadiPages/metrics/CreateMetric";
import AssessmentManagement from "../pages/setadiPages/assessment/management/AssessmentManagement";
import UserList from "../pages/setadiPages/user/UserList";
import MenuPage from "../pages/organizationPages/mainPage/MenuPage";
import InternalAssessmentList from "../pages/organizationPages/internalAssessment/InternalAssessmentList";
import ReportCard from "../pages/organizationPages/reportCard/ReportCard";
import HospitalProfile from "../pages/organizationPages/hospitalProfile/HospitalProfile";
import MainPage from "../pages/setadiPages/mainPage/MainPage";
import Address from "./helpers/Address";
import Str from "./localization";
import InstituteInfo from "../pages/setadiPages/instituteInfo/InstituteInfo";
import IssuingCertificate from "../pages/setadiPages/issuingCertificate/IssuingCertificate";
import ExecutiveCommittee from "../pages/setadiPages/committee/ExecutiveCommittee";
import EvaluationReport from "../pages/setadiPages/evaluationReport/EvaluationReport";
import NonEvaluationMetrics from "../pages/setadiPages/nonEvaluableMetric/NonEvaluationMetrics";
import PeriodicResult from "../pages/setadiPages/perodicResult/PeriodicResult";
import ChangeEvaluationList from "../pages/setadiPages/changeEvaluation/ChangeEvaluationList";
import UniversityMainPage from "../pages/universityPage/UniversityMainPage";
import SelfExpressionList from "../pages/universityPage/selfExpression/SelfExpressionList";
import PeriodicAssessmentReport from "../pages/universityPage/reportAssessment/PeriodicAssessmentReport";
import EvaluatorMainPage from "../pages/evaluatorPage/mainPage/EvaluatorMainPage";
import MyEvaluationList from "../pages/evaluatorPage/myEvaluation/MyEvaluationList";
import EvaluationPackage from "../pages/setadiPages/evaluationPackage/EvaluationPackage";
import AddRoleOrganizationUser from "../pages/organizationPages/user/AddRoleOrganizationUser";
import AllRoleUser from "../pages/organizationPages/user/AllRoleUser";
import Profile from "../pages/setadiPages/profile/Profile";
import {PermissionName} from "./enums/PermissionName";
import AddOrganizationUsers from "../pages/organizationPages/organizationUsers/AddOrganizationUsers";
import SelfExpressionOrgList from "../pages/universityPage/selfExpression/SelfExpressionOrg/SelfExpressionOrgList";
import EvaluationPackageList from "../pages/evaluatorPage/myEvaluation/packages/EvaluationPackageList";
import MeetingMinutes from "../pages/setadiPages/meetingMinutes/MeetingMinutes";
import ManageOrgInfoForUni from "../pages/universityPage/manageOrgInfo/ManageOrgInfoForUni";
import ManageOrgInfoStaff from "../pages/setadiPages/manageOrgInfoStaff/ManageOrgInfoStaff";

let routes = [
  {
    path: Address.dashboard(),
    name: "Dashboard",
    rtlName: Str.dashboard,
    icon: " fa fa-dashboard",
    component: <Dashboard />,
    isMenu: true,
    permissions: [],
  },
  {
    path: Address.accreditationPeriod(),
    name: "accreditationPeriod",
    rtlName: Str.accreditationPeriod,
    icon: " fa fa-pen",
    component: <PeriodList />,
    isMenu: true,
    permissions: [PermissionName.viewAccreditation],
  },
  {
    path: Address.createAccreditationPeriod(),
    name: "accreditationPeriod",
    rtlName: Str.createAccreditation,
    icon: " fa fa-pen",
    component: <CreateAccreditationPeriod />,
    isMenu: false,
    permissions: [PermissionName.viewAccreditation],
  },
  {
    path: Address.getAxises(""),
    name: "axisList",
    rtlName: Str.axisList,
    icon: " fa fa-pen",
    component: <AxisList />,
    isMenu: false,
    permissions: [PermissionName.viewAxis],
  },
  {
    path: Address.createAxis(""),
    name: "createAxis",
    rtlName: Str.createAxis,
    icon: " fa fa-pen",
    component: <CreateAxis />,
    isMenu: false,
    permissions: [PermissionName.viewAxis],
  },
  {
    path: "/axises/edit/:id",
    name: "editAxis",
    rtlName: Str.editAxis,
    icon: " fa fa-pen",
    component: <EditAxis />,
    isMenu: false,
    permissions: [PermissionName.viewAxis],
  },
  {
    path: Address.subAxises(""),
    name: "subAxis",
    rtlName: Str.subAxis,
    icon: " fa fa-pen",
    component: <SubAxisList />,
    isMenu: false,
    permissions: [PermissionName.viewSubAxis],
  },
  {
    path: "/sub-axises/edit/:id",
    name: "editSubAxis",
    rtlName: Str.editSubAxis,
    icon: " fa fa-pen",
    component: <EditSubAxis />,
    isMenu: false,
    permissions: [PermissionName.viewSubAxis],
  },
  {
    path: Address.createSubAxis(""),
    name: "createSubAxis",
    rtlName: Str.createSubAxis,
    icon: " fa fa-pen",
    component: <CreateSubAxis />,
    isMenu: false,
    permissions: [PermissionName.viewSubAxis],
  },
  {
    path: Address.standards(""),
    name: "standards",
    rtlName: Str.standards,
    icon: " fa fa-pen",
    component: <StandardList />,
    isMenu: false,
    permissions: [PermissionName.viewStandards],
  },
  {
    path: Address.createStandard(""),
    name: "createStandard",
    rtlName: Str.createStandard,
    icon: " fa fa-pen",
    component: <CreateStandard />,
    isMenu: false,
    permissions: [PermissionName.viewStandards],
  },
  {
    path: Address.internalAssessmentDetail(),
    name: "internalAssessmentDetail",
    rtlName: Str.detailInternalAssessment,
    icon: " fa fa-pen",
    component: <InternalAssessmentDetail />,
    isMenu: false,
    permissions: [PermissionName.viewInternalAssessmentList],
  },
  {
    path: Address.scheduleAssessment(),
    name: "assessments",
    rtlName: Str.scheduleAssessment,
    icon: " fa fa-pen",
    component: <AssessmentPlanning />,
    isMenu: true,
    permissions: [PermissionName.viewEvaluationPlaning],
  },
  {
    path: Address.getMetrics(),
    name: "metrics",
    rtlName: Str.metrics,
    icon: " fa fa-gauge",
    component: <MetricList />,
    isMenu: false,
    permissions: [PermissionName.viewMetric],
  },
  {
    path: Address.createMetric(),
    name: "create metric",
    rtlName: Str.createMetric,
    icon: " fa fa-gauge",
    component: <CreateMetric />,
    isMenu: false,
    permissions: [PermissionName.viewMetric],
  },
  {
    path: Address.assessmentManagement(""),
    name: "assessmentManagement",
    rtlName: Str.assessmentManagement,
    icon: " fa fa-gauge",
    component: <AssessmentManagement />,
    isMenu: false,
    permissions: [PermissionName.viewEvaluationPlaning],
  },
  {
    path: Address.userList(),
    name: "addUserRole",
    rtlName: Str.manageRolePermission,
    icon: " fa fa-users",
    component: <UserList />,
    isMenu: true,
    permissions: [PermissionName.viewAllUsers],
  },
  {
    path: "/organization-main-page",
    name: "organizationPage",
    rtlName: Str.mainPageOrganizationUser,
    icon: " fa fa-users",
    component: <MenuPage />,
    isMenu: true,
    permissions: [PermissionName.viewOrgMainPage],
  },
  {
    path: Address.internalAssessmentList(),
    name: "internalAssessment",
    rtlName: Str.internalAssessmentList,
    icon: " fa fa-users",
    component: <InternalAssessmentList />,
    isMenu: false,
    permissions: [PermissionName.viewInternalAssessmentList],
  },
  {
    path: "/hospital-report-card",
    name: "hospitalReportCard",
    rtlName: "کارنامه های بیمارستان",
    icon: " fa fa-users",
    component: <ReportCard />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.organizationInfo(),
    name: "instituteProfile",
    rtlName: Str.instituteInfo,
    icon: "fa fa-hospital",
    component: <HospitalProfile />,
    isMenu: true,
    permissions: [PermissionName.viewOrgInfo],
  },
  {
    path: Address.mainPageUserSetadi(),
    name: "mainPage",
    rtlName: Str.mainPageUserSetadi,
    icon: "fa fa-home",
    component: <MainPage />,
    isMenu: true,
    permissions: [PermissionName.viewStaffMainPage],
  },
  {
    path: Address.manageInstituteInfo(),
    name: "manageInstituteInfo",
    rtlName: Str.manageInstituteInfo,
    icon: "fa fa-home",
    component: <InstituteInfo />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.issuingCertificate(),
    name: "issuingCertificate",
    rtlName: Str.issuingCertificate,
    icon: "fa fa-home",
    component: <IssuingCertificate />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.executiveCommittee(),
    name: "executiveCommittee",
    rtlName: Str.executiveCommittee,
    icon: "fa fa-home",
    component: <ExecutiveCommittee />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.periodicEvaluationReports(),
    name: "periodicEvaluationReport",
    rtlName: Str.periodicEvaluationReports,
    icon: "fa fa-home",
    component: <EvaluationReport />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.checkMetrics(),
    name: "nonEvaluationMetric",
    rtlName: Str.checkMetrics,
    icon: "fa fa-home",
    component: <NonEvaluationMetrics />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.periodicResult(),
    name: "periodicResult",
    rtlName: Str.periodicResult,
    icon: "fa fa-home",
    component: <PeriodicResult />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.reportChangeAssessment(),
    name: "reportChangeAssessment",
    rtlName: Str.reportChangeAssessment,
    icon: "fa fa-home",
    component: <ChangeEvaluationList />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.userUniversity(),
    name: "userUniversity",
    rtlName: Str.homeUserUniversity,
    icon: "fa fa-home",
    component: <UniversityMainPage />,
    isMenu: true,
    permissions: [PermissionName.viewUniversityMainPage],
  },
  {
    path: Address.manageOrgInfoUni(),
    name: "manageOrgInfo",
    rtlName: Str.manageInstituteInfo,
    icon: "fa fa-home",
    component: <ManageOrgInfoForUni />,
    isMenu: false,
    permissions: [PermissionName.viewOrgInfoByUniUser],
  },
  {
    path: Address.manageOrgInfoStaff(),
    name: "manageOrgInfo",
    rtlName: Str.manageInstituteInfo,
    icon: "fa fa-home",
    component: <ManageOrgInfoStaff />,
    isMenu: false,
    permissions: [PermissionName.viewOrgInfoByStaffUser],
  },
  {
    path: Address.selfExpressionReview(),
    name: "selfExpression",
    rtlName: Str.selfReportReview,
    icon: "fa fa-home",
    component: <SelfExpressionList />,
    isMenu: false,
    permissions: [PermissionName.viewUniversityMainPage],
  },
  {
    path: Address.selfExpressionOrg(),
    name: "selfOrgExpression",
    rtlName: Str.selfReportReview,
    icon: "fa fa-home",
    component: <SelfExpressionOrgList />,
    isMenu: false,
    permissions: [PermissionName.viewUniversityMainPage],
  },
  {
    path: Address.reportPeriodicAssessment(),
    name: "reportPeriodic",
    rtlName: Str.periodicEvaluationReports,
    icon: "fa fa-home",
    component: <PeriodicAssessmentReport />,
    isMenu: false,
    permissions: [],
  },
  {
    path: Address.evaluatorMainPage(),
    name: "evaluatorMainPage",
    rtlName: Str.evaluatorMainPage,
    icon: "fa fa-home",
    component: <EvaluatorMainPage />,
    isMenu: true,
    permissions: [
        PermissionName.viewArzyabMainPage
    ],
  },
  {
    path: Address.myEvaluationForEvaluator(),
    name: "myEvaluation",
    rtlName: Str.myEvaluation,
    icon: "fa fa-home",
    component: <MyEvaluationList />,
    isMenu: false,
    permissions: [PermissionName.viewArzyabMainPage],
  },
  {
    path: Address.myEvaluationPackage(),
    name: "myEvaluationPackage",
    rtlName: Str.evaluationOperation,
    icon: "fa fa-home",
    component: <EvaluationPackageList />,
    isMenu: false,
    permissions: [PermissionName.viewArzyabMainPage],
  },
  {
    path: Address.evaluationPackage(),
    name: "evaluationPackage",
    rtlName: Str.evaluationPackage,
    icon: "fa fa-home",
    component: <EvaluationPackage />,
    isMenu: true,
    permissions: [PermissionName.viewEvaluationPackage],
  },
  {
    path: Address.getOrganizationUser(),
    name: "organizationUser",
    rtlName: Str.organizationUser,
    icon: "fa fa-home",
    component: <AllRoleUser />,
    isMenu: true,
    permissions: [PermissionName.viewOrganizationUsers],
  },
  {
    path: Address.addOrgUser(),
    name: "organizationUser",
    rtlName: Str.addRoleUser,
    icon: "fa fa-home",
    component: <AddRoleOrganizationUser />,
    isMenu: false,
    permissions: [PermissionName.viewOrganizationUsers],
  },
  {
    path: Address.profileInfo(),
    name: "profileInfo",
    rtlName: Str.profileInfo,
    icon: "fa fa-home",
    component: <Profile />,
    isMenu: false,
    permissions: [PermissionName.viewEvaluationPlaning],
  },
  {
    path: Address.addOrganizationUsers(),
    name: "addOrganizationUsers",
    rtlName: Str.addOrganizationUser,
    icon: "fa fa-home",
    component: <AddOrganizationUsers />,
    isMenu: false,
    permissions: [PermissionName.viewOrganizationUsers],
  },
  {
    path: Address.getMeetingMinutes(),
    name: "meetingMinutes",
    rtlName: Str.meetingMinutes,
    icon: "fa fa-home",
    component: <MeetingMinutes />,
    isMenu: false,
    permissions: [PermissionName.viewEvaluationPlaning],
  },
];
export default routes;
