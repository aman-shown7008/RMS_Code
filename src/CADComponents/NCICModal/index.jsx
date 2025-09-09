import { memo, useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import DataTable from "react-data-table-component";
import { Tab } from 'react-bootstrap';
import NCICNav from "./NCICNavBar/NCICNav";
import VINSection from "./NCICTabSection/VINSection";
import NameSection from "./NCICTabSection/NameSection";
import { compareStrings, isEmptyCheck } from "../../CADUtils/functions/common";
import { getShowingMonthDateYear, getShowingWithOutTime, tableCustomStyles } from "../../Components/Common/Utility";
import useObjState from "../../CADHook/useObjState";
import { AgencyContext } from "../../Context/Agency/Index";
import './index.css';
import ResponseSection from "./ResponseSection";
import Tooltip from "../Common/Tooltip";
import WantedSection from "./NCICTabSection/WantedSection";
import DriverLicenseSection from "./NCICTabSection/DriverLicenseSection";
import WantedCheckSection from "./NCICTabSection/WantedCheckSection";
import StolenVehicleSection from "./NCICTabSection/StolenVehicleSection";

const NCICModal = (props) => {
    const { openNCICModal, setOpenNCICModal, isNameCallTaker, setIsNameCallTaker, nameData = {} } = props;
    const { datezone } =
        useContext(AgencyContext);

    const [viewMode, setViewMode] = useState('mix'); // default to 'mix'
    const [searchListData, setSearchListData] = useState([]);
    const [tabState, setTabState] = useState('vin-container');
    const [viewSummary, setViewSummary] = useState(false);

    // Handle tab state when isNameCallTaker changes
    useEffect(() => {
        if (isNameCallTaker) {
            // If isNameCallTaker is true, set default tab to 'driver-license'
            setTabState('driver-license');
        }
    }, [isNameCallTaker]);

    const [
        nameSectionState,
        setNameSectionState,
        handleNameSectionState,
        clearNameSectionState,
    ] = useObjState({
        id: "",
        isByRQ_RNQ_QM: "QM",
        lastName: "",
        firstName: "",
        middleName: "",
        suffix: "",
        sex: "",
        race: "",
        age: "",
        ethnicity: "",
        eyes: "",
        hair: "",
        height: "",
        height2: "",
        weight: "",
        weight2: "",
        createdDateTime: "",
        st: "",
        dob: ""
    });

    const [
        vehicleSectionState,
        setVehicleSectionState,
        handleVehicleSectionState,
        clearVehicleSectionState,
    ] = useObjState({
        id: "",
        isByRQ_RNQ_QM: "RQ",
        lastName: "",
        firstName: "",
        middleName: "",
        suffix: "",
        dob: "",
        plateNo: "",
        platExpires: "",
        playType: "",
        VIN: "",
        make: "",
        manuYear: "",
        plateState: "",
        createdDateTime: "",
    });

    const [
        wantedCheckSectionState,
        setWantedCheckSectionState,
        handleWantedCheckSectionState,
        clearWantedCheckSectionState,
    ] = useObjState({
        id: "",
        isByRSDW_RSDWW: "RQ",
        lastName: "",
        firstName: "",
        middleName: "",
        suffix: "",
        dob: "",
        plateNo: "",
        platExpires: "",
        playType: "",
        VIN: "",
        make: "",
        manuYear: "",
        plateState: "",
        createdDateTime: "",
    });

    const [
        driverLicenseSectionState,
        setDriverLicenseSectionState,
        handleDriverLicenseSectionState,
        clearDriverLicenseSectionState,
    ] = useObjState({
        id: "",
        isByRQ_RNQ_QM: "DQ",
        lastName: "",
        firstName: "",
        middleName: "",
        sex: "",
        rac: "",
        dob: "",
        st: "",
        oln: "",
        createdDateTime: "",
    });

    const [
        wantedSectionState,
        setWantedSectionState,
        handleWantedSectionState,
        clearWantedSectionState,
    ] = useObjState({
        id: "",
        isByRQ_RNQ_QM: "QM",
        DOB: "",
        lastName: "",
        firstName: "",
        middleName: "",
        suffix: "",
        sex: "",
        race: "",
        age: "",
        ethnicity: "",
        eyes: "",
        hair: "",
        height: "",
        height2: "",
        weight: "",
        weight2: "",
        createdDateTime: "",
        SMT: "",
        MiscellaneousIDNumber: "",
        FBINumber: "",
        SSN: "",
    });

    const [
        errorWantedSectionState,
        ,
        handleErrorWantedSectionState,
        ,
    ] = useObjState({
        lastName: false,
        firstName: false,
        middleName: false,
        sex: false,
        race: false,
        DOB: false,
    });

    const [
        stolenVehicleSectionState,
        setStolenVehicleSectionState,
        handleStolenVehicleSectionState,
        clearStolenVehicleSectionState,
    ] = useObjState({
        id: "",
        isByRQ_RNQ_QM: "QV",
        ncicNumber: "",
        licensePlate: "",
        licenseState: "",
        vin: "",
        vehicleMake: "",
        createdDateTime: "",
    });

    useEffect(() => {
        if (!!nameData?.LastName) {
            setDriverLicenseSectionState({
                lastName: nameData?.LastName,
                firstName: nameData?.FirstName,
                middleName: nameData?.MiddleName,
                suffix: nameData?.SuffixID,
                sex: nameData?.SexID,
                race: nameData?.RaceID,
                st: nameData?.DLStateID,
                dob: new Date(nameData?.DateOfBirth),
            });
            setVehicleSectionState({
                lastName: nameData?.LastName,
                firstName: nameData?.FirstName,
                middleName: nameData?.MiddleName,
                suffix: nameData?.SuffixID,
                dob: new Date(nameData?.DateOfBirth),
            });
            setNameSectionState({
                lastName: nameData?.LastName,
                firstName: nameData?.FirstName,
                middleName: nameData?.MiddleName,
                suffix: nameData?.SuffixID,
                sex: nameData?.SexID,
                race: nameData?.RaceID,
                age: nameData?.Age,
                ethnicity: nameData?.Ethnicity,
                eyes: nameData?.Eyes,
                hair: nameData?.Hair,
                height: nameData?.HeightFrom,
                height2: nameData?.HeightTo,
                weight: nameData?.WeightFrom,
                weight2: nameData?.WeightTo,
                st: nameData?.DLStateID,
                dob: new Date(nameData?.DateOfBirth),
            })
            setWantedSectionState({
                DOB: new Date(nameData?.DateOfBirth),
                lastName: nameData?.LastName,
                firstName: nameData?.FirstName,
                middleName: nameData?.MiddleName,
                suffix: nameData?.SuffixID,
                sex: nameData?.SexID,
                race: nameData?.RaceID,
                age: nameData?.Age,
                ethnicity: nameData?.Ethnicity,
                eyes: nameData?.Eyes,
                hair: nameData?.Hair,
                height: nameData?.HeightFrom,
                height2: nameData?.HeightTo,
                weight: nameData?.WeightFrom,
                weight2: nameData?.WeightTo,
                createdDateTime: nameData?.CreatedDateTime,
                SMT: nameData?.SMT,
                MiscellaneousIDNumber: "",
                FBINumber: "",
                SSN: "",
            })
            setWantedCheckSectionState({
                lastName: nameData?.LastName,
                firstName: nameData?.FirstName,
                middleName: nameData?.MiddleName,
                suffix: nameData?.SuffixID,
                dob: new Date(nameData?.DateOfBirth),
                plateNo: "",
                platExpires: "",
                playType: "",
                VIN: "",
                make: "",
                manuYear: "",
                plateState: "",
                createdDateTime: "",
                sex: nameData?.SexID,
                race: nameData?.RaceID,
                age: nameData?.Age,
            })
        }
    }, [nameData, setDriverLicenseSectionState]);

    const onCloseNCICModal = () => {
        setOpenNCICModal(false);
        setViewMode('mix');
        setTabState('vin-container'); // Reset to default tab
        setViewSummary(false);
        clearDriverLicenseSectionState();
        clearWantedSectionState();
        clearNameSectionState();
        clearVehicleSectionState();
        clearStolenVehicleSectionState();
        setIsNameCallTaker(false);
    };

    // Logic to set view based on button clicks
    const handleMixClick = () => {
        setViewMode('mix');
    };
    const handleResponseClick = () => {
        setViewMode('response');
    };

    const handleRequestClick = () => {
        setViewMode('request');
    };



    const formatObjectToString = (obj) => {
        const keyLabelMap = {
            lastName: "LastName",
            firstName: "FirstName",
            middleName: "MiddleName",
            suffix: "Suffix",
            dob: "DOB",
            plateNo: "Plate No.",
            platExpires: "Plate Expires",
            playType: "Plate Type",
            VIN: "VIN",
            make: "Make",
            manuYear: "Manu. Year",
            plateState: "PlateState",
            sex: "Gender",
            race: "Race",
            age: "Age",
            ethnicity: "Ethnicity",
            eyes: "Eyes",
            hair: "Hair",
            height: "Height",
            weight: "Weight"
        };

        return Object.entries(keyLabelMap)
            .filter(([key]) => obj[key] !== "" && obj[key] !== null && obj[key] !== undefined)
            .map(([key, label]) => `${label}\\${obj[key]}`)
            .join(', ');
    };


    const handleClearSearch = () => {
        clearVehicleSectionState();
        clearNameSectionState()
    };

    // Load data from localStorage on component mount
    useEffect(() => {

        const data = localStorage.getItem('NCICSearchList');
        if (data) {
            setSearchListData(JSON.parse(data));
        }

    }, [tabState]);

    const validateFormWantedSectionState = () => {
        let isError = false;

        const keys = Object.keys(errorWantedSectionState);
        keys.map((field) => {
            const value = wantedSectionState[field];

            if (
                (field === "lastName" && isEmptyCheck(value)) ||
                (field === "firstName" && isEmptyCheck(value)) ||
                (field === "sex" && isEmptyCheck(value)) ||
                (field === "DOB" && isEmptyCheck(value)) ||
                (field === "race" && isEmptyCheck(value))
            ) {
                handleErrorWantedSectionState(field, true);
                isError = true;
            } else {
                handleErrorWantedSectionState(field, false);
            }

            return null;
        });

        return !isError;
    };

    const handleSendClick = () => {

        const timestamp = Date.now(); // e.g., 1720952907321
        const id = parseInt(timestamp.toString().slice(-5));
        if (tabState === 'vin-container') {
            const vehicleData = {
                id: id,
                isByRQ_RNQ_QM: vehicleSectionState?.isByRQ_RNQ_QM,
                lastName: vehicleSectionState?.lastName,
                firstName: vehicleSectionState?.firstName,
                middleName: vehicleSectionState?.middleName,
                suffix: vehicleSectionState?.suffix,
                dob: vehicleSectionState?.dob ? getShowingWithOutTime(vehicleSectionState?.dob) : null,
                plateNo: vehicleSectionState?.plateNo,
                platExpires: vehicleSectionState?.platExpires ? getShowingWithOutTime(vehicleSectionState?.platExpires) : null,
                playType: vehicleSectionState?.playType,
                VIN: vehicleSectionState?.VIN,
                make: vehicleSectionState?.make,
                manuYear: vehicleSectionState?.manuYear,
                plateState: vehicleSectionState?.plateState,
                createdDateTime: getShowingMonthDateYear(new Date(datezone)),
            };

            // Append new data to the dataList array
            const updatedVehicleDataList = [...searchListData, vehicleData];

            // Update state and localStorage
            setSearchListData(updatedVehicleDataList);
            localStorage.setItem('NCICSearchList', JSON.stringify(updatedVehicleDataList));

            // Optionally, reset the form fields
            setVehicleSectionState({
                id: "",
                isByRQ_RNQ_QM: "RQ",
                lastName: "",
                firstName: "",
                middleName: "",
                suffix: "",
                dob: "",
                plateNo: "",
                platExpires: "",
                playType: "",
                VIN: "",
                make: "",
                manuYear: "",
                plateState: "",
                createdDateTime: "",
            });

        } else if (tabState === 'name-container') {
            // Create a new data object to add to the array
            const nameNewData = {
                id: id,
                lastName: nameSectionState.lastName,
                firstName: nameSectionState.firstName,
                middleName: nameSectionState.middleName,
                suffix: nameSectionState.suffix,
                sex: nameSectionState.sex,
                race: nameSectionState.race,
                age: nameSectionState.age,
                ethnicity: nameSectionState.ethnicity,
                eyes: nameSectionState.eyes,
                hair: nameSectionState.hair,
                height: nameSectionState.height,
                weight: nameSectionState.weight,
                createdDateTime: getShowingMonthDateYear(new Date(datezone)),
                isByRQ_RNQ_QM: nameSectionState.isByRQ_RNQ_QM,
            };

            const updatedNameDataList = [...searchListData, nameNewData];

            // Update state and localStorage
            setSearchListData(updatedNameDataList);
            localStorage.setItem('NCICSearchList', JSON.stringify(updatedNameDataList));

            // Optionally, reset the form fields
            setNameSectionState({
                id: "",
                isByRQ_RNQ_QM: "QM",
                lastName: "",
                firstName: "",
                middleName: "",
                suffix: "",
                sex: "",
                race: "",
                age: "",
                ethnicity: "",
                eyes: "",
                hair: "",
                height: "",
                weight: "",
                createdDateTime: "",
            });
        } else if (tabState === 'wanted-container') {
            if (!validateFormWantedSectionState()) return
            // Create a new data object to add to the array
            // const nameNewData = {
            //     id: id,
            //     lastName: nameSectionState.lastName,
            //     firstName: nameSectionState.firstName,
            //     middleName: nameSectionState.middleName,
            //     suffix: nameSectionState.suffix,
            //     sex: nameSectionState.sex,
            //     race: nameSectionState.race,
            //     age: nameSectionState.age,
            //     ethnicity: nameSectionState.ethnicity,
            //     DOB: nameSectionState.DOB,
            //     eyes: nameSectionState.eyes,
            //     hair: nameSectionState.hair,
            //     height: nameSectionState.height,
            //     weight: nameSectionState.weight,
            //     createdDateTime: getShowingMonthDateYear(new Date(datezone)),
            //     isByRQ_RNQ_QM: nameSectionState.isByRQ_RNQ_QM,
            // };

            // const updatedNameDataList = [...searchListData, nameNewData];

            // Update state and localStorage
            // setSearchListData(updatedNameDataList);
            // localStorage.setItem('NCICSearchList', JSON.stringify(updatedNameDataList));

            // Optionally, reset the form fields
            // setNameSectionState({
            //     id: "",
            //     isByRQ_RNQ_QM: "QM",
            //     lastName: "",
            //     firstName: "",
            //     middleName: "",
            //     suffix: "",
            //     sex: "",
            //     race: "",
            //     age: "",
            //     ethnicity: "",
            //     eyes: "",
            //     hair: "",
            //     height: "",
            //     weight: "",
            //     createdDateTime: "",
            // });
        } else if (tabState === 'wantedCheck-container') {
            if (!validateFormWantedSectionState()) return
            // Create a new data object to add to the array
            // const nameNewData = {
            //     id: id,
            //     lastName: nameSectionState.lastName,
            //     firstName: nameSectionState.firstName,
            //     middleName: nameSectionState.middleName,
            //     suffix: nameSectionState.suffix,
            //     sex: nameSectionState.sex,
            //     race: nameSectionState.race,
            //     age: nameSectionState.age,
            //     ethnicity: nameSectionState.ethnicity,
            //     DOB: nameSectionState.DOB,
            //     eyes: nameSectionState.eyes,
            //     hair: nameSectionState.hair,
            //     height: nameSectionState.height,
            //     weight: nameSectionState.weight,
            //     createdDateTime: getShowingMonthDateYear(new Date(datezone)),
            //     isByRSDW_RSDWW: nameSectionState.isByRSDW_RSDWW,
            // };

            // const updatedNameDataList = [...searchListData, nameNewData];

            // Update state and localStorage
            // setSearchListData(updatedNameDataList);
            // localStorage.setItem('NCICSearchList', JSON.stringify(updatedNameDataList));

            // Optionally, reset the form fields
            // setNameSectionState({
            //     id: "",
            //     isByRQ_RNQ_QM: "QM",
            //     lastName: "",
            //     firstName: "",
            //     middleName: "",
            //     suffix: "",
            //     sex: "",
            //     race: "",
            //     age: "",
            //     ethnicity: "",
            //     eyes: "",
            //     hair: "",
            //     height: "",
            //     weight: "",
            //     createdDateTime: "",
            // });
        }
    };

    const vehicleColumn = [
        {
            name: 'Request Criteria',
            selector: row => formatObjectToString(row),
            sortable: true,
            style: {
                position: "static",
            },
            cell: (row) => (
                <Tooltip text={formatObjectToString(row) || ''} isRight maxLength={20} />
            ),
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
                    onClick={() => { setViewSummary(true); }}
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
        <>
            <div className="cad-css">
                {openNCICModal ? (
                    <>
                        <dialog
                            className="modal fade"
                            style={{
                                background: "rgba(0,0,0, 0.5)",
                                zIndex: "200",
                                overflowY: "hidden"
                            }}
                            id="NCICModal"
                            tabIndex="-1"
                            aria-hidden="true"
                            data-backdrop="false"
                        >
                            <div className="modal-dialog modal-dialog-centered modal-xl">
                                <div className="modal-content modal-content-ncic"
                                    style={{
                                        maxHeight: "calc(100vh - 100px)",
                                        overflowY: "auto",
                                        overflowX: "hidden",
                                    }}
                                >
                                    <div className="modal-body modal-body-ncic">
                                        <div className="modal-main-ncic">
                                            <div className="row">
                                                <div className="col-12 p-0 pb-2">
                                                    <div className="py-0 px-2 d-flex justify-content-between align-items-center">
                                                        <p
                                                            className="p-0 m-0 font-weight-medium"
                                                            style={{
                                                                fontSize: 18,
                                                                fontWeight: 500,
                                                                letterSpacing: 0.5,
                                                            }}
                                                        >
                                                            NCIC
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <Tab.Container activeKey={tabState}>
                                                {viewMode !== 'response' && <NCICNav tabState={tabState} setTabState={setTabState} isNameCallTaker={isNameCallTaker} />}
                                                {viewMode === 'response' ? <ResponseSection dataVehicleList={searchListData} /> :
                                                    <fieldset className="ncic-main-container">
                                                        <div className="d-flex">
                                                            <div className={`${viewMode === 'mix' ? 'col-6' : 'col-12'
                                                                }`}>
                                                                {/* Left side: Tab Content */}
                                                                <Tab.Content>
                                                                    {/* VIN Section */}
                                                                    <Tab.Pane eventKey="vin-container">
                                                                        <VINSection vehicleSectionState={vehicleSectionState} setVehicleSectionState={setVehicleSectionState} handleVehicleSectionState={handleVehicleSectionState} clearVehicleSectionState={clearVehicleSectionState} />
                                                                    </Tab.Pane>

                                                                    {/* By Wanted */}
                                                                    <Tab.Pane eventKey="wantedCheck-container">
                                                                        <WantedCheckSection wantedCheckSectionState={wantedCheckSectionState} setWantedCheckSectionState={setWantedCheckSectionState} handleWantedCheckSectionState={handleWantedCheckSectionState} clearWantedCheckSectionState={clearWantedCheckSectionState} />
                                                                    </Tab.Pane>

                                                                    {/* By Name */}
                                                                    <Tab.Pane eventKey="name-container">
                                                                        <NameSection nameSectionState={nameSectionState} setNameSectionState={setNameSectionState} handleNameSectionState={handleNameSectionState} clearNameSectionState={clearNameSectionState} />
                                                                    </Tab.Pane>

                                                                    {/* By Wanted */}
                                                                    <Tab.Pane eventKey="wanted-container">
                                                                        <WantedSection wantedSectionState={wantedSectionState} setWantedSectionState={setWantedSectionState} handleWantedSectionState={handleWantedSectionState} clearWantedSectionState={clearWantedSectionState} errorWantedSectionState={errorWantedSectionState} />
                                                                    </Tab.Pane>

                                                                    <Tab.Pane eventKey="driver-license">
                                                                        <DriverLicenseSection
                                                                            driverLicenseSectionState={driverLicenseSectionState}
                                                                            setDriverLicenseSectionState={setDriverLicenseSectionState}
                                                                            handleDriverLicenseSectionState={handleDriverLicenseSectionState}
                                                                        />
                                                                    </Tab.Pane>
                                                                    <Tab.Pane eventKey="stolen-vehicle">
                                                                        <StolenVehicleSection stolenVehicleSectionState={stolenVehicleSectionState} setStolenVehicleSectionState={setStolenVehicleSectionState} handleStolenVehicleSectionState={handleStolenVehicleSectionState} />
                                                                    </Tab.Pane>
                                                                </Tab.Content>
                                                            </div>
                                                            {/* Right side: Test Divs */}
                                                            {
                                                                viewMode === 'mix' && (
                                                                    <div className="col-6 d-flex flex-column">
                                                                        {/* View Section */}
                                                                        {viewSummary && <div className="">
                                                                            <fieldset className="ncic-main-container" style={{ overflowY: "auto", overflowX: "hidden", }}>
                                                                                <div style={{ fontSize: "13px" }}> LIC RND9472  JUL/2028     EWT 3200  GWT 4200  <br />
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
                                                                        </div>}

                                                                        {/* Table Section */}
                                                                        <div className="">
                                                                            <Tab.Content
                                                                                className={`${viewMode === 'mix' ? 'w-100' : 'w-100'
                                                                                    } overflow-y-auto overflow-x-hidden`}
                                                                            >
                                                                                {/* VIN Section */}
                                                                                {/* <Tab.Pane eventKey="vin-container"> */}
                                                                                <div className="table-responsive h-full mt-2" style={{ position: "sticky" }}>
                                                                                    <DataTable
                                                                                        dense
                                                                                        columns={vehicleColumn}
                                                                                        data={searchListData}
                                                                                        customStyles={tableCustomStyles}
                                                                                        pagination
                                                                                        responsive
                                                                                        striped
                                                                                        highlightOnHover
                                                                                        fixedHeader
                                                                                        selectableRowsHighlight
                                                                                        // noDataComponent={isNoData ? "There are no data to display" : 'There are no data to display'}
                                                                                        fixedHeaderScrollHeight="190px"
                                                                                        persistTableHead={true}
                                                                                    // onRowClicked={(row) => {
                                                                                    //     handelSetEditData(row); setClickedRow(row);
                                                                                    // }}
                                                                                    // conditionalRowStyles={conditionalRowStyles}

                                                                                    />
                                                                                </div>
                                                                                {/* </Tab.Pane> */}

                                                                            </Tab.Content>
                                                                        </div>
                                                                    </div>
                                                                )
                                                            }
                                                        </div >

                                                    </fieldset >
                                                }
                                            </Tab.Container >
                                        </div >

                                        {/* Buttons */}
                                        < div className="row" >
                                            <div className="col-12 p-0">
                                                <div className="d-flex justify-content-between tab-form-row-gap">
                                                    <div className="d-flex tab-form-row-gap">
                                                        <button
                                                            type="button"
                                                            className="save-button"
                                                            onClick={handleSendClick}
                                                        >
                                                            {"Send"}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="cancel-button"
                                                            onClick={handleClearSearch}

                                                        >
                                                            {"Clear"}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="save-button"
                                                        >
                                                            {"Name Export"}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="save-button"
                                                        >
                                                            {"Vehicle Export"}
                                                        </button>
                                                    </div>
                                                    <div className="d-flex tab-form-row-gap justify-content-center">
                                                        <button
                                                            type="button"
                                                            className="save-button"
                                                        >
                                                            {"HIT YQ/YR"}
                                                        </button>
                                                    </div>
                                                    <div className="d-flex tab-form-row-gap justify-content-end">
                                                        <button
                                                            type="button"
                                                            className="save-button"
                                                            onClick={handleRequestClick} // Show only left section
                                                        >
                                                            {"Request"}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="save-button"
                                                            onClick={handleMixClick} // Show both left and right sections
                                                        >
                                                            {"Mix"}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="save-button"
                                                            onClick={() => {
                                                                handleResponseClick();
                                                            }}
                                                        >
                                                            {"Response"}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            data-dismiss="modal"
                                                            className="cancel-button"
                                                            onClick={onCloseNCICModal}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </dialog>
                    </>
                ) : (
                    <> </>
                )
                }
            </div>
        </>
    );
};

// PropTypes definition
NCICModal.propTypes = {
    openNCICModal: PropTypes.bool.isRequired,
    setOpenNCICModal: PropTypes.func.isRequired,
    isNameCallTaker: PropTypes.bool,
    setIsNameCallTaker: PropTypes.func,
};

// Default props
NCICModal.defaultProps = {
    isNameCallTaker: false,
    setIsNameCallTaker: () => { },
    openNCICModal: false,
    setOpenNCICModal: () => { },
};

export default memo(NCICModal);
