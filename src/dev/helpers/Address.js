export default class Address {
    static dashboard() {
        return '/dashboard'
    }
    static accreditationPeriod() {
        return '/accreditations'
    }
    static createAccreditationPeriod() {
        return '/accreditations/create'
    }
    static editAccreditationPeriod(id) {
        return `/accreditations/edit/${id}`
    }
    static getAxises(query) {
        return `/axises${query}`
    }
    static createAxis(query) {
        return `/axises/create${query}`
    }
    static editAxis(id, query) {
        return `/axises/edit/${id}${query}`
    }
    static createSubAxis(query) {
        return `/sub-axises/create${query}`
    }
    static editSubAxis(id, query) {
        return `/sub-axises/edit/${id}${query}`
    }
    static subAxises(query) {
        return `/sub-axises${query}`
    }
    static standards(query) {
        return `/standards${query}`
    }
    static createStandard(query) {
        return `/standards/create${query}`
    }
    static editStandard(id, query) {
        return `/standards/edit/${id}${query}`
    }
    static createMetric(query = "") {
        return `/metrics/create${query}`
    }
    static assessmentManagement(query) {
        return `/assessment-management${query}`
    }
    static addRoleToUser() {
        return '/add-user-role'
    }
    static userList() {
        return '/users'
    }
    static reportCard() {
        return '/hospital-report-card'
    }
    static scheduleAssessment() {
        return '/schedule-assessments'
    }
    static manageOrgInfoUni() {
        return '/manage-org-info-uni'
    }
    static manageOrgInfoStaff() {
        return '/manage-org-info-staff'
    }
    static profileInfo() {
        return '/profile-info'
    }
    static issuingCertificate() {
        return '/issuing-certificate'
    }
    static executiveCommittee() {
        return '/executive-committee'
    }
    static periodicEvaluationReports() {
        return '/periodic-internalAssessment-reports'
    }
    static checkMetrics() {
        return '/check-metrics'
    }
    static periodicResult() {
        return '/periodic-result'
    }
    static reportChangeAssessment() {
        return '/report-change-assessment'
    }
    static manageInstituteInfo() {
        return '/manage-institute-info'
    }
    static selfExpressionReview() {
        return '/self-expression'
    }
    static reportPeriodicAssessment() {
        return '/report-periodic-assessment'
    }
    static userUniversity() {
        return '/user-university-mainPage'
    }
    static myEvaluationForEvaluator() {
        return '/my-evaluation-evaluator'
    }
    static myEvaluationPackage(query = "") {
        return `/MyEvaluation/Print${query}`
    }
    static evaluatorMainPage() {
        return '/evaluator-main-page'
    }
    static selectRoleInLogin() {
        return '/select-role-login'
    }
    static getMetrics(query = "") {
        return `/metrics${query}`
    }
    static editMetric(id, query = "") {
        return `/metrics/edit/${id}${query}`
    }
    static evaluationPackage() {
        return '/internalAssessment-package'
    }
    static getOrganizationUser() {
        return '/organization-users'
    }
    static addOrgUser() {
        return '/add-org-role-user'
    }
    static internalAssessmentList() {
        return '/internal-assessment-list'
    }
    static internalAssessmentDetail(query = "") {
        return `/internal-assessment-detail${query}`
    }
    static organizationInfo() {
        return '/organization-info'
    }
    static mainPageUserSetadi() {
        return '/main-page'
    }
    static addOrganizationUsers() {
        return '/add-organization-users'
    }
    static selfExpressionOrg(query = "") {
        return `/self-expression-org${query}`
    }
    static getMeetingMinutes() {
        return `/meeting-minutes`
    }


}