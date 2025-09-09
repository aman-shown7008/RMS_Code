import Select from "react-select";
import { useContext, useEffect, useState } from "react";
import { fetchPostData } from "../../../../Components/hooks/Api";
import { Comman_changeArrayFormat } from "../../../../Components/Common/ChangeArrayFormat";
import { useSelector } from "react-redux";
import DatePicker from "react-datepicker";
import { AgencyContext } from "../../../../Context/Agency/Index";
import { colourStyles, colourStylesNoReq } from "../../../Utility/CustomStylesForReact";

const WantedSection = ({ wantedSectionState, setWantedSectionState, handleWantedSectionState, clearWantedSectionState, errorWantedSectionState }) => {
  const localStoreData = useSelector((state) => state.Agency.localStoreData);
  const stateList = useSelector((state) => state.DropDown.stateDrpData);
  const { datezone } =
    useContext(AgencyContext);
  const [loginAgencyID, setLoginAgencyID] = useState('');
  // const [loginPinID, setLoginPinID] = useState(1);
  const [raceIdDrp, setRaceIdDrp] = useState([]);
  const [suffixIdDrp, setSuffixIdDrp] = useState([]);
  const [plateTypeIdDrp, setPlateTypeIdDrp] = useState([]);
  const [makeIdDrp, setMakeIdDrp] = useState([])


  useEffect(() => {
    const savedState = localStorage.getItem('wantedSectionState');
    if (savedState) {
      setWantedSectionState(JSON.parse(savedState));
    }
  }, []);

  const get_Name_Drp_Data = (loginAgencyID) => {
    const val = { AgencyID: loginAgencyID, }
    fetchPostData('MasterName/GetNameDropDown', val).then((data) => {
      if (data) {
        setSuffixIdDrp(Comman_changeArrayFormat(data[0]?.Suffix, 'SuffixID', 'Description'));
        setRaceIdDrp(Comman_changeArrayFormat(data[0]?.Race, 'RaceTypeID', 'Description'));
      } else {
        setSuffixIdDrp([]);
        setRaceIdDrp([]);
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
      // setLoginPinID(localStoreData?.PINID);
    }
  }, [localStoreData]);


  useEffect(() => {
    if (loginAgencyID) {
      get_Name_Drp_Data(loginAgencyID)
      get_PlateType_Drp(loginAgencyID)
      get_MakeId_Drp(loginAgencyID);
    }

  }, [loginAgencyID])

  const SexDropdown = [
    {
      "value": 1,
      "label": "F - Female"
    },
    {
      "value": 2,
      "label": "M - Male"
    },

  ]

  const EyeDropdown = [
    {
      value: "IL",
      label: "IL - Aluminum"
    },
    {
      value: "AME",
      label: "AME - Amethyst (purple)"
    },
    {
      value: "BGE",
      label: "BGE - Beige"
    },
    {
      value: "BLK",
      label: "BLK - Black"
    },
    {
      value: "BLU",
      label: "BLU - Blue"
    },
    {
      value: "BRZ",
      label: "BRZ - Bronze"
    },
    {
      value: "BRO",
      label: "BRO - Brown"
    },
    {
      value: "MAR",
      label: "MAR - Burgundy"
    },
    {
      value: "CAM",
      label: "CAM - Camouflage"
    },
    {
      value: "COM",
      label: "COM - Chrome"
    },
    {
      value: "CPR",
      label: "CPR - Copper"
    },
    {
      value: "CRM",
      label: "CRM - Cream"
    },
    {
      value: "DBL",
      label: "DBL - Dark Blue"
    },
    {
      value: "DGR",
      label: "DGR - Dark Green"
    },
    {
      value: "GLD",
      label: "GLD - Gold"
    },
    {
      value: "GRY",
      label: "GRY - Gray"
    },
    {
      value: "GRN",
      label: "GRN - Green"
    },
    {
      value: "CRM_IVY",
      label: "CRM - Ivory"
    },
    {
      value: "LAV",
      label: "LAV - Lavender"
    },
    {
      value: "LBL",
      label: "LBL - Light Blue"
    },
    {
      value: "LGR",
      label: "LGR - Light Green"
    },
    {
      value: "MAROON",
      label: "MAR - Maroon"
    },
    {
      value: "MVE",
      label: "MVE - Mauve"
    },
    {
      value: "COL",
      label: "COL - Multi-color"
    },
    {
      value: "ONG",
      label: "ONG - Orange"
    },
    {
      value: "PNK",
      label: "PNK - Pink"
    },
    {
      value: "PLE",
      label: "PLE - Purple"
    },
    {
      value: "RED",
      label: "RED - Red"
    },
    {
      value: "SIL",
      label: "SIL - Silver"
    },
    {
      value: "COM_SS",
      label: "COM - Stainless Steel"
    },
    {
      value: "TAN",
      label: "TAN - Tan"
    },
    {
      value: "TPE",
      label: "TPE - Taupe"
    },
    {
      value: "TEA",
      label: "TEA - Teal"
    },
    {
      value: "TRQ",
      label: "TRQ - Turquoise"
    },
    {
      value: "WHI",
      label: "WHI - White"
    },
    {
      value: "YEL",
      label: "YEL - Yellow"
    }
  ];

  const EthnicityDropdown = [
    {
      value: "H",
      label: "H - Hispanic Origin"
    },
    {
      value: "N",
      label: "N - Not of Hispanic Origin"
    },
    {
      value: "U",
      label: "U - Unknown Origin"
    }
  ];

  return (
    <>
      <fieldset className="ncic-main-container">
        <legend className="ncic-legend">{'QW / ZW – Wanted Person Query Fields'}</legend>
        <p className="ncic-warning-text">{'Last Name, First Name, Gender, RACE and DOB are required.'}</p>
        <div className="ncic-form-container">
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label htmlFor="" className="tab-form-label">
                Last Name :
                {errorWantedSectionState.lastName && (wantedSectionState?.lastName === "" || wantedSectionState?.lastName === null) && (
                  <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>Enter Last Name</p>
                )}
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input requiredColor "
                name="lastName"
                placeholder="Last Name"
                value={wantedSectionState.lastName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleWantedSectionState("lastName", value);
                }}
              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label htmlFor="" className="tab-form-label">
                First Name :
                {errorWantedSectionState.firstName && (
                  <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>Enter First Name</p>
                )}
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input requiredColor"
                name="firstName"
                placeholder="First Name"
                value={wantedSectionState.firstName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleWantedSectionState("firstName", value);
                }}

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
                value={wantedSectionState.middleName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleWantedSectionState("middleName", value);
                }}
              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Gender :{errorWantedSectionState.sex && (
                  <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>Select Gender</p>
                )}
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={SexDropdown}
                value={wantedSectionState?.sex ? SexDropdown?.find((i) => i?.value === wantedSectionState?.sex) : ""}
                onChange={(e) => {
                  handleWantedSectionState("sex", e?.value);
                }}
                className={"requiredColor"}
              />

            </div>
          </div>

          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Race:{errorWantedSectionState.race && (
                  <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>Select Race</p>
                )}
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={raceIdDrp}
                value={wantedSectionState?.race ? raceIdDrp?.find((i) => i?.value === wantedSectionState?.race) : ""}
                onChange={(e) => {
                  handleWantedSectionState("race", e?.value);
                }}
                className={"requiredColor"}
              />

            </div>
          </div>

          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                DOB :{errorWantedSectionState.DOB && (
                  <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>Select DOB</p>
                )}
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <DatePicker
                name='DOB'
                id='DOB'
                onChange={(v) => handleWantedSectionState("DOB", v)}
                selected={wantedSectionState?.DOB || ""}
                dateFormat="MM/dd/yyyy"
                isClearable={!!wantedSectionState?.DOB}
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                autoComplete="off"
                placeholderText="Select DOB"
                maxDate={new Date(datezone)}
                // disabled={wantedSectionState?.isByRQ_RNQ_QM === 'RQ' ? false : true}
                // className={wantedSectionState?.isByRQ_RNQ_QM === 'RQ' ? "requiredColor" : "readonlyColor"}
                className={"requiredColor"}

              />
            </div>
          </div>

          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                SSN :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input"
                name="SSN"
                placeholder="Enter Social Security Number"
                value={wantedSectionState.SSN}
                onChange={(v) => {
                  const value = v.target.value;
                  handleWantedSectionState("SSN", value);
                }}

              />
            </div>
          </div>

          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                FBI# :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input"
                name="FBINumber"
                placeholder="Enter FBI Number"
                value={wantedSectionState.FBINumber}
                onChange={(v) => {
                  const value = v.target.value;
                  handleWantedSectionState("FBINumber", value);
                }}

              />
            </div>
          </div>

          {/* New line */}

          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Height :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="number"
                className="form-control py-1 new-input"
                name="height"
                placeholder="From"
                value={wantedSectionState.height}
                onChange={(v) => {
                  handleWantedSectionState("height", v.target.value);
                }}
                onKeyDown={(e) => {
                  if (!/[0-9]/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
                    e.preventDefault();
                  }
                }}
                maxLength={3}

              />
              <input
                type="number"
                className="form-control py-1 new-input  ml-1"
                name="height2"
                placeholder="To"
                value={wantedSectionState.height2}
                onChange={(v) => {
                  handleWantedSectionState("height2", v.target.value);
                }}
                onKeyDown={(e) => {
                  if (!/[0-9]/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
                    e.preventDefault();
                  }
                }}
                maxLength={3}

              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Weight :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="number"
                className="form-control py-1 new-input "
                name="weight"
                placeholder=" From"
                value={wantedSectionState.weight}
                onChange={(v) => {
                  const value = v.target.value;
                  if (/^\d*$/.test(value) && value.length <= 3) {
                    handleWantedSectionState("weight", value);
                  }
                }}
                onKeyDown={(e) => {
                  if (!/[0-9]/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
                    e.preventDefault();
                  }
                }}
                maxLength={3}
              />
              <input
                type="number"
                className="form-control py-1 new-input  ml-1"
                name="weight2"
                placeholder="To"
                value={wantedSectionState.weight2}
                onChange={(v) => {
                  const value = v.target.value;
                  if (/^\d*$/.test(value) && value.length <= 3) {
                    handleWantedSectionState("weight2", value);
                  }
                }}
                onKeyDown={(e) => {
                  if (!/[0-9]/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
                    e.preventDefault();
                  }
                }}
                maxLength={3}
              />
            </div>
          </div>

          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Eyes :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStylesNoReq}
                placeholder="Select"
                isClearable
                options={EyeDropdown}
                value={wantedSectionState?.eyes ? EyeDropdown?.find((i) => i?.value === wantedSectionState?.eyes) : ""}
                onChange={(e) => {
                  handleWantedSectionState("eyes", e?.value);
                }}
                // className={"requiredColor"}
                menuPlacement="top"
              />

            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Hair :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStylesNoReq}
                placeholder="Select"
                isClearable
                options={EyeDropdown}
                value={wantedSectionState?.hair ? EyeDropdown?.find((i) => i?.value === wantedSectionState?.hair) : ""}
                onChange={(e) => {
                  handleWantedSectionState("hair", e?.value);
                }}
                // className={"requiredColor"}
                menuPlacement="top"

              />

            </div>
          </div>
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                SMT :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input"
                name="SMT"
                placeholder="Scars/Marks/Tattoos"
                value={wantedSectionState.SMT}
                onChange={(v) => {
                  const value = v.target.value;
                  handleWantedSectionState("SMT", value);
                }}
              />
            </div>
          </div>
        </div>
      </fieldset>

    </>
  )
}

export default WantedSection;