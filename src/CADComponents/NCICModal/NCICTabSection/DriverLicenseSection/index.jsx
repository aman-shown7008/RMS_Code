import Select from "react-select";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { get_State_Drp_Data } from "../../../../redux/actions/DropDownsData";
import { colourStyles } from "../../../Utility/CustomStylesForReact";
import { fetchPostData } from "../../../../Components/hooks/Api";
import { Comman_changeArrayFormat } from "../../../../Components/Common/ChangeArrayFormat";

const DriverLicenseSection = ({ driverLicenseSectionState, setDriverLicenseSectionState, handleDriverLicenseSectionState }) => {
    const dispatch = useDispatch();
    const localStoreData = useSelector((state) => state.Agency.localStoreData);
    const stateList = useSelector((state) => state.DropDown.stateDrpData);
    const [sexIdDrp, setSexIdDrp] = useState([]);
    const [raceIdDrp, setRaceIdDrp] = useState([]);


    const [loginAgencyID, setLoginAgencyID] = useState('');

    const get_Name_Drp_Data = (loginAgencyID) => {
        const val = { AgencyID: loginAgencyID, }
        fetchPostData('MasterName/GetNameDropDown', val).then((data) => {
            if (data) {
                setSexIdDrp(Comman_changeArrayFormat(data[0]?.Gender, 'SexCodeID', 'Description'));
                setRaceIdDrp(Comman_changeArrayFormat(data[0]?.Race, 'RaceTypeID', 'Description'));

            } else {
                setSexIdDrp([]);
                setRaceIdDrp([]);
            }
        })
    };


    useEffect(() => {
        const savedState = localStorage.getItem('driverLicenseSectionState');
        if (savedState) {
            setDriverLicenseSectionState(JSON.parse(savedState));
        }
    }, []);

    useEffect(() => {
        if (localStoreData) {
            setLoginAgencyID(localStoreData?.AgencyID);
        }
    }, [localStoreData]);

    useEffect(() => {
        if (loginAgencyID) {
            if (stateList?.length === 0) { dispatch(get_State_Drp_Data()) };
            get_Name_Drp_Data(loginAgencyID)
        }
    }, [loginAgencyID])

    return (
        <>
            <fieldset className="ncic-main-container">
                <legend className="ncic-legend">{'Driver\'s License Query (DQ)'}</legend>
                <p className="ncic-warning-text">{'(Last Name and First Name)/License Number is required.'}</p>
                <div className="ncic-form-container mt-3">
                    {/* NAM - Name */}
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
                                value={driverLicenseSectionState?.lastName}
                                onChange={(v) => {
                                    const value = v.target.value;
                                    handleDriverLicenseSectionState("lastName", value);
                                }}
                                disabled={driverLicenseSectionState?.oln ? true : false}
                            />
                        </div>
                    </div>
                    <div className="tab-form-row">
                        <div className="col-3 d-flex align-self-center justify-content-end">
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
                                value={driverLicenseSectionState?.firstName}
                                onChange={(v) => {
                                    const value = v.target.value;
                                    handleDriverLicenseSectionState("firstName", value);
                                }}
                                disabled={driverLicenseSectionState?.oln ? true : false}
                            />
                        </div>
                    </div>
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
                                placeholder="Middle Name (Optional)"
                                value={driverLicenseSectionState?.middleName}
                                onChange={(v) => {
                                    const value = v.target.value;
                                    handleDriverLicenseSectionState("middleName", value);
                                }}
                                disabled={driverLicenseSectionState?.oln ? true : false}
                            />
                        </div>
                    </div>
                    {/* SEX - Sex */}
                    <div className="tab-form-row">
                        <div className="col-3 d-flex align-self-center justify-content-end">
                            <label className="tab-form-label">
                                Sex :
                            </label>
                        </div>
                        <div className="col-6">
                            <Select
                                styles={colourStyles}
                                placeholder="Select"
                                isClearable
                                options={sexIdDrp}
                                value={driverLicenseSectionState?.sex ? sexIdDrp?.find((i) => i?.value === driverLicenseSectionState?.sex) : ""}
                                onChange={(e) => {
                                    handleDriverLicenseSectionState("sex", e?.value);
                                }}
                            />
                        </div>
                    </div>
                    {/* RAC - Race */}
                    <div className="tab-form-row">
                        <div className="col-3 d-flex align-self-center justify-content-end">
                            <label className="tab-form-label">
                                Race :
                            </label>
                        </div>
                        <div className="col-6">
                            <Select
                                styles={colourStyles}
                                placeholder="Select"
                                isClearable
                                options={raceIdDrp}
                                maxMenuHeight={130}
                                value={driverLicenseSectionState?.race ? raceIdDrp?.find((i) => i?.value === driverLicenseSectionState?.race) : ""}
                                onChange={(e) => {
                                    handleDriverLicenseSectionState("race", e?.value);
                                }}
                            />
                        </div>
                    </div>
                    {/* DOB - Date of Birth */}
                    <div className="tab-form-row">
                        <div className="col-3 d-flex align-self-center justify-content-end">
                            <label className="tab-form-label">
                                Date of Birth :
                            </label>
                        </div>
                        <div className="col-6 d-flex align-self-center justify-content-end">
                            <DatePicker
                                id='dob'
                                name='dob'
                                className='form-control py-1 new-input requiredColor'
                                dateFormat="MM/dd/yyyy"
                                isClearable={!!driverLicenseSectionState?.dob}
                                selected={
                                    driverLicenseSectionState?.dob
                                        ? (
                                            driverLicenseSectionState.dob.length === 8
                                                ? new Date(
                                                    parseInt(driverLicenseSectionState.dob.substring(0, 4)),
                                                    parseInt(driverLicenseSectionState.dob.substring(4, 6)) - 1,
                                                    parseInt(driverLicenseSectionState.dob.substring(6, 8))
                                                )
                                                : new Date(driverLicenseSectionState.dob)
                                        )
                                        : null
                                }
                                onChange={(date) => {
                                    if (date) {
                                        const year = date.getFullYear();
                                        const month = String(date.getMonth() + 1).padStart(2, '0');
                                        const day = String(date.getDate()).padStart(2, '0');
                                        const formattedDate = `${year}${month}${day}`;
                                        handleDriverLicenseSectionState("dob", formattedDate);
                                    } else {
                                        handleDriverLicenseSectionState("dob", "");
                                    }
                                }}
                                placeholderText="Select Date of Birth"
                                showMonthDropdown
                                showYearDropdown
                                dropdownMode="select"
                                autoComplete="off"
                                maxDate={new Date()}
                                peekNextMonth
                            />
                        </div>
                    </div>
                    {/* ST - State */}
                    <div className="tab-form-row">
                        <div className="col-3 d-flex align-self-center justify-content-end">
                            <label className="tab-form-label">
                                State :
                            </label>
                        </div>
                        <div className="col-6">
                            <Select
                                styles={colourStyles}
                                placeholder="Select"
                                isClearable
                                options={stateList}
                                maxMenuHeight={180}
                                menuPlacement="top"
                                value={driverLicenseSectionState?.st ? stateList?.find((i) => i?.value === driverLicenseSectionState?.st) : ""}
                                onChange={(e) => {
                                    handleDriverLicenseSectionState("st", e?.value);
                                }}
                                className={"requiredColor"}
                            />
                        </div>
                    </div>
                    {/* OLN - Driver's License Number */}
                    <div className="tab-form-row">
                        <div className="col-3 d-flex align-self-center justify-content-end">
                            <label className="tab-form-label">
                                License Number :
                            </label>
                        </div>
                        <div className="col-6 d-flex align-self-center justify-content-end">
                            <input
                                type="text"
                                className="form-control py-1 new-input requiredColor"
                                name="oln"
                                placeholder="Driver's License Number"
                                value={driverLicenseSectionState?.oln}
                                onChange={(v) => {
                                    const value = v.target.value;
                                    handleDriverLicenseSectionState("oln", value);
                                }}
                                disabled={(driverLicenseSectionState?.lastName && driverLicenseSectionState?.firstName) ? true : false}
                            />
                        </div>
                    </div>
                </div>
            </fieldset>
        </>
    )
}

export default DriverLicenseSection;