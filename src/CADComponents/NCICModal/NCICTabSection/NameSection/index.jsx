import Select from "react-select";
import { useEffect, useState } from "react";
import { fetchPostData } from "../../../../Components/hooks/Api";
import { Comman_changeArrayFormat } from "../../../../Components/Common/ChangeArrayFormat";
import { useSelector } from "react-redux";
import { colourStyles } from "../../../Utility/CustomStylesForReact";

const NameSection = ({ nameSectionState, setNameSectionState, handleNameSectionState, clearNameSectionState }) => {
  const localStoreData = useSelector((state) => state.Agency.localStoreData);
  // const stateList = useSelector((state) => state.DropDown.stateDrpData);

  const [loginAgencyID, setLoginAgencyID] = useState('');

  const [suffixIdDrp, setSuffixIdDrp] = useState([]);
  const [plateTypeIdDrp, setPlateTypeIdDrp] = useState([]);
  const [makeIdDrp, setMakeIdDrp] = useState([])


  useEffect(() => {
    const savedState = localStorage.getItem('nameSectionState');
    if (savedState) {
      setNameSectionState(JSON.parse(savedState));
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

  const RaceDropdown = [
    {
      value: "1",
      label: "Asian/Pac Islander"
    },
    {
      value: "2",
      label: "Black"
    },
    {
      value: "3",
      label: "Amr Ind - Alaska N"
    },
    {
      value: "4",
      label: "Unknown"
    },
    {
      value: "5",
      label: "White"
    }
  ];


  return (
    <>
      <fieldset className="ncic-main-container">
        <legend className="ncic-legend">{'Query Missing Person (QM)'}</legend>
        <p className="ncic-warning-text">{'AGE, GENDER, RACE, ETHNICITY, EYES, HAIR, HEIGHT, WEIGHT are required.'}</p>
        <div className="ncic-form-container">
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
                className="form-control py-1 new-input"
                name="lastName"
                placeholder="Last Name"
                value={nameSectionState.lastName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleNameSectionState("lastName", value);
                }}
              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                First Name :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input"
                name="firstName"
                placeholder="First Name"
                value={nameSectionState.firstName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleNameSectionState("firstName", value);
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
                value={nameSectionState.middleName}
                onChange={(v) => {
                  const value = v.target.value;
                  handleNameSectionState("middleName", value);
                }}
              />
            </div>
            {/* 
            <div className="col-2 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Suffix :
              </label>
            </div>
            <div className="col-3 d-flex align-self-center justify-content-end">
              <input
                type="text"
                className="form-control py-1 new-input"
                name="suffix"
                placeholder="Suffix"
                value={nameSectionState.suffix}
                onChange={(v) => {
                  const value = v.target.value;
                  handleNameSectionState("suffix", value);
                }}

              />
            </div> */}
          </div>
          {/* New line */}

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
                value={nameSectionState?.suffix ? suffixIdDrp?.find((i) => i?.value === nameSectionState?.suffix) : ""}
                onChange={(e) => {
                  handleNameSectionState("suffix", e?.value);
                }}

              />
            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Gender :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={SexDropdown}
                value={nameSectionState?.sex ? SexDropdown?.find((i) => i?.value === nameSectionState?.sex) : ""}
                onChange={(e) => {
                  handleNameSectionState("sex", e?.value);
                }}
                className={"requiredColor"}
              />

            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Race:
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={RaceDropdown}
                value={nameSectionState?.race ? RaceDropdown?.find((i) => i?.value === nameSectionState?.race) : ""}
                onChange={(e) => {
                  handleNameSectionState("race", e?.value);
                }}
                className={"requiredColor"}

              />

            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Age :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                type="number"
                className="form-control py-1 new-input requiredColor"
                name="age"
                placeholder="Age (AGE)"
                value={nameSectionState.age}
                onChange={(v) => {
                  const value = v.target.value;
                  if (/^\d*$/.test(value) && value.length <= 3) {
                    handleNameSectionState("age", value);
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
                Ethnicity :
              </label>
            </div>
            <div className="col-6">
              <Select
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={EthnicityDropdown}
                value={nameSectionState?.ethnicity ? EthnicityDropdown?.find((i) => i?.value === nameSectionState?.ethnicity) : ""}
                onChange={(e) => {
                  handleNameSectionState("ethnicity", e?.value);
                }}
                className={"requiredColor"}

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
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={EyeDropdown}
                value={nameSectionState?.eyes ? EyeDropdown?.find((i) => i?.value === nameSectionState?.eyes) : ""}
                onChange={(e) => {
                  handleNameSectionState("eyes", e?.value);
                }}
                className={"requiredColor"}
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
                styles={colourStyles}
                placeholder="Select"
                isClearable
                options={EyeDropdown}
                value={nameSectionState?.hair ? EyeDropdown?.find((i) => i?.value === nameSectionState?.hair) : ""}
                onChange={(e) => {
                  handleNameSectionState("hair", e?.value);
                }}
                className={"requiredColor"}
                menuPlacement="top"

              />

            </div>
          </div>
          {/* New line */}
          <div className="tab-form-row">
            <div className="col-3 d-flex align-self-center justify-content-end">
              <label className="tab-form-label">
                Height :
              </label>
            </div>
            <div className="col-6 d-flex align-self-center justify-content-end">
              <input
                className="form-control py-1 new-input requiredColor"
                name="height"
                placeholder="From"
                value={nameSectionState.height}
                onChange={(v) => {
                  handleNameSectionState("height", v.target.value);
                }}
                onKeyDown={(e) => {
                  if (!/[0-9]/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
                    e.preventDefault();
                  }
                }}
                maxLength={3}

              />
              <input
                className="form-control py-1 new-input requiredColor ml-1"
                name="height2"
                placeholder="To"
                value={nameSectionState.height2}
                onChange={(v) => {
                  handleNameSectionState("height2", v.target.value);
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
                className="form-control py-1 new-input requiredColor"
                name="weight"
                placeholder=" From"
                value={nameSectionState.weight}
                onChange={(v) => {
                  const value = v.target.value;
                  if (/^\d*$/.test(value) && value.length <= 3) {
                    handleNameSectionState("weight", value);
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
                className="form-control py-1 new-input requiredColor ml-1"
                name="weight2"
                placeholder="To"
                value={nameSectionState.weight2}
                onChange={(v) => {
                  const value = v.target.value;
                  if (/^\d*$/.test(value) && value.length <= 3) {
                    handleNameSectionState("weight2", value);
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
        </div>
      </fieldset>

    </>
  )
}

export default NameSection;
