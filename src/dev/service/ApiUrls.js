export default class ApiUrls {
    static query(parameters) {
        return '?' + new URLSearchParams(parameters).toString()
    }
    static getPosts() {
        return '/posts'
    }
    static getCredibilityList(query) {
        return `etebar-doreh/list${query}`
    }
    static getOrgType() {
        return 'org-type/select-list'
    }
    static saveAccreditationPeriod() {
        return 'etebar-doreh'
    }
    static deleteAccreditationPeriod(id) {
        return `etebar-doreh/${id}`
    }
    static getAccreditation(id) {
        return `EtebarDoreh/${id}`
    }
    static editAccreditation(id) {
        return `etebar-doreh/${id}`
    }
    static changeStatusAccreditationPeriod(id) {
      return `etebar-doreh/logical-Delete/${id}`
    }
    static login() {
        return 'user/login'
    }
    static getAxises(id, query) {
        return `mehvar/list/${id}${query}`
    }
    static createAxis() {
        return 'mehvar'
    }
    static changeStatusAxis(id) {
        return `Mehvar/logical-delete/${id}`
    }
    static editAxis(id) {
        return `mehvar/${id}`
    }
    static getAxis(id) {
        return `mehvar/${id}`
    }
    static getSelectAccreditation(id) {
        return `etebar-doreh/select-list/${id}`
    }
    static getSubAxises(id, query) {
        return `zirmehvar/list/${id}${query}`
    }
    static changeStatusSubAxis(id) {
        return `zirmehvar/logical-delete/${id}`
    }
    static createSubAxis() {
        return 'zirmehvar'
    }
    static getSubAxis(id) {
        return `zirmehvar/${id}`
    }
    static editSubAxis(id) {
        return `zirmehvar/edit/${id}`
    }
    static changeStatusStandard(id) {
        return `standard/logical-delete/${id}`
    }
    static getStandards(subAxisId, query) {
        return `standard/list/${subAxisId}${query}`
    }
    static getStandard(id) {
        return `getbyid/${id}`
    }
    static editStandard(id) {
        return `standard/${id}`
    }
    static createStandard() {
        return 'standard'
    }
    static getAssessments(query) {
        return `organization/select-list${query}`
    }
    static getUserByNationalCode(nationalCode) {
        return `GetByNationalCode/${nationalCode}`
    }
    static getRoles() {
      return `GetAllRoles`
    }
    static getStates() {
        return 'ostan/select-list'
    }
    static getTowns(ostanId) {
        return `shahrestan/select-list/${ostanId}`
    }
    static getParts(shahrestanId) {
        return `bakshlocation/select-list/${shahrestanId}`
    }
    static getCities(bakhshId) {
        return `shahr/select-list/${bakhshId}`
    }
    static getUsersRoles(query) {
        return `GetAllRoleUser${query}`
    }
    static getUsers(query) {
        return `GetAllUsers${query}`
    }
    static getUniversitySelectList(query) {
        return `university/select-list${query}`
    }
    static getAssessmentType() {
        return 'instancetype/select-list'
    }
    static getRolesInLogin(query) {
        return `GetListRoleUserUniversity${query}`
    }
    static getTokenLogin(query) {
        return `EnterByRole${query}`
    }
    static getAssessmentsInType(query) {
        return `accreditationalInstance/list${query}`
    }
    static getOrganizationDetail(id) {
        return `organizationByGuid/${id}`
    }
    static saveAssessment() {
        return 'accreditationalInstance'
    }
    static getBaseAssessment(query) {
        return `accreditationalInstancepayeh/select-list${query}`
    }
    static getAssessmentTeam(query) {
        return `evaluationarzyab/list${query}`
    }
    static getSubAxisSelectList(axisId) {
        return `zirmehvar/select-list/${axisId}`
    }
    static getStandardSelectList(subAxisId) {
        return `Standard/select-list/${subAxisId}`
    }
    static getAssessmentRoutes(query) {
        return `fieldsaccreditation${query}`
    }
    static addAssessmentTeam() {
        return 'evaluationarzyab'
    }
    static editAssessmentTeam(id) {
        return `evaluationarzyab/edit/${id}`
    }
    static getMetrics(id) {
       return `Sanjeh/list/${id}`
    }
    static addMetric() {
        return 'Sanjeh'
    }
    static getMetricLevel() {
        return 'sanjehlevel/list'
    }
    static editMetric(id) {
        return `sanjeh/edit/${id}`
    }
    static getMetric(id) {
        return `Sanjeh/${id}`
    }
    static changeStatus(id) {
        return `sanjeh/logical-delete/${id}`
    }
    static searchUser(query) {
        return `SearchUser${query}`
    }
    static getEnvStandards(accreditationId) {
        return `environment-standard/${accreditationId}`
    }
    static saveMetricEnvStandard() {
        return 'Add-Sanjeh-environment-Standard'
    }
    static getMetricEnvStandards(metricId) {
        return `GetBy/${metricId}`
    }
    static addRoleToUser() {
        return 'AddRoleUser'
    }
    static getAssessmentById(id) {
        return `accreditationalInstance/getbyid/${id}`
    }
    static editAssessment(id) {
        return `accreditationalInstance/edit/${id}`
    }
    static deleteEvaluator(id) {
        return `evaluationarzyab/${id}`
    }
    static deleteAssessment(id) {
        return `accreditationalInstance/delete/${id}`
    }
    static addMetricNa() {
        return 'Add-NotNa-Sanjeh'
    }
    static getTendencyInMetric(metricId) {
        return `Get/OrgGerayeshes/${metricId}`
    }
    static getTendenciesOfOrgType(query) {
        return `orggerayeshByOrgType/select-list${query}`
    }
    static getTendenciesSelectList() {
        return `orggerayesh/select-list`
    }
    static getBreadcrumb(query) {
        return `BreadCrumb${query}`
    }
    static editUser() {
     return 'EditRoleUser'
    }
    static getAllUniversity() {
        return `GetAllUniversity`
    }
    static addEvaluationPackage() {
        return 'Add-Field'
    }
    static getAllInstitute() {
        return 'organization/select-list'
    }
    static getOrganizationUserRoles() {
        return 'GetRoleInHospital'
    }
    static getEvaluationPackages(etebarDorehId, query) {
        return `Get/List-Field/By/${etebarDorehId}${query}`
    }
    static getHierarchyField(mehvarId) {
        return `Get/Hierarchy/${mehvarId}`
    }
    static addMetricToField() {
        return 'AddSanjehField'
    }
    static selectListAxis(accreditationId){
        return `mehvar/select-List/${accreditationId}`
    }
    static getSanjehField(fieldId, query) {
        return `Get/By/${fieldId}${query}`
    }
    static getOrganizationUsers(query) {
        return`GetAllRoleUserOrganization${query}`
    }
    static editOrgRoleUser() {
        return 'EditRoleOrganization'
    }
    static saveUserInfo() {
        return 'Add/UserInfo'
    }
    static getCityByState(stateId) {
        return `shahr/Get-List/${stateId}`
    }
    static getUserInfo() {
        return `Get/UserInfo/By`
    }
    static editUserInfo(userInfoId) {
        return `Edit/UserInfo/${userInfoId}`
    }
    static addEducationInfo() {
        return 'Add/Tahsilat'
    }
    static getEducationFields(levelId) {
        return `Get/List/Reshteh/${levelId}`
    }
    static getEducationLevel() {
        return 'Get/List/MaghtaTahsili'
    }
    static fileUpload() {
        return `upload`
    }
    static downloadFile(FileName) {
        return `Download/${FileName}`
    }
    static getFileInfo(fileName) {
        return `GetFileInfo/${fileName}`
    }
    static deleteFile(query) {
        return `Delete${query}`
    }
    static getCurrentUserInfo() {
        return `CurrentUserInfo`
    }
    static getEducationInfo() {
        return `Get/Tahsilat`
    }
    static editEducationInfo(tahsilatGuid) {
      return `Edit/Tahsilat/${tahsilatGuid}`
    }
    static addCourse() {
        return 'Add/UserDoreh'
    }
    static getListDorehType() {
        return 'Get/List/DorehAmoozeshi'
    }
    static getCourseList() {
        return `Get/UserDoreh/By`
    }
    static editCourse(userDorehGuid) {
        return `Edit/UserDoreh/${userDorehGuid}`
    }
    static addCareerRecord() {
        return 'Add/SavabeghShoghli'
    }
     static getOrganizations() {
            return 'Get/List/Sazman'
     }
     static getPosition() {
        return 'Get/List/Semat'
     }
     static organizationType() {
        return 'Get/List/NoeKhedmat'
     }
     static cooperationModel() {
        return 'Get/List/HamkariModel'
     }
     static getCareerRecords() {
        return `Get/SavabeghShoghli/By/Guid`
     }
     static editCareerRecord(savabeghShoghliGuid) {
        return `Edit/SavabeghShoghli/${savabeghShoghliGuid}`
     }
     static getInternalAssessmentsByAccreditation(query) {
        return `GetAccreditationInstanceByEtebarDorehId${query}`
     }
     static getAxisInInternalAssessment(query) {
        return `mehvar/GetListMehvarsInArzyabiDakheli${query}`
     }
     static getSubAxisInInternalAssessment(query) {
        return `Zirmehvar/GetListZirMehvarsInArzyabiDakheli${query}`
     }
     static getStandardsInInternalAssessment(query) {
        return `standard/GetListStandardsInArzyabiDakheli${query}`
     }
     static getMetricInInternalAssessment(query) {
        return `Sanjeh/list/GetSanjehListInArzyabiDakheli${query}`
     }
     static getMetricValidResult(query) {
        return `Sanjeh/list/GetSanjehValidResault${query}`
     }
     static saveMetricAnswerResult() {
        return 'accreditationinstance/answer/SaveResult'
     }
     static editEvaluationPackage(fieldId) {
        return `Edit-Field/${fieldId}`
     }
     static changeStatusUserSetadi(guid) {
        return `User/ToggleState/${guid}`
     }
     static getCategoryPermissions() {
        return 'Category/select-list'
     }
     static getPermissionByCategory(query) {
        return `GetPermisionByCategory/select-list${query}`
     }
     static addPermissionToUser() {
        return 'AddUserPermision'
     }
     static getUserPermissions(query) {
        return `GetUserPermissionByUserId${query}`
     }
     static deleteUserPermission(userPermissionId) {
        return `UserPermission/Delete/${userPermissionId}`
     }
     static toggleUserPermission(userPermissionId) {
        return `UserPermission/Toggle/${userPermissionId}`
     }
     static toggleUserRole(roleUserId) {
        return `UserRole/Toggle/${roleUserId}`
     }
     static getDropDownRoles(userGuid) {
        return `Load/SelectList/${userGuid}`
     }
     static getPermissionsByRole(query) {
        return `AllPermissions${query}`
     }
     static addOrgUser() {
        return 'Add/OrgMember';
     }
     static getOrgUsers() {
       return 'GetAll/RegisteredInfo/Role'
     }
     static toggleUserInOrgByRole(orgMemberId) {
        return `OrgMember/LogicalDelete${orgMemberId}`
     }
     static updateStatusMetricLevel(accInstanceId) {
        return `accreditationInstance/Update/StatusType/${accInstanceId}`
     }
     static sendToUniversity(id) {
        return `accreditationalInstance/sendToUniversity/${id}`
     }
     static evaluationGetAnswerStatus(id) {
        return `accreditationalInstance/GetAnswerdStatus/${id}`
     }
     static getOrganizationSelectList() {
        return `organization/selectlist`
     }
     static accInstanceStatusType() {
        return `accInstanceStatusType/KhodEzhari/SelectList`
     }
     static getSelfExpressionList(query) {
        return `accreditationalInstance/KhodEzhari/list${query}`
     }
     static getOrgSelfExpressionList(id, query) {
        return `accreditationalInstance/KhodEzhari/SanjehNA/list/${id}${query}`
     }
     static sendUniversityOpinion(id) {
        return `accreditationInstance/answer/ApproveUniversityOpinion/${id}`
     }
     static backToOrg(id) {
        return `accreditationInstance/answer/BackToOrganization/${id}`
     }
     static sendToMinistry(id) {
        return `accreditationInstance/answer/SendToMinistry/${id}`
     }
     static getEvPackageVerifiAssess(id) {
        return `accreditationalInstance/AccInstanceMehvar/list/${id}`
     }
     static changeIsAllowedInVeriPack() {
        return 'accreditationInstance/createEvaluationPackage'
     }
     static getAccreditationWithoutOrg() {
        return 'etebar-doreh/select-list'
     }
     static getSelectUniOfAcc(query) {
        return `Universityofcurrentarzyab/select-list${query}`
     }
     static getSelectOrgOfAcc(query) {
        return `organizationofcurrentarzyab/select-list${query}`
     }
     static getSelectTendencyOffAcc(query) {
        return `orggerayeshofcurrentarzyab/select-list${query}`
     }
     static getAssTypeForEva() {
        return 'instancetypebyrole/select-list'
     }
     static getMyEvaluationsForEvaluator(query) {
        return `MyEvaluation/list${query}`
     }
     static getKarnameh(query) {
        return `Karnameh${query}`
     }
     static myEvaluationPackageForEvaluator(query) {
        return `MyEvaluation/Print${query}`
     }
     static terminateUploading(evaluationArzyabFieldGUID) {
        return `FieldStatus/TerminateUploading/${evaluationArzyabFieldGUID}`
     }
     static unlockUploading(evaluationArzyabFieldGUID) {
        return `FieldStatus/UnlockedBySupervisor/${evaluationArzyabFieldGUID}`
     }
     static uploadExcelForConfirm(evaluationArzyabFieldGUID) {
        return `MyEvaluation/upload/${evaluationArzyabFieldGUID}`
     }
     static jamehUploadForAnswer(evaluationArzyabFieldGUID) {
        return `MyEvaluation/Jame/answer/report/${evaluationArzyabFieldGUID}`
     }
     static jamehArshadUploadForAnswer(evaluationArzyabFieldGUID) {
       return `MyEvaluation/JameArshad/answer/report/${evaluationArzyabFieldGUID}`
     }
     static mojadadUploadForAnswer(evaluationArzyabFieldGUID) {
        return `MyEvaluation/Mojadad/answer/report/${evaluationArzyabFieldGUID}`
     }
     static mojadadArshadUploadForAnswer(evaluationArzyabFieldGUID) {
        return `MyEvaluation/Mojadad/answer/report/${evaluationArzyabFieldGUID}`
     }
     static rastiAzmaiUploadForAnswer(evaluationArzyabFieldGUID) {
        return `MyEvaluation/RastiAzmayi/answer/report/${evaluationArzyabFieldGUID}`
     }
     static rastiAzmaiArshadUploadForAnswer(evaluationArzyabFieldGUID) {
        return `MyEvaluation/RastiAzmayiArshad/answer/report/${evaluationArzyabFieldGUID}`
     }
     static jamehConfirmExcel(evaluationArzyabFieldGUID) {
        return `MyEvaluation/Jame/upload/${evaluationArzyabFieldGUID}`
     }
     static jamehArshadConfirmExcel(evaluationArzyabFieldGUID) {
        return `MyEvaluation/JameArshad/upload/${evaluationArzyabFieldGUID}`
     }
     static mojadadConfirmExcel(evaluationArzyabFieldGUID) {
        return `MyEvaluation/Mojadad/upload/${evaluationArzyabFieldGUID}`
     }
     static mojadadArshadConfirmExcel(evaluationArzyabFieldGUID) {
        return `MyEvaluation/Mojadad/upload/${evaluationArzyabFieldGUID}`
     }
     static rastiAzmaieConfirmExcel(evaluationArzyabFieldGUID) {
        return `MyEvaluation/RastiAzmayi/upload/${evaluationArzyabFieldGUID}`
     }
     static rastiAzmaieArshadConfirm(evaluationArzyabFieldGUID) {
        return `MyEvaluation/RastiAzmayiArshad/upload/${evaluationArzyabFieldGUID}`
     }
     static downloadExcelJame(query) {
        return `Generate/Excel/Jame${query}`
     }
     static downloadExcelJameArshad(query) {
        return `Generate/Excel/jame/Arshad${query}`
     }
     static downloadExcelMojadad(query) {
        return `Generate/Excel/Mojadad${query}`
     }
     static downloadExcelMojadadArshad(query) {
        return `Generate/Excel/Mojadad/Arshad${query}`
     }
     static downloadExcelRastiAzmai(query) {
        return `Generate/Excel/RastiAzmay${query}`
     }
     static downloadExcelRastiAzmaiArshad(query) {
        return `Generate/Excel/RastiAzmay/Arshad${query}`
     }
     static getPdfDataEvaluationJame(query) {
        return `Jame/Data${query}`
     }
     static getPdfDataEvaluationMojadad(query) {
        return `Mojadad/Data${query}`
     }
    static getPdfDataEvaluationMojadadArshad(query) {
        return `Mojadad/Arshad/Data${query}`
    }
    static getPdfDataEvaluationRasti(query) {
        return `RastiAzmay/Data${query}`
    }
    static getPdfDataEvaluationRastiArshad(query) {
        return `RastiAzmay/Arshad/Data${query}`
    }
     static getPdfDataEvaluationJameArshad(query) {
        return `jame/Arshad/Data${query}`
     }
     static changeEvArzyabFieldId(evaluationArzyabFieldGUID) {
        return `FieldStatus/DownloadedByArzyab/${evaluationArzyabFieldGUID}`
     }
    static changeEvArshadArzyabFieldId(evaluationArzyabFieldGUID) {
        return `FieldStatus/DownloadedByArzyabArshad/${evaluationArzyabFieldGUID}`
    }
    static changeStateAfterUploadExcelArzyab(evaluationArzyabFieldGUID) {
        return `FieldStatus/LoadedByArzyab/${evaluationArzyabFieldGUID}`
    }
    static changeStateAfterUploadExcelArzyabArshad(evaluationArzyabFieldGUID) {
        return `FieldStatus/Audited/${evaluationArzyabFieldGUID}`
    }
    static instanceTypeMeeting() {
        return `instancetype/sooratjalaseh/select-list`
    }
    static saveMeetingMinute() {
        return 'etebar-doreh/SooratJalaseh'
    }
    static editMeetingMinute(query) {
        return `etebar-doreh/SooratJalaseh${query}`
    }
    static getMeetingMinuteList(query) {
        return `etebar-doreh/SooratJalaseh/list${query}`
    }
    static downloadFileMeeting(id) {
        return `AccDocument/Download/${id}`
    }
    static deleteMeetingMinute(query) {
        return `etebar-doreh/SooratJalaseh${query}`
    }
    static uploadMeetingBySupervisor() {
        return `MyEvaluation/SooratJalaseh/Upload`
    }
    static terminateAuditing(accreditationInstanceId) {
        return `MyEvaluation/TerminateAuditing/${accreditationInstanceId}`
    }
    static terminateResulting(accreditationInstanceId) {
        return `MyEvaluation/TerminateResulting/${accreditationInstanceId}`
    }
    static getUniversityListForUniMember() {
        return `UniversityTitle/Select-List`
    }
    static getOrgGrayeshByOrgType() {
        return 'OrgGerayesh/By/Orgtype/Select-List'
    }
    static getOrgListByUni(query) {
        return `Get/OrgInfo${query}`
    }
}