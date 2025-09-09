import React, { useState } from 'react'
import useObjState from '../../../CADHook/useObjState';
import DataTable from 'react-data-table-component';
import { compareStrings } from '../../../CADUtils/functions/common';
import { tableCustomStyles } from '../../../Components/Common/Utility';

function ResponseSection({ dataVehicleList }) {
  const [
    responseSectionState,
    setResponseSectionState,
    handleResponseSectionState,
    clearResponseSectionState,
  ] = useObjState({
    plateNo: "",
    plateState: "",
    VIN: "",
    primaryColor: "",
    plateExpires: "",
    make: "",
    model: "",
    manuYear: "",
    style: "",
    inspection: "",
    insProvider: "",
    name: "",
    dob: "",
    race: "",
    eye: "",
    hair: "",
    height: "",
    weight: "",
    gender: "",
    address: "",
    ssn: "",
    ols: "",
    oly: "",
    status: "",
    height2: "",
    weight2: "",
  });
  const [summaryData, setSummaryData] = useState(null);

  const formatObjectToString = (obj) => {
    return Object.entries(obj)
      .filter(([_, value]) => value !== "" && value !== null && value !== undefined) // Exclude empty, null, undefined
      .map(([key, value]) => `${key}\\${value}`)
      .join(',');
  };
  const viewSummary = (data) => {
    setSummaryData(data?.isByRQ_RNQ_QM)
    // Implement the logic to view summary  
    setResponseSectionState({
      plateNo: "RND9472",
      plateState: "TX",
      VIN: "1HGCM82633A004352",
      primaryColor: "Black",
      plateExpires: "",
      make: "HONDA",
      model: "ACCORD LX",
      manuYear: "2003",
      style: "Sedan",
      inspection: "",
      insProvider: "",
      name: "SMITH, JOHN",
      dob: "07/15/1985",
      race: "White",
      eye: "Blue",
      hair: "Black",
      height: "5'11",
      weight: "51 To 51",
      gender: "Male",
      address: "1509 RHAPSODY RIDGE, CEDAR PARK, TX 78613",
      ssn: "999-99-9999",
      ols: "",
      oly: "",
    })
  }

  const vehicleColumn = [
    {
      name: "Request Criteria",
      selector: (row) => (formatObjectToString(row)),
      sortable: true,
      sortFunction: (rowA, rowB) => compareStrings(rowA.lastName, rowB.lastName),
      width: "500px",
    },
    {
      name: "Query Type",
      selector: (row) => (row.isByRQ_RNQ_QM ? row.isByRQ_RNQ_QM : ""),
      sortable: true,
      sortFunction: (rowA, rowB) => compareStrings(rowA.isByRQ_RNQ_QM, rowB.isByRQ_RNQ_QM),
      width: "140px",
    },
    {
      name: "Hit",
      selector: (row) => "True",
      sortable: true,
      sortFunction: (rowA, rowB) => compareStrings(rowA.Priority, rowB.Priority),
      width: "140px",
    },
    {
      name: "Request Date Time",
      selector: (row) => (row.createdDateTime ? row.createdDateTime : ""),
      sortable: true,
      sortFunction: (rowA, rowB) => compareStrings(rowA.createdDateTime, rowB.createdDateTime),
      width: "160px",
    },
    {
      name: "Response Type",
      selector: (row) => "MVD",
      sortable: true,
      sortFunction: (rowA, rowB) => compareStrings(rowA.Priority, rowB.Priority),
      width: "140px",
    },
    {
      name: "",
      cell: (row) => (
        // <i
        //     className="fa fa-eye"
        //     style={{ cursor: 'pointer' }}
        //     onClick={() => viewSummary(row.id)}
        // />
        <button
          type="button"
          data-toggle="modal"
          data-target="#WhiteboardSearchModal"
          className="btn btn-sm bg-green text-white m-1"
          onClick={() => { viewSummary(row); }}
        >
          Summary
        </button>
      ),
      sortable: true,
      width: '120px',
      center: true,

    },
  ];

  return (
    <fieldset className="ncic-main-container">
      <div className="d-flex">
        <div className="col-7">
          <div className="ncic-form-container">
            {/* New line */}
            {(summaryData === "RQ" || summaryData === "RNQ") &&
              <>
                <div className="tab-form-row">
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Plate No.
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="plateNo"
                      placeholder="Plate No."
                      value={responseSectionState.plateNo}
                      onChange={(v) => {
                        handleResponseSectionState("plateNo", v.target.value);
                      }}
                    />
                  </div>
                  <div className="col-3 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Plate State
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="plateState"
                      placeholder="Plate State"
                      value={responseSectionState.plateState}
                      onChange={(v) => {
                        handleResponseSectionState("plateState", v.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className="tab-form-row">
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      VIN
                    </label>
                  </div>
                  <div className="col-3 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="VIN"
                      placeholder="VIN"
                      value={responseSectionState.VIN}
                      onChange={(v) => {
                        handleResponseSectionState("VIN", v.target.value);
                      }}
                    />
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Primary Color
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="primaryColor"
                      placeholder="Primary Color"
                      value={responseSectionState.primaryColor}
                      onChange={(v) => {
                        handleResponseSectionState("primaryColor", v.target.value);
                      }}
                    />
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Plate Expires
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="plateExpires"
                      placeholder="Plate Expires"
                      value={responseSectionState.plateExpires}
                      onChange={(v) => {
                        handleResponseSectionState("plateExpires", v.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className="tab-form-row">
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Make
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="make"
                      placeholder="Make"
                      value={responseSectionState.make}
                      onChange={(v) => {
                        handleResponseSectionState("make", v.target.value);
                      }}
                    />
                  </div>
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Model
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="model"
                      placeholder="Model"
                      value={responseSectionState.model}
                      onChange={(v) => {
                        handleResponseSectionState("model", v.target.value);
                      }}
                    />
                  </div>
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Manu.Year
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="manuYear"
                      placeholder="Manu.Year"
                      value={responseSectionState.manuYear}
                      onChange={(v) => {
                        handleResponseSectionState("manuYear", v.target.value);
                      }}
                    />
                  </div>
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Style
                    </label>
                  </div>
                  <div className="col-2 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="style"
                      placeholder="Style"
                      value={responseSectionState.style}
                      onChange={(v) => {
                        handleResponseSectionState("style", v.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className="tab-form-row">
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Inspection
                    </label>
                  </div>
                  <div className="col-11 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="inspection"
                      placeholder="Inspection"
                      value={responseSectionState.inspection}
                      onChange={(v) => {
                        handleResponseSectionState("inspection", v.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className="tab-form-row pb-2 bb">
                  <div className="col-1 d-flex align-self-center justify-content-end">
                    <label className="tab-form-label">
                      Ins.Provider
                    </label>
                  </div>
                  <div className="col-5 d-flex align-self-center justify-content-end">
                    <input
                      type="text"
                      className="form-control py-1 new-input"
                      name="insProvider"
                      placeholder="Ins.Provider"
                      value={responseSectionState.insProvider}
                      onChange={(v) => {
                        handleResponseSectionState("insProvider", v.target.value);
                      }}
                    />
                  </div>

                </div>
              </>
            }

            <div className="tab-form-row">
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Name
                </label>
              </div>
              <div className="col-8 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="name"
                  placeholder="Name"
                  value={responseSectionState.name}
                  onChange={(v) => {
                    handleResponseSectionState("name", v.target.value);
                  }}
                />
              </div>
            </div>

            <div className="tab-form-row">
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  DOB
                </label>
              </div>
              <div className="col-8 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="dob"
                  placeholder="DOB"
                  value={responseSectionState.dob}
                  onChange={(v) => {
                    handleResponseSectionState("dob", v.target.value);
                  }}
                />
              </div>
            </div>

            <div className="tab-form-row">
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Race
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="race"
                  placeholder="Race"
                  value={responseSectionState.race}
                  onChange={(v) => {
                    handleResponseSectionState("race", v.target.value);
                  }}
                />
              </div>
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Eye
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="eye"
                  placeholder="Eye"
                  value={responseSectionState.eye}
                  onChange={(v) => {
                    handleResponseSectionState("eye", v.target.value);
                  }}
                />
              </div>
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Hair
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="hair"
                  placeholder="Hair"
                  value={responseSectionState.hair}
                  onChange={(v) => {
                    handleResponseSectionState("hair", v.target.value);
                  }}
                />
              </div>
            </div>

            <div className="tab-form-row">
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Height
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="height"
                  placeholder="Height"
                  value={responseSectionState.height}
                  onChange={(v) => {
                    handleResponseSectionState("height", v.target.value);
                  }}
                />
                <input
                  type="text"
                  className="form-control py-1 new-input ml-1"
                  name="height2"
                  placeholder="Height"
                  value={responseSectionState.height2}
                  onChange={(v) => {
                    handleResponseSectionState("height2", v.target.value);
                  }}
                />
              </div>
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Weight
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="weight"
                  placeholder="Weight"
                  value={responseSectionState.weight}
                  onChange={(v) => {
                    handleResponseSectionState("weight", v.target.value);
                  }}
                />
                <input
                  type="text"
                  className="form-control py-1 new-input ml-1"
                  name="weight2"
                  placeholder="Weight"
                  value={responseSectionState.weight2}
                  onChange={(v) => {
                    handleResponseSectionState("weight2", v.target.value);
                  }}
                />
              </div>
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Gender
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="gender"
                  placeholder="Gender"
                  value={responseSectionState.gender}
                  onChange={(v) => {
                    handleResponseSectionState("gender", v.target.value);
                  }}
                />
              </div>
            </div>

            <div className="tab-form-row">
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  Address
                </label>
              </div>
              <div className="col-8 d-flex align-self-center justify-content-end">
                <textarea
                  className="form-control py-1 new-input"
                  rows="3"
                  name="address"
                  placeholder="Address"
                  value={responseSectionState.address}
                  onChange={(v) => {
                    handleResponseSectionState("address", v.target.value);
                  }}
                />
              </div>
            </div>

            <div className="tab-form-row">
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  SSN
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="ssn"
                  placeholder="SSN"
                  value={responseSectionState.ssn}
                  onChange={(v) => {
                    handleResponseSectionState("ssn", v.target.value);
                  }}
                />
              </div>
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  OLS
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="ols"
                  placeholder="OLS"
                  value={responseSectionState.ols}
                  onChange={(v) => {
                    handleResponseSectionState("ols", v.target.value);
                  }}
                />
              </div>
            </div>

            <div className="tab-form-row">
              <div className="col-1 d-flex align-self-center justify-content-end">
                <label className="tab-form-label">
                  OLY
                </label>
              </div>
              <div className="col-2 d-flex align-self-center justify-content-end">
                <input
                  type="text"
                  className="form-control py-1 new-input"
                  name="oly"
                  placeholder="OLY"
                  value={responseSectionState.oly}
                  onChange={(v) => {
                    handleResponseSectionState("oly", v.target.value);
                  }}
                />
              </div>

            </div>

          </div>
        </div>
        <div className="col-5">
          <fieldset className="ncic-main-container" style={{ overflowY: "auto", overflowX: "hidden", }}>
            <div style={{ fontSize: "13px" }}>LIC RND9472  JUL/2028     EWT 3200  GWT 4200  <br />
              STANDARD PLT, STKR REG CLASS 02  $82.75  TRAVIS CNTY <br />
              TITLE 88523609712004567  ISSUED 05/03/2010  ODOMETER 112456 <br />
              REG DT 07/08/2023 <br />

              2003,HONDA,ACCORD,SEDAN,1HGCM82633A004352,PASS,COLOR: BLK, PRICE $7,800.00 <br />
              STYLE: SDN <br />
              MAKE: HONDA<br />
              MODEL: ACCORD<br />

              PRIMARY OFFICER: JOHN DAVIS, BADGE# TX04578<br />
              DEPT: AUSTIN PD<br />

              OWNER JOHN SMITH,ID#=TX99887766,<br />
              DOB: 07/15/1985, RAC: W, SEX: M, ETN: H, EYE: BLU, HAI: BLK, HGT: 5'11", WGT: 051<br />
              ADDRESS: 1509 RHAPSODY RIDGE, CEDAR PARK, TX 78613<br />
              LIC#: TX12345678<br />
              SIC: 456321789<br />
              SSN: 999-99-9999<br />
              OLN: TX7654321<br />

              LIEN 05/10/2010, LENDER: LONE STAR AUTO FINANCE INC, PO BOX 12345, AUSTIN, TX 78701<br />

              PLATE AGE: 5  LAST ACTIVITY 02/20/2024  RENEW OFC: 198<br />
              REMARKS: PAPER TITLE. REGISTRATION CLEARED. EMISSION PASSED<br />

              ORI: 587412  IN: MVD 3 AT 15JUL2025 10:25:35<br />
              OUT: LAX3 9 AT 15JUL2025 10:25:35<br />
            </div>
          </fieldset>
        </div>
      </div>
      <div className="table-responsive h-full mt-2" style={{ position: "sticky" }}>
        <DataTable
          dense
          columns={vehicleColumn}
          data={dataVehicleList}
          customStyles={tableCustomStyles}
          pagination
          responsive
          striped
          highlightOnHover
          fixedHeader
          selectableRowsHighlight
          noDataComponent={dataVehicleList?.length > 0 ? "There are no data to display" : 'There are no data to display'}
          fixedHeaderScrollHeight="190px"
          persistTableHead={true}
        />
      </div>
    </fieldset>
  )
}

export default ResponseSection