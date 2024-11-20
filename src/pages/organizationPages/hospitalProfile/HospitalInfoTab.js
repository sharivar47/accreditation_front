import Str from "../../../dev/localization";

const HospitalInfoTab = () => {
    return(
          <div className="row">
                <div className="col-12 col-md-6 pb-1">
                    <span className="title-item">{`${Str.institutionName} : `} </span>
                    <span className="value-item">امام رضا</span>
                </div>
                <div className="col-12 col-md-6 pb-1">
                <span className="title-item">{`${Str.orientationInstitution} : `}</span>
                <span>عمومی</span>
                </div>
                <div className="col-12 col-md-6 pb-1">
                    <span className="title-item">{`${Str.bedCount} : `}</span>
                    <span className="value-item">عمومی</span>
                </div>
                <div className="col-12 col-md-6 pb-1">
                    <span className="title-item">{`${Str.institutionCategory} : `}</span>
                    <span className="value-item">عمومی</span>
                </div>
                <div className="col-12 col-md-6 pb-1">
                    <span className="title-item">{`${Str.shift} : `}</span>
                    <span className="value-item">عمومی</span>
                </div>
                <div className="col-12 col-md-6 pb-1">
                    <span className="title-item">{`${Str.typeDependency} : `}</span>
                    <span className="value-item">عمومی</span>
                </div>
                <div className="col-12 col-md-6 pb-1">
                    <span className="title-item">{`${Str.typeOwnership} : `}</span>
                    <span className="value-item">عمومی</span>
                </div>
              <div className="col-12 col-md-6 pb-1">
                    <span className="title-item">{`${Str.companyName}/${Str.institution} : `}</span>
                    <span className="value-item">عمومی</span>
                </div>
              <div className="col-12 col-md-6 pb-1">
                  <span className="title-item">{`${Str.university} : `}</span>
                  <span className="value-item">عمومی</span>
              </div>
              <div className="col-12 col-md-6 pb-1">
                  <span className="title-item">{`${Str.network} : `}</span>
                  <span className="value-item">عمومی</span>
              </div>
              <div className="col-12 col-md-6 pb-1">
                  <span className="title-item">{`${Str.state} : `}</span>
                  <span className="value-item">عمومی</span>
              </div>
              <div className="col-12 col-md-6 pb-1">
                  <span className="title-item">{`${Str.town} : `}</span>
                  <span className="value-item">عمومی</span>
              </div>
              <div className="col-12 col-md-6 pb-1">
                  <span className="title-item">{`${Str.part} : `}</span>
                  <span className="value-item">عمومی</span>
              </div>
              <div className="col-12 col-md-6 pb-1">
                  <span className="title-item">{`${Str.city} : `}</span>
                  <span className="value-item">عمومی</span>
              </div>
              <div className="col-12 col-md-6 pb-1">
                  <span className="title-item">{`${Str.districtMunicipality} : `}</span>
                  <span className="value-item">عمومی</span>
              </div>
            </div>
    )
}
export default HospitalInfoTab