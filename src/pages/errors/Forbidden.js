import Str from "../../dev/localization";

const Forbidden = () => {
 return(
     <section className="ftco-section">
         <div className="container">
             <div className="row wrap justify-content-center bg-white">
                 <div className="col-12">
                     <div className="d-flex justify-content-center">
                         <div className="w-100 p-4 p-lg-5 text-center d-flex align-items-center">
                             <div className="text w-100 p-5">
                                 <div><h1 className="font-weight-bold mb-1"><i className="fa fa-ban forbidden-icon"/></h1></div>
                                 <div className="d-flex flex-row justify-content-center pt-3 pb-5">
                                     <h3 className="font-weight-bold mb-0 forbidden-error">{Str.youDontHaveAccess}!</h3></div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
         </div>
     </section>
 )
}
export default Forbidden