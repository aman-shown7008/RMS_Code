import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Select from "react-select";
import { fetchPostData } from "../../../../Components/hooks/Api";
import { Comman_changeArrayFormat } from "../../../../Components/Common/ChangeArrayFormat";
import { colourStyles } from "../../../../Components/Common/Utility";
import DatePicker from "react-datepicker";
import { AgencyContext } from "../../../../Context/Agency/Index";

const VINSection = ({ vehicleSectionState, setVehicleSectionState, handleVehicleSectionState, clearVehicleSectionState }) => {
  const localStoreData = useSelector((state) => state.Agency.localStoreData);
  const { datezone } =
    useContext(AgencyContext);
  const stateList = useSelector((state) => state.DropDown.stateDrpData);
  const [loginAgencyID, setLoginAgencyID] = useState('');
  const [loginPinID, setLoginPinID] = useState(1);


  const [suffixIdDrp, setSuffixIdDrp] = useState([]);
  const [plateTypeIdDrp, setPlateTypeIdDrp] = useState([]);
  const [makeIdDrp, setMakeIdDrp] = useState([])


  useEffect(() => {
    const savedState = localStorage.getItem('nameSectionState');
    if (savedState) {
      setVehicleSectionState(JSON.parse(savedState));
    }
  }, []);


  const get_Name_Drp_Data = (loginAgencyID) => {
    const val = { AgencyID: loginAgencyID, }
    fetchPostData('MasterName/GetNameDropDown', val).then((data) => {
      if (data) {
        setSuffixIdDrp(Comman_changeArrayFormat(data[0]?.Suffix, 'SuffixID', 'Description'));

      } else {
        setSuffixIdDrp([]);

      }
    })
  };

  const get_PlateType_Drp = (loginAgencyID) => {
    const val = {
      AgencyID: loginAgencyID,
    }
    fetchPostData('PropertyVehiclePlateType/GetDataDropDown_PropertyVehiclePlateType', val).then((data) => {
      if (data) {
        setPlateTypeIdDrp(Comman_changeArrayFormat(data, 'PlateTypeID', 'Description'))
      } else {
        setPlateTypeIdDrp([]);
      }
    })
  }

  const get_MakeId_Drp = (loginAgencyID) => {
    const val = {
      AgencyID: loginAgencyID,
    }
    fetchPostData('PropertyVehicleMake/GetDataDropDown_PropertyVehicleMake', val).then((data) => {
      if (data) {
        setMakeIdDrp(Comman_changeArrayFormat(data, 'PropertyVehicleMakeID', 'Description'))
      } else {
        setMakeIdDrp([]);
      }
    })
  }

  useEffect(() => {
    if (localStoreData) {
      setLoginAgencyID(localStoreData?.AgencyID);
      setLoginPinID(localStoreData?.PINID);
    }
  }, [localStoreData]);


  useEffect(() => {
    if (loginAgencyID) {
      get_Name_Drp_Data(loginAgencyID)
      get_PlateType_Drp(loginAgencyID)
      get_MakeId_Drp(loginAgencyID);
    }

  }, [loginAgencyID])

  return (
    <>
      <fieldset className="ncic-main-container">
        <legend className="ncic-legend">{'Vehicle Registration Transactions (RQ/RNQ)'}</legend>
        <p className="ncic-warning-text">{'DST is required and also enter any one of the following : (Plate No. and Plate Expires) or VIN.'}</p>

        <div className="ncic-form-container">
          {/* New line */}

          <div className="tab-form-row">
            <div className="col-3 d-flex align-items-center justify-content-end">
              {/* Empty div */}
            </div>
            <div className="col-11 tab-form-row-gap d-flex align-items-center w-100">
              <div className="form-check d-flex align-items-center">
                <input
                  type="radio"
                  className="form-check-input mb-1"
                  id="RQ"
                  value="RQ"
                  checked={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ'}
                  onChange={(e) => {
                    clearVehicleSectionState()
                    handleVehicleSectionState("isByRQ_RNQ_QM", e.target.value);
                  }}

                />

                <label className="tab-form-label">
                  By (Plate No. and Plate Expires) or VIN (RQ)s
                </label>
              </div>
              <div className="form-check d-flex align-items-center">
                {/* <input className="form-check-input mb-1" type="radio" /> */}
                <input
                  type="radio"
                  className="form-check-input mb-1"
                  id="RNQ"
                  value="RNQ"
                  checked={vehicleSectionState?.isByRQ_RNQ_QM === 'RNQ'}
                  onChange={(e) => {
                    clearVehicleSectionState()
                    handleVehicleSectionState("isByRQ_RNQ_QM", e.target.value);
                  }}
                />
                <label className="tab-form-label">
                  By Name and DOB (RNQ)
                </label>
              </div>
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Last Name :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input requiredColor"
                name="lastName"
                placeholder="Last Name"
                value={vehicleSectionState.lastName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleVehicleSectionState("lastName", value);
                }}
                readOnly={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? true : false}
              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end ">
              <label className="tab-form-label">
                First Name :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input requiredColor"
                name="firstName"
                placeholder="First Name"
                value={vehicleSectionState.firstName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleVehicleSectionState("firstName", value);
                }}
                readOnly={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? true : false}

              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Middle Name :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input"
                name="middleName"
                placeholder="Middle Name"
                value={vehicleSectionState.middleName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleVehicleSectionState("middleName", value);
                }}
                readOnly={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? true : false}
              />
            </div>

          </div>
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Suffix :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={suffixIdDrp}
                value={vehicleSectionState?.suffix ? suffixIdDrp?.find((i) => i?.value === vehicleSectionState?.suffix) : ""}
                onChange={(e) => {
                  handleVehicleSectionState("suffix", e?.value);
                }}
                isDisabled={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? true : false}

              />
            </div>
          </div>

          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                DOB :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <DatePicker
                name='dob'
                id='dob'
                onChange={(v) => handleVehicleSectionState("dob", v)}
                selected={vehicleSectionState?.dob || ""}
                dateFormat="MM/dd/yyyy"
                isClearable={!!vehicleSectionState?.dob}
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                autoComplete="off"
                placeholderText="Select DOB"
                maxDate={new Date(datezone)}
                disabled={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? true : false}
                className={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? "readonlyColor" : "requiredColor"}
              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Plate No. :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end ">
              <input
                type="text"
                className="form-control py-1 new-input requiredColor"
                name="plateNo"
                placeholder="Plate No."
                value={vehicleSectionState.plateNo}
                onChange={(v) => {
                  const value = v.target.value;
                  handleVehicleSectionState("plateNo", value);
                }}
                readOnly={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? false : true}

              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Plate Expires :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <DatePicker
                name='platExpires'
                id='platExpires'
                onChange={(v) => handleVehicleSectionState("platExpires", v)}
                selected={vehicleSectionState?.platExpires || ""}
                dateFormat="MM/dd/yyyy"
                isClearable={!!vehicleSectionState?.platExpires}
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                autoComplete="off"
                placeholderText="Select Plat Expires"
                maxDate={new Date(datezone)}
                disabled={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? false : true}
                className={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? "requiredColor" : "readonlyColor"}

              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Plate Type :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={plateTypeIdDrp}
                value={vehicleSectionState?.playType ? plateTypeIdDrp?.find((i) => i?.value === vehicleSectionState?.playType) : ""}
                onChange={(e) => {
                  handleVehicleSectionState("playType", e?.value);
                }}
                isDisabled={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? false : true}
                menuPlacement="top"
              />
            </div>
          </div>

          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                VIN :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input requiredColor"
                name="VIN"
                placeholder="VIN"
                value={vehicleSectionState.VIN}
                onChange={(v) => {
                  const value = v.target.value;
                  handleVehicleSectionState("VIN", value);
                }}
                readOnly={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? false : true}

              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Make :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={makeIdDrp}
                value={vehicleSectionState?.make ? suffixIdDrp?.find((i) => i?.value === vehicleSectionState?.make) : ""}
                onChange={(e) => {
                  handleVehicleSectionState("make", e?.value);
                }}
                isDisabled={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? false : true}
                menuPlacement="top"
              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Manu. Year :
              </label>
            </div>
            <div className="col-6">
              <input
                type="text"
                className="form-control py-1 new-input"
                name="manuYear"
                placeholder="Manu. Year"
                value={vehicleSectionState.manuYear}
                onChange={(v) => {
                  const value = v.target.value;
                  handleVehicleSectionState("manuYear", value);
                }}
                readOnly={vehicleSectionState?.isByRQ_RNQ_QM === 'RQ' ? false : true}

              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Plate State :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={stateList}
                value={vehicleSectionState?.plateState ? suffixIdDrp?.find((i) => i?.value === vehicleSectionState?.plateState) : ""}
                onChange={(e) => {
                  handleVehicleSectionState("plateState", e?.value);
                }}
                menuPlacement="top"
              />
            </div>
          </div>
        </div>
      </fieldset>
    </>
  )
}

export default VINSection;
