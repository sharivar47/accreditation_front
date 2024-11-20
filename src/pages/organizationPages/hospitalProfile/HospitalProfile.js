import {Tab, TabList, TabPanel, Tabs} from "react-tabs";
import Str from "../../../dev/localization";
import {Card, CardBody} from "reactstrap";
import HospitalInfoTab from "./HospitalInfoTab";
import OperationLicenseTab from "./OperationLicenseTab";
import PartsTab from "./PartsTab";
import TechnicalAssistantTab from "./TechnicalAssistantTab";
import EquipmentTab from "./EquipmentTab";
import OtherTab from "./OtherTab";
import DegreeInstitue from "./DegreeInstitue";
const HospitalProfile = () => {
  return(
     <Card>
         <CardBody>
             <Tabs>
                 <div className="tab-head-container">
                     <TabList>
                         <Tab>{Str.detailOrganization}</Tab>
                         <Tab>{Str.operationLicense}</Tab>
                         <Tab>{Str.parts}</Tab>
                         <Tab>{Str.technicalAssistant}</Tab>
                         <Tab>{Str.equipment}</Tab>
                         <Tab>{Str.otherHospitalInfo}</Tab>
                         <Tab>{Str.degreeAccreditationInstitution}</Tab>
                     </TabList>
                 </div>
                 <TabPanel >
                     <div className="mx-2 p-2 tab-content">
                         <div className="p-2 title-item mb-3 head-tab-content">{Str.detailOrganization}</div>
                         <HospitalInfoTab/>
                     </div>
                 </TabPanel>
                 <TabPanel>
                     <div className="mx-2 p-2 tab-content">
                         <div className="p-2 title-item mb-3 head-tab-content">{Str.operatingLicensesInstitution}</div>
                         <OperationLicenseTab/>
                     </div>
                 </TabPanel>
                 <TabPanel >
                     <div className="mx-2 p-2 tab-content">
                         <div className="p-2 title-item mb-3 head-tab-content">{Str.allParts}</div>
                         <PartsTab/>
                     </div>
                 </TabPanel>
                 <TabPanel>
                     <div className="mx-2 p-2 tab-content">
                         <div className="p-2 title-item mb-3 head-tab-content">{Str.technicalOfficialsInstitute}</div>
                         <TechnicalAssistantTab/>
                     </div>
                 </TabPanel>
                 <TabPanel >
                     <div className="mx-2 p-2 tab-content">
                         <div className="p-2 title-item mb-3 head-tab-content">{Str.equipment}</div>
                         <EquipmentTab/>
                     </div>
                 </TabPanel>
                 <TabPanel>
                     <div className="mx-2 p-2 tab-content">
                         <div className="p-2 title-item mb-3 head-tab-content">{Str.otherHospitalInfo}</div>
                         <OtherTab/>
                     </div>
                 </TabPanel>
                 <TabPanel>
                     <div className="mx-2 p-2 tab-content">
                         <div className="p-2 title-item mb-3 head-tab-content">{Str.degreeAccreditationInstitution}</div>
                         <DegreeInstitue/>
                     </div>
                 </TabPanel>
             </Tabs>
         </CardBody>
     </Card>
  )
}
export default HospitalProfile
