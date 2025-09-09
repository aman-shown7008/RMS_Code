import React, { useContext, useState, useEffect } from 'react';
import Select from "react-select";
import DatePicker from "react-datepicker";
import { AgencyContext } from '../../../../Context/Agency/Index';
import { getShowingDateText, getShowingMonthDateYear, Decrypt_Id_Name, base64ToString, stringToBase64, formatDate, filterPassedTimeZone, filterPassedTimeZoneException, nibrscolourStyles, } from '../../../Common/Utility';
import { AddDeleteUpadate, ScreenPermision, fetchPostData, fetchPostDataNibrs } from '../../../hooks/Api';
import { toastifyError, toastifySuccess } from '../../../Common/AlertMsg';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { RequiredFieldIncident, RequiredFieldIncidentCarboTheft, Space_NotAllow, } from '../../Utility/Personnel/Validation';
import { Comman_changeArrayFormat, threeColArray } from '../../../Common/ChangeArrayFormat';
import Location from '../../../Location/Location';
import Loader from '../../../Common/Loader';
import ChangesModal from '../../../Common/ChangesModal';
import { useDispatch, useSelector } from 'react-redux';
import { get_LocalStoreData } from '../../../../redux/actions/Agency';
import ListModal from '../../Utility/ListManagementModel/ListModal';
import { Incident_ReportDate } from '../../../../redux/actionTypes';
import { get_Incident_Drp_Data, } from '../../../../redux/actions/DropDownsData';
import { checkValidOffenderError, ErrorTooltip } from '../../../NIBRSError';
import MessageModelIncident from '../../../Common/MessageModelIncident';
import NirbsErrorShowModal from '../../../Common/NirbsErrorShowModal';
import NirbsAllModuleErrorShowModal from '../../../Common/NibrsAllModuleErrShowModal';


const IncidentHome = ({ incidentClick = false, isNibrsSummited = false }) => {

    let navigate = useNavigate();
    const dispatch = useDispatch()
    const uniqueId = sessionStorage.getItem('UniqueUserID') ? Decrypt_Id_Name(sessionStorage.getItem('UniqueUserID'), 'UForUniqueUserID') : '';
    const localStoreData = useSelector((state) => state.Agency.localStoreData);
    const rmsDispositionDrpData = useSelector((state) => state.DropDown.rmsDispositionDrpData);

    const { updateCount, get_IncidentTab_Count, get_Incident_Count, nibrsSubmittedAdministartive, setnibrsSubmittedAdministartive, incidentCount, exceptionalClearID, setChangesStatus, GetDataTimeZone, datezone, } = useContext(AgencyContext);

    const [reportedDate, setReportedDate] = useState(new Date(datezone));
    const [loder, setLoder] = useState(false);
    const [loginAgencyID, setLoginAgencyID] = useState('');
    const [loginPinID, setLoginPinID] = useState('');
    const [incidentID, setIncidentID] = useState();
    const [nibIncScreen, setNibIncScreen] = useState(false);
    const [OffenseState, setOffenseState] = useState(false);
    const [nibrsValidAllIncModule, setnibrsValidAllIncModule] = useState(false);
    const [incAllModuleValidateErrStr, setincAllModuleValidateErrStr] = useState('');

    //DropDown Value
    const [editval, setEditval] = useState([]);
    const [clsDrpCode, setClsDrpCode] = useState();
    const [exClsDateCode, setExClsDateCode] = useState();
    const [updateStatus, setUpdateStatus] = useState(0);
    const [openPage, setOpenPage] = useState('');
    const [statesChangeStatus, setStatesChangeStatus] = useState(false);
    const [carboTheft, setcarboTheft] = useState(false);
    const [adultArrestStatus, setadultArrestStatus] = useState(false);


    const [vehErrorStatus, setVehErrorStatus] = useState(false);
    const [propErrorStatus, setPropErrorStatus] = useState(false);
    const [offenseErrorStatus, setOffenseErrorStatus] = useState(false);
    const [victimErrorStatus, setVictimErrorStatus] = useState(false);
    const [offenderErrorStatus, setOffenderErrorStatus] = useState(false);
    const [incidentErrorStatus, setIncidentErrorStatus] = useState(false);



    // nibrs Validate Incident
    const [baseDate, setBaseDate] = useState('');
    const [oriNumber, setOriNumber] = useState('');
    const [incValidateErrStr, setIncValidateErrStr] = useState('');
    const [nibrsValidateIncidentData, setnibrsValidateIncidentData] = useState([]);
    const [nibrsErrModalStatus, setNibrsErrModalStatus] = useState(false);
    const [nibrsValidateloder, setnibrsValidateLoder] = useState(false);
    const [offenseClick, setoffenseClick] = useState(false);

    const [isOffenseInc, setIsOffenseInc] = useState(false);
    const [isGroup_B_Offense_ArrestInc, setIsGroup_B_Offense_ArrestInc] = useState(false);
    const [isSuspectedDrugTypeErrorStatus, setSuspectedDrugTypeErrorStatus] = useState(false);
    const [isPropertyIdZeroError, setIsPropertyIdZeroError] = useState(false);


    /// Error String
    const [administrativeErrorString, setAdministrativeErrorString] = useState('');
    const [IncidentErrorString, setIncidentErrorString] = useState('');
    const [offenseErrorString, setOffenseErrorString] = useState('');
    const [victimErrorString, setVictimErrorString] = useState('');
    const [offenderErrorString, setOffenderErrorString] = useState('');
    const [propertyErrorString, setPropertyErrorString] = useState('');
    const [vehicleErrorString, setVehicleErrorString] = useState('');

    const [value, setValue] = useState({
        'IncidentID': '', 'ReportedDate': '', 'OccurredFrom': '', 'OccurredTo': '', 'BIBRSDate': getShowingMonthDateYear(datezone), 'FinishedDate': '', 'DispositionDate': '', 'NIBRSclearancedate': '', 'IncidentNumber': "Auto Generated", 'CrimeLocation': '', 'DispositionComments': '', 'AgencyName': '', 'RMSCFSCodeID': '', 'NIBRSClearanceID': '', 'RMSDispositionId': '', 'ReceiveSourceID': '', 'CADCFSCodeID': '', 'CADDispositionId': '', 'AgencyID': '', 'IsVerify': true, 'crimelocationid': 0, 'FBIID': '', 'IsIncidentCode': true, 'DispatchedDate': '', 'ArrivedDate': '', 'DirectionPrefix': '', 'Street': '', 'DirectionSufix': '', 'TypeSufix': '', 'City': '', 'State': '', 'ZipCode': '', 'PremiseNo': '', 'ApartmentNo': '', 'CommonPlace': '', 'ApartmentType': '', 'Street_Parse': '', 'PremiseNo_Parse': '', 'DirectionPrefix_Parse': '',
        'TypeSuffix_Parse': '', 'DirectionSuffix_Parse': '', 'ZipCodeID': '', 'CityID': '', 'IsUsLocation': '', 'CountryID': '', 'Country': '', 'point_of_interest': '', 'neighborhood': '', 'subpremise': '', 'premise': '', 'CreatedByUserFK': '', 'ModifiedByUserFK': '', 'OffenseType': '', 'OffenseTypeID': '', 'Address': '', 'CADIncidentNumber': '', 'MasterIncidentNumber': '', 'IsCargoTheftInvolved': null, 'InitAdjust': '', 'AttempComp': '',

    })

    const [errors, setErrors] = useState({
        'OccuredError': '', 'CrimeLocationError': '', 'ExceptionalClearaceError': '', 'IsVerify': '', 'NIBRSclearancedateError': '', 'IncNumberError': '', 'NIBRSclearancedateError': '', 'IncNumberError': '', 'OffenceTypeError': '', 'CargoTheftError': "",

        'FBIIDError': '',
    })

    const useQuery = () => {
        const params = new URLSearchParams(useLocation().search);
        return {
            get: (param) => params.get(param)
        };
    };

    const query = useQuery();
    var IncID = query?.get("IncId");
    var IncNo = query?.get("IncNo");
    var IncSta = query?.get("IncSta");
    if (!IncID) IncID = 0;
    else IncID = parseInt(base64ToString(IncID));

    useEffect(() => {
        if (!localStoreData.AgencyID || !localStoreData.PINID) {
            if (uniqueId) dispatch(get_LocalStoreData(uniqueId));
        }
    }, []);

    useEffect(() => {
        if (localStoreData) {
            setValue({ ...value, 'AgencyID': localStoreData?.AgencyID, 'CreatedByUserFK': localStoreData?.PINID });
            setLoginAgencyID(localStoreData?.AgencyID);
            setLoginPinID(localStoreData?.PINID);
            setLoder(true);
            GetDataTimeZone(localStoreData?.AgencyID);
            get_Incident_Count(IncID, localStoreData?.PINID);
            setBaseDate(localStoreData?.BaseDate ? localStoreData?.BaseDate : null);
            setOriNumber(localStoreData?.ORI);
        }
    }, [localStoreData]);

    useEffect(() => {
        const defaultDate = datezone ? new Date(datezone) : null;

        setValue({ ...value, 'BIBRSDate': getShowingMonthDateYear(datezone), });
        if (IncID) {
            setIncidentID(IncID); GetEditData(IncID);
            get_IncidentTab_Count(IncID, loginPinID);
        } else {
            setIncidentID('');
            setClsDrpCode('')
        }
    }, [IncID, datezone]);

    const GetEditData = (incidentID) => {
        const val = { IncidentID: incidentID }
        fetchPostData('Incident/GetSingleData_Incident', val).then((res) => {
            if (res?.length > 0) {

                setEditval(res); setLoder(true);
            }
            else { setEditval([]); setLoder(true) }
        })
    }

    useEffect(() => {
        if (incidentID && (IncSta === true || IncSta === 'true')) {
            setValue({
                ...value,
                'IncidentID': editval[0]?.IncidentID, 'AgencyID': editval[0]?.AgencyID, 'CADDispositionId': editval[0]?.CADDispositionId, 'CADCFSCodeID': editval[0]?.CADCFSCodeID, 'RMSCFSCodeID': editval[0]?.RMSCFSCodeID, 'RMSDispositionId': editval[0]?.RMSDispositionId, 'NIBRSClearanceID': editval[0]?.NIBRSClearanceID, 'ReceiveSourceID': editval[0]?.ReceiveSourceID, 'crimelocationid': editval[0]?.crimelocationid, 'FBIID': editval[0]?.FBIID,
                //date fields
                'IncidentNumber': editval[0]?.IncidentNumber, 'CADIncidentNumber': editval[0]?.CADIncidentNumber, 'MasterIncidentNumber': editval[0]?.MasterIncidentNumber, 'ReportedDate': editval[0]?.ReportedDate ? getShowingDateText(editval[0]?.ReportedDate) : '', 'OccurredFrom': editval[0]?.OccurredFrom ? getShowingDateText(editval[0]?.OccurredFrom) : '',
                'OccurredTo': editval[0]?.OccurredTo ? getShowingDateText(editval[0]?.OccurredTo) : '', 'BIBRSDate': editval[0]?.BIBRSDate ? getShowingDateText(editval[0]?.BIBRSDate) : '',
                'DispositionDate': editval[0]?.DispositionDate ? editval[0]?.DispositionDate : '', 'NIBRSclearancedate': editval[0]?.NIBRSclearancedate ? getShowingDateText(editval[0]?.NIBRSclearancedate) : '', 'IsVerify': editval[0]?.IsVerify,
                //text
                'CrimeLocation': editval[0]?.CrimeLocation, 'DispositionComments': editval[0]?.DispositionComments,
                // location column
                'DirectionPrefix': editval[0]?.DirectionPrefix, 'Street': editval[0]?.Street, 'DirectionSufix': editval[0]?.DirectionSufix, 'TypeSufix': editval[0]?.TypeSufix, 'City': editval[0]?.City, 'State': editval[0]?.State, 'OffenseType': editval[0]?.OffenseType, 'OffenseTypeID': editval[0]?.OffenseTypeID, 'ZipCode': editval[0]?.ZipCode, 'PremiseNo': editval[0]?.PremiseNo, 'ApartmentNo': editval[0]?.ApartmentNo, 'CommonPlace': editval[0]?.CommonPlace, 'ApartmentType': editval[0]?.ApartmentType, 'Street_Parse': editval[0]?.Street_Parse, 'PremiseNo_Parse': editval[0]?.PremiseNo_Parse, 'DirectionPrefix_Parse': editval[0]?.DirectionPrefix_Parse, 'TypeSuffix_Parse': editval[0]?.TypeSuffix_Parse, 'DirectionSuffix_Parse': editval[0]?.DirectionSuffix_Parse, 'ZipCodeID': editval[0]?.ZipCodeID, 'CityID': editval[0]?.CityID, 'IsUsLocation': editval[0]?.IsUsLocation, 'CountryID': editval[0]?.CountryID, 'Country': editval[0]?.Country, 'point_of_interest': editval[0]?.point_of_interest, 'neighborhood': editval[0]?.neighborhood, 'subpremise': editval[0]?.subpremise, 'premise': editval[0]?.premise, 'CreatedByUserFK': loginPinID, 'ModifiedByUserFK': loginPinID, 'Address': editval[0]?.Address,

                'IsCargoTheftInvolved': editval[0]?.IsCargoTheftInvolved || editval[0]?.IsCargoTheftInvolved === "N" ? editval[0]?.IsCargoTheftInvolved === "N" ? false : true : "",
                // 'IsCargoTheftInvolved': editval[0]?.IsCargoTheftInvolved === 'N' || editval[0]?.IsCargoTheftInvolved === null || editval[0]?.IsCargoTheftInvolved === '' ? false : true,
                // ----------------checkbox-------------------
                'InitAdjust': editval[0]?.InitAdjust ? editval[0]?.InitAdjust.trim() : '', 'AttempComp': editval[0]?.AttempComp,
            });

            setcarboTheft(editval[0]?.IsCargoTheftVisible);
            setExClsDateCode(Get_ExClsDate_Code(editval, exceptionalClearID));
            setnibrsSubmittedAdministartive(editval[0]?.IsNIBRSSummited);
            setReportedDate(
                editval[0]?.ReportedDate ? new Date(editval[0]?.ReportedDate) : ""
            );

            if (incidentCount[0]?.ArrestCount > 0) {
                setadultArrestStatus(true);
            } else {
                setadultArrestStatus(false);
            }
        } else {
            setValue({
                ...value,
                'IncidentNumber': null,
                'ReportedDate': getShowingMonthDateYear(datezone), 'OccurredFrom': null, 'OccurredTo': null, 'BIBRSDate': getShowingMonthDateYear(datezone), 'FBIID': '', 'CADCFSCodeID': '', 'DispositionDate': '', 'NIBRSclearancedate': '', 'CrimeLocation': '', 'DispositionComments': '', 'CADDispositionId': '', 'IsVerify': true, 'RMSCFSCodeID': '', 'NIBRSClearanceID': '', 'RMSDispositionId': '', 'ReceiveSourceID': '', 'OffenseType': '', 'OffenseTypeID': '', 'Address': '', 'CADIncidentNumber': '', 'MasterIncidentNumber': '', 'IsCargoTheftInvolved': '', 'InitAdjust': '', 'AttempComp': '',
            });
            setUpdateStatus(updateStatus + 1);

        }
    }, [editval, updateCount]);

    useEffect(() => {
        if (editval?.length > 0 && rmsDispositionDrpData?.length > 0) {
            setClsDrpCode(Get_Exceptional_Code(editval, rmsDispositionDrpData));
        }
    }, [rmsDispositionDrpData, editval]);

    const check_Validation_Error = (e) => {
        if (clsDrpCode === '01' || value.RMSDispositionId === '15' || value.RMSDispositionId === 15) {
            if (exClsDateCode != 'N') {
                const ReportedDateErr = RequiredFieldIncident(value.ReportedDate);
                const NIBRSClearanceIDErr = RequiredFieldIncident(value.NIBRSClearanceID);
                const NIBRSclearancedateErrorErr = RequiredFieldIncident(value.NIBRSclearancedate);
                const OffenceTypeErr = RequiredFieldIncident(value?.OffenseTypeID)
                const CargoTheftErrorErr = carboTheft ? RequiredFieldIncidentCarboTheft(value.IsCargoTheftInvolved) : "true";
                setErrors(prevValues => {
                    return {
                        ...prevValues,
                        ['OccuredError']: ReportedDateErr || prevValues['OccuredError'],
                        ['ExceptionalClearaceError']: NIBRSClearanceIDErr || prevValues['ExceptionalClearaceError'],
                        ['NIBRSclearancedateError']: NIBRSclearancedateErrorErr || prevValues['NIBRSclearancedateError'],
                        ['OffenceTypeError']: OffenceTypeErr || prevValues['OffenceTypeError'],
                        ['CargoTheftError']: CargoTheftErrorErr || prevValues['CargoTheftError'],
                    }
                });
            } else {
                const ReportedDateErr = RequiredFieldIncident(value.ReportedDate);
                const NIBRSClearanceIDErr = RequiredFieldIncident(value.NIBRSClearanceID);
                const OffenceTypeErr = RequiredFieldIncident(value?.OffenseTypeID)
                const CargoTheftErrorErr = carboTheft ? RequiredFieldIncidentCarboTheft(value.IsCargoTheftInvolved) : "true";
                setErrors(prevValues => {
                    return {
                        ...prevValues,
                        ['OccuredError']: ReportedDateErr || prevValues['OccuredError'],
                        ['ExceptionalClearaceError']: NIBRSClearanceIDErr || prevValues['ExceptionalClearaceError'],
                        ['OffenceTypeError']: OffenceTypeErr || prevValues['OffenceTypeError'],
                        ['CargoTheftError']: CargoTheftErrorErr || prevValues['CargoTheftError'],
                    }
                })
            }
        } else {
            const ReportedDateErr = RequiredFieldIncident(value.ReportedDate);
            const OffenceTypeErr = RequiredFieldIncident(value?.OffenseTypeID)
            const CargoTheftErrorErr = carboTheft ? RequiredFieldIncidentCarboTheft(value.IsCargoTheftInvolved) : "true";
            setErrors(prevValues => {
                return {
                    ...prevValues,
                    ['OccuredError']: ReportedDateErr || prevValues['OccuredError'],
                    ['OffenceTypeError']: OffenceTypeErr || prevValues['OffenceTypeError'],
                    ['CargoTheftError']: CargoTheftErrorErr || prevValues['CargoTheftError'],
                }
            })
        }
    }

    // Check All Field Format is True Then Submit 
    const { OccuredError, ExceptionalClearaceError, NIBRSclearancedateError, OffenceTypeError, CargoTheftError } = errors

    useEffect(() => {
        if (clsDrpCode === '01') {
            if (exClsDateCode != 'N') {
                if (OccuredError === 'true' && ExceptionalClearaceError === 'true' && NIBRSclearancedateError === 'true' && OffenceTypeError === 'true' && CargoTheftError === 'true') {
                    if (IncSta === true || IncSta === 'true') {
                        UpdateIncident();
                    } else {
                        AddIncident();
                    }
                }
            } else if (OccuredError === 'true' && ExceptionalClearaceError === 'true' && OffenceTypeError === 'true', CargoTheftError === 'true') {
                if (IncSta === true || IncSta === 'true') {
                    UpdateIncident();
                } else {
                    AddIncident();
                }
            }
        } else if (OccuredError === 'true' && OffenceTypeError === 'true' && CargoTheftError === 'true') {
            if (IncSta === true || IncSta === 'true') {
                UpdateIncident();
            } else {
                AddIncident();
            }
        }
    }, [OccuredError, , ExceptionalClearaceError, NIBRSclearancedateError, OffenceTypeError, CargoTheftError]);

    const Reset = () => {
        setValue({
            ...value,
            'ReportedDate': '', 'OccurredFrom': '', 'OccurredTo': '', 'FinishedDate': '', 'BIBRSDate': '', 'DispositionDate': '', 'FBIID': '', 'NIBRSclearancedate': '', 'DispositionComments': '', 'IncidentNumber': '', 'RMSCFSCodeID': '', 'CADIncidentNumber': '', 'MasterIncidentNumber': '',
            'NIBRSClearanceID': '', 'RMSDispositionId': '', 'ReceiveSourceID': '', 'CADCFSCodeID': '', 'OffenseType': '', 'OffenseTypeID': '', 'Address': '', 'IsCargoTheftInvolved': '', 'InitAdjust': '', 'AttempComp': '',
        });
        setErrors({ ...errors, 'OccuredError': '', 'CrimeLocationError': '', 'ExceptionalClearaceError': '', 'NIBRSclearancedateError': '', 'OffenceTypeError': '', 'CargoTheftError': '' });
        setExClsDateCode('')
    }

    const ChangeDropDown = (e, name) => {
        setStatesChangeStatus(true);
        if (e) {
            if (name === "RMSCFSCodeID") {
                setChangesStatus(true);
                setValue({ ...value, [name]: e.value })
            }
            else if (name === "RMSDispositionId") {
                setChangesStatus(true); setClsDrpCode(e.id);
                setValue({ ...value, [name]: e.value, ['NIBRSclearancedate']: '', ['NIBRSClearanceID']: '', });
                setErrors({ ...errors, ['OccuredError']: '', ['ExceptionalClearaceError']: '', ['NIBRSclearancedateError']: '', });

            }
            else if (name === 'FBIID') {
                setChangesStatus(true);
                setValue({ ...value, [name]: e.value, ['RMSCFSCodeID']: '', });
                setErrors({ ...errors, ['OccuredError']: '', });
            }
            else if (name === 'NIBRSClearanceID') {
                setChangesStatus(true); setExClsDateCode(e.id);
                if (e.id != 'N') {
                    setValue({ ...value, [name]: e.value, ['NIBRSclearancedate']: getShowingMonthDateYear(datezone), });
                    setErrors({ ...errors, ['OccuredError']: '', ['NIBRSclearancedateError']: '', });
                }
                else {
                    setChangesStatus(true)
                    setValue({ ...value, [name]: e.value, ['NIBRSclearancedate']: '', });
                    setErrors({ ...errors, ['OccuredError']: '', ['NIBRSclearancedateError']: '', });
                }
            } else {
                setChangesStatus(true); setValue({ ...value, [name]: e.value, })
            }
        } else if (e === null) {
            setChangesStatus(true)
            if (name === "RMSDispositionId") {
                setValue({ ...value, [name]: null, ['NIBRSClearanceID']: null, ['NIBRSclearancedate']: '', });
                setClsDrpCode(''); setExClsDateCode('');
                setErrors({ ...errors, ['OccuredError']: '', ['ExceptionalClearaceError']: '', ['NIBRSclearancedateError']: "" });

            }
            else if (name === 'FBIID') {
                setChangesStatus(true);
                setValue({ ...value, ['FBIID']: "", ['RMSCFSCodeID']: "", });

            }
            else if (name === 'NIBRSClearanceID') {
                setChangesStatus(true); setExClsDateCode('');
                setValue({ ...value, [name]: null, ['NIBRSclearancedate']: "", });
                setErrors({ ...errors, ['ExceptionalClearaceError']: "", ['NIBRSclearancedateError']: "" });

            }
            else {
                setChangesStatus(true); setValue({ ...value, [name]: null });

            }
        } else {
            setChangesStatus(true); setValue({ ...value, [name]: null });
        }
    }

    const AddIncident = async () => {
        const {
            IncidentID, ReportedDate, OccurredFrom, OccurredTo, BIBRSDate, FinishedDate, DispositionDate, NIBRSclearancedate, IncidentNumber, CrimeLocation,
            DispositionComments, AgencyName, RMSCFSCodeID, NIBRSClearanceID, RMSDispositionId, ReceiveSourceID, CADCFSCodeID, CADDispositionId, AgencyID, IsVerify, crimelocationid, FBIID, IsIncidentCode, DispatchedDate, ArrivedDate, DirectionPrefix, Street, DirectionSufix, TypeSufix, City, State, ZipCode, PremiseNo, ApartmentNo, CommonPlace, ApartmentType, Street_Parse, PremiseNo_Parse, DirectionPrefix_Parse, TypeSuffix_Parse, DirectionSuffix_Parse, ZipCodeID, CityID, IsUsLocation, CountryID, Country, point_of_interest, neighborhood, subpremise, OffenseType, OffenseTypeID, CADIncidentNumber, MasterIncidentNumber, premise, CreatedByUserFK, ModifiedByUserFK, IsCargoTheftInvolved, InitAdjust, AttempComp
        } = value
        const val = {
            'IncidentID': IncidentID, 'ReportedDate': ReportedDate, 'OccurredFrom': OccurredFrom, 'OccurredTo': OccurredTo, 'BIBRSDate': BIBRSDate, 'FinishedDate': FinishedDate, 'DispositionDate': DispositionDate, 'NIBRSclearancedate': NIBRSclearancedate, 'IncidentNumber': IncidentNumber, 'CrimeLocation': CrimeLocation, 'DispositionComments': DispositionComments, 'AgencyName': AgencyName, 'RMSCFSCodeID': RMSCFSCodeID, 'NIBRSClearanceID': NIBRSClearanceID, 'RMSDispositionId': RMSDispositionId ? RMSDispositionId : 16, 'ReceiveSourceID': ReceiveSourceID, 'CADCFSCodeID': CADCFSCodeID, 'CADDispositionId': CADDispositionId, 'AgencyID': loginAgencyID, 'IsVerify': IsVerify, 'crimelocationid': crimelocationid, 'FBIID': FBIID, 'IsIncidentCode': IsIncidentCode, 'DispatchedDate': DispatchedDate, 'ArrivedDate': ArrivedDate, 'DirectionPrefix': DirectionPrefix, 'Street': Street, 'DirectionSufix': DirectionSufix, 'CADIncidentNumber': CADIncidentNumber, 'MasterIncidentNumber': MasterIncidentNumber, 'TypeSufix': TypeSufix, 'City': City, 'State': State, 'ZipCode': ZipCode, 'PremiseNo': PremiseNo, 'ApartmentNo': ApartmentNo, 'CommonPlace': CommonPlace, 'ApartmentType': ApartmentType, 'Street_Parse': Street_Parse, 'PremiseNo_Parse': PremiseNo_Parse, 'DirectionPrefix_Parse': DirectionPrefix_Parse,
            'TypeSuffix_Parse': TypeSuffix_Parse, 'DirectionSuffix_Parse': DirectionSuffix_Parse, 'ZipCodeID': ZipCodeID, 'CityID': CityID, 'IsUsLocation': IsUsLocation, 'CountryID': CountryID, 'Country': Country, 'point_of_interest': point_of_interest, 'neighborhood': neighborhood, 'subpremise': subpremise, 'premise': premise, 'OffenseType': OffenseType, 'OffenseTypeID': OffenseTypeID, 'CreatedByUserFK': loginPinID, 'ModifiedByUserFK': '',
            'IsCargoTheftInvolved': IsCargoTheftInvolved, 'InitAdjust': InitAdjust, 'AttempComp': AttempComp
        }
        AddDeleteUpadate('Incident/IncidentInsert', val).then((res) => {
            if (res.success) {
                if (res.IncidentID) {
                    get_IncidentTab_Count(parseInt(res?.IncidentID), loginPinID); GetEditData(parseInt(res?.IncidentID));
                    setIncidentID(parseInt(res?.IncidentID)); setChangesStatus(false); setStatesChangeStatus(false); toastifySuccess(res?.Message);
                }
                navigate(`/Inc-Home?IncId=${stringToBase64(res?.IncidentID?.trim())}&IncNo=${res?.IncidentNumber?.trim()}&IncSta=${true}`);
                setErrors({ ...errors, ['OccuredError']: '', ['IncNumberError']: '', ['NIBRSclearancedateError']: '', });
            } else {
                toastifyError("Error"); setErrors({ ...errors, ['OccuredError']: '', ['IncNumberError']: '', ['NIBRSclearancedateError']: '', });
            }
        })
    }

    const UpdateIncident = () => {
        AddDeleteUpadate('Incident/IncidentUpdate', value).then((res) => {
            const parsedData = JSON.parse(res.data);
            const message = parsedData.Table[0].Message;
            toastifySuccess(message); get_IncidentTab_Count(incidentID, loginPinID); setChangesStatus(false);
            setStatesChangeStatus(false);
            GetEditData(IncID);
            nibrsValidateInc(IncID);
            setErrors({ ...errors, ['OccuredError']: '', ['ExceptionalClearaceError']: '', });
        })
    }

    const startRef = React.useRef();
    const startRef1 = React.useRef();
    const startRef2 = React.useRef();
    const startRef3 = React.useRef();
    const startRef4 = React.useRef();

    const onKeyDown = (e) => {
        if (e.keyCode === 9 || e.which === 9) {
            startRef.current.setOpen(false);
            startRef1.current.setOpen(false);
            startRef2.current.setOpen(false);
            startRef3.current.setOpen(false);
            startRef4.current.setOpen(false);
        }
    };

    const OnChangeCargoTheft = (e, name) => {
        setStatesChangeStatus(true); setChangesStatus(true);

        if (e) {
            setValue({ ...value, [name]: e.value });
        } else {
            setValue({ ...value, [name]: null });
        }
    }

    const getExceptionColorCode = (code, value) => {
        if (code === "01") {
            return !value ? nibrscolourStyles : nibSuccessStyles
        } else {
            return customStylesWithOutColor
        }
    }

    useEffect(() => {
        if (incidentClick && IncID && loginAgencyID) {
            nibrsValidateInc(IncID);
        }
    }, [incidentClick, IncID, loginAgencyID]);

    // validate property/vehicle
    const nibrsValidateInc = async (incidentID) => {
        // loader
        setnibrsValidateLoder(true);

        // Administrative
        setAdministrativeErrorString(''); setIsGroup_B_Offense_ArrestInc(false); setIsOffenseInc(false);

        // property
        setSuspectedDrugTypeErrorStatus(false); setIsPropertyIdZeroError(false); setPropErrorStatus(false); setPropertyErrorString('');

        // vehicle
        setVehErrorStatus(false); setVehicleErrorString('');

        // offense
        setOffenseErrorStatus(false); setOffenseErrorString('');

        // offender
        setOffenderErrorStatus(false); setOffenderErrorString('');

        // victim
        setVictimErrorStatus(false); setVictimErrorString('');

        try {

            const [incidentError, victimError, offenseError, propertyError, offenderError] = await Promise.all([
                fetchPostDataNibrs('NIBRS/GetIncidentNIBRSError', { 'StrIncidentID': incidentID, 'StrIncidentNumber': IncNo, 'StrAgencyID': loginAgencyID }),
                // fetchPostDataNibrs('NIBRS/GetVictimNIBRSError', { 'gIncidentID': incidentID, 'IncidentNumber': IncNo, 'NameID': 0, 'gIntAgencyID': loginAgencyID }),
                // fetchPostDataNibrs("NIBRS/Nibrs_OffenseError", { 'gIncidentID': incidentID, 'IncidentNumber': IncNo, 'CrimeId': 0, 'gIntAgencyID': loginAgencyID }),
                // fetchPostDataNibrs('NIBRS/GetPropertyNIBRSError', { 'gIncidentID': incidentID, 'IncidentNumber': IncNo, 'PropertyId': 0, 'gIntAgencyID': loginAgencyID }),
                // fetchPostDataNibrs('NIBRS/GetOffenderNIBRSError', { 'gIncidentID': incidentID, 'IncidentNumber': IncNo, 'NameID': 0, 'gIntAgencyID': loginAgencyID }),
            ])

            if (incidentError?.Incident) {
                const incObj = incidentError?.Incident ? incidentError?.Incident : [];
                console.log("🚀 ~ nibrsValidateInc ~ incObj:", incObj)
                setIncidentErrorString(incObj?.OnPageError ? incObj?.OnPageError : '')
                setIncidentErrorStatus(true);

            } else {
                setIncidentErrorStatus(false);
                setIncidentErrorString('');
            }

            // // set offense error string
            // if (offenseError) {
            //     const incObj = incidentError?.Incident ? incidentError?.Incident : [];
            //     const offenseObj = offenseError?.Offense ? offenseError?.Offense : [];

            //     if (offenseObj?.length > 0) {

            //         setOffenseErrorString(offenseObj[0]?.OnPageError ? offenseObj[0]?.OnPageError : '');
            //         setOffenseErrorStatus(true);

            //     } else {

            //         if (incObj?.IsOffence) {
            //             setOffenseErrorString(incObj?.IsOffenceError ? incObj?.IsOffenceError : '');
            //             setIsOffenseInc(true); setOffenseErrorStatus(true);

            //         } else {
            //             setIsOffenseInc(false); setOffenseErrorStatus(false); setOffenseErrorString('');
            //         }

            //         // setOffenseErrorStatus(false); setOffenseErrorString('');

            //     }

            // } else {
            //     setOffenseErrorStatus(false); setOffenseErrorString('');

            // }

            // // set property error string
            // if (propertyError) {
            //     const proObj = propertyError?.Properties ? propertyError?.Properties : [];

            //     // set property error string
            //     if (proObj?.length > 0) {

            //         const isSuspectedDrugType = proObj[0]?.OnPageError?.includes("Add at least one suspected drug type(create a Property with type 'Drug')");
            //         // const isSuspectedDrugType = proObj[0]?.OnPageError?.includes("{352} There should be atleast 1 Suspected Drug Type entry.");
            //         const isPropertyIdZeroError = proObj[0]?.OnPageError?.includes("{074} Need a property loss code of 5,7 for offense  23B");
            //         // {352} There should be atleast 1 Suspected Drug Type entry.

            //         if (isSuspectedDrugType) {
            //             setSuspectedDrugTypeErrorStatus(true);
            //             setIsPropertyIdZeroError(false);

            //         } else if (isPropertyIdZeroError) {
            //             setIsPropertyIdZeroError(true);
            //             setSuspectedDrugTypeErrorStatus(false);

            //         } else {
            //             setSuspectedDrugTypeErrorStatus(false);
            //             setIsPropertyIdZeroError(false);

            //         }

            //         const VehArr = proObj?.filter((item) => item?.PropertyType === 'V');
            //         const PropArr = proObj?.filter((item) => item?.PropertyType !== 'V');

            //         if (VehArr?.length > 0) {
            //             setVehicleErrorString(VehArr[0]?.OnPageError ? VehArr[0]?.OnPageError : '');
            //             setVehErrorStatus(true);

            //         } else {
            //             setVehErrorStatus(false); setVehicleErrorString('');

            //         }

            //         // set property error string
            //         if (PropArr?.length > 0) {
            //             setPropertyErrorString(PropArr[0]?.OnPageError ? PropArr[0]?.OnPageError : '');
            //             setPropErrorStatus(true);

            //         } else {
            //             setPropErrorStatus(false);
            //             setPropertyErrorString('');

            //         }

            //     } else {

            //     }

            // } else {
            //     setPropErrorStatus(false); setPropertyErrorString('');
            //     setVehErrorStatus(false); setVehicleErrorString('');

            // }

            // // set offender error string
            // if (offenderError) {
            //     const offenderObj = offenderError?.Offender ? offenderError?.Offender : [];

            //     if (offenderObj?.length > 0) {
            //         setOffenderErrorString(offenderObj[0]?.OnPageError ? offenderObj[0]?.OnPageError : '');
            //         setOffenderErrorStatus(true);

            //     } else {
            //         setOffenderErrorStatus(false);
            //         setOffenderErrorString('');

            //     }
            // } else {
            //     setOffenderErrorStatus(false); setOffenderErrorString('');

            // }

            // // set victim error string
            // if (victimError) {
            //     const victimObj = victimError?.Victim ? victimError?.Victim : [];
            //     if (victimObj?.length > 0) {
            //         setVictimErrorString(victimObj[0]?.OnPageError ? victimObj[0]?.OnPageError : '');
            //         setVictimErrorStatus(true);

            //     } else {
            //         setVictimErrorStatus(false);
            //         setVictimErrorString('');

            //     }
            // } else {
            //     setVictimErrorStatus(false); setVictimErrorString('');

            // }

            // set loader false
            setnibrsValidateLoder(false);

        } catch (error) {
            console.log("🚀 ~ ValidateProperty ~ error:", error);

            setnibrsValidateLoder(false);
        }
    }


    // const nibrsValidateInc = (incidentID, reportDate, baseDate, oriNumber) => {
    //     try {
    //         setnibrsValidateLoder(true);
    //         const val = {
    //             'gIntAgencyID': loginAgencyID,
    //             "IsIncidentCheck": true,
    //             "gIncidentID": incidentID,
    //             "dtpDateTo": reportDate,
    //             "dtpDateFrom": reportDate,
    //             "BaseDate": baseDate,
    //             "strORINumber": oriNumber,
    //             "strComputerName": uniqueId,
    //             "rdbSubmissionFile": false,
    //             "rdbErrorLog": false,
    //             "rdbNonReportable": false,
    //             "chkPastErrorPrint": false,
    //             "rdbOne": false,
    //             "rdbTwoMonth": false,
    //             "rdbThreeMonth": false,
    //             "rdbAllLogFile": false,
    //             "IPAddress": ""
    //         }

    //         fetchPostData('NIBRS/TXIBRS', val).then((data) => {
    //             if (Array.isArray(data) && data.length > 0) {
    //                 console.log("🚀 ~ fetchPostData ~ data:", data);
    //                 setnibrsValidateLoder(false);
    //                 const errorObject = data[0]?.ErrorObject || {};

    //                 setnibrsValidateIncidentData(data);

    //                 setIncValidateErrStr(errorObject?.Administrative || '');
    //                 setincAllModuleValidateErrStr(errorObject?.Incident || '');

    //                 setOffenseState(errorObject?.Offense?.[0]?.OnPageError || '');

    //                 setnibrsValidAllIncModule(!errorObject?.Incident);

    //             } else {
    //                 setnibrsValidateIncidentData([]);
    //                 setnibrsValidAllIncModule(true);
    //                 setnibrsValidateLoder(false);

    //             }

    //         })
    //     } catch (error) {
    //         console.log("🚀 ~ nibrsValidateInc ~ error:", error);
    //     }
    // }

    const YesNoArr = [
        { value: true, label: 'Yes' },
        { value: false, label: 'No' }
    ]

    const nibSuccessStyles = {
        control: (styles) => ({
            ...styles,
            backgroundColor: "#9fd4ae",
            height: 20,
            minHeight: 35,
            fontSize: 14,
            margintop: 2,
            boxShadow: 0,
        }),

    };

    const colourStylesEC = {
        control: (styles) => ({
            ...styles,
            backgroundColor: exClsDateCode === 'N' || exClsDateCode === 'A' || exClsDateCode === 'B' || exClsDateCode === 'C' || exClsDateCode === 'D' || exClsDateCode === 'E' ? "#fce9bf" : "rgb(255 202 194)",
            height: 20,
            minHeight: 35,
            fontSize: 14,
            margintop: 2,
            boxShadow: 0,
        }),
    };

    const customStylesWithOutColor = {
        control: base => ({
            ...base,
            height: 20,
            minHeight: 35,
            fontSize: 14,
            margintop: 2,
            boxShadow: 0,
        }),
    };

    return (
        loder ?
            <>
                <div className="col-12">
                    <div className="row">
                        <div className="col-4 col-md-4 col-lg-3 mt-2">
                            <label htmlFor="" className='new-label'>Incident #{errors.IncNumberError !== 'true' ? (
                                <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>{errors.IncNumberError}</p>
                            ) : null}</label>
                        </div>
                        <div className="col-7 pl-1 col-md-7 col-lg-3  mt-1 ">
                            <input type="text" name='IncidentNumber' id='IncidentNumber' maxLength={20}
                                className={`form-control  py-1 new-input ${incidentID ? 'readonly' : 'requiredColor'}`}
                                readOnly={incidentID ? 'readonly' : ''}
                                disabled={incidentID ? 'readonly' : ''}
                                value={value.IncidentNumber}
                            />
                        </div>
                        <div className="col-3 col-md-3 col-lg-3 mt-2">
                            <label htmlFor="" className='new-label'>Reported Date/Time{errors.OccuredError !== 'true' ? (
                                <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>{errors.OccuredError}</p>
                            ) : null}</label>
                        </div>
                        <div className="col-9 col-md-9 col-lg-3">
                            {
                                incidentID && (IncSta === true || IncSta === 'true') ?
                                    <DatePicker
                                        ref={startRef}
                                        onKeyDown={onKeyDown}
                                        id="ReportedDate"
                                        name='ReportedDate'
                                        dateFormat="MM/dd/yyyy HH:mm"

                                        onChange={(date) => {
                                            setStatesChangeStatus(true); setChangesStatus(true);
                                            const maxTime = datezone ? new Date(datezone) : null;
                                            if (date && maxTime) {
                                                const selectedDate = new Date(date);
                                                if (selectedDate.getTime() > maxTime.getTime()) {
                                                    selectedDate.setHours(maxTime.getHours());
                                                    selectedDate.setMinutes(maxTime.getMinutes());
                                                    selectedDate.setSeconds(maxTime.getSeconds());
                                                }
                                                setReportedDate(selectedDate);
                                                setValue({
                                                    ...value,
                                                    ['ReportedDate']: getShowingMonthDateYear(selectedDate), ['OccurredFrom']: null, ['OccurredTo']: null, ['NIBRSclearancedate']: null
                                                });

                                            }
                                            else {
                                                setReportedDate(date);

                                                setValue({
                                                    ...value,
                                                    ['ReportedDate']: date ? getShowingMonthDateYear(date) : null,
                                                    ['OccurredFrom']: null,
                                                    ['OccurredTo']: null,
                                                    ['NIBRSclearancedate']: null
                                                });
                                            }
                                        }}
                                        maxDate={datezone ? new Date(datezone) : null}
                                        filterTime={(date) => filterPassedTimeZone(date, datezone)}
                                        selected={reportedDate}
                                        className='requiredColor'
                                        timeInputLabel
                                        showTimeSelect
                                        timeIntervals={1}
                                        timeCaption="Time"
                                        showMonthDropdown
                                        showYearDropdown
                                        dropdownMode="select"
                                        showDisabledMonthNavigation
                                        autoComplete='off'

                                        timeFormat="HH:mm "
                                        is24Hour
                                        minDate={new Date(1991, 0, 1)}
                                    />
                                    :
                                    <DatePicker
                                        ref={startRef}
                                        onKeyDown={onKeyDown}
                                        id="ReportedDate"
                                        name='ReportedDate'
                                        dateFormat="MM/dd/yyyy HH:mm"
                                        onChange={(date) => {
                                            setStatesChangeStatus(true); setChangesStatus(true);
                                            const maxTime = datezone ? new Date(datezone) : null;
                                            if (date && maxTime) {

                                                const selectedDate = new Date(date);
                                                if (selectedDate.getTime() > maxTime.getTime()) {
                                                    selectedDate.setHours(maxTime.getHours());
                                                    selectedDate.setMinutes(maxTime.getMinutes());
                                                    selectedDate.setSeconds(maxTime.getSeconds());
                                                }
                                                setReportedDate(selectedDate);

                                                setValue({
                                                    ...value,
                                                    ['ReportedDate']: getShowingMonthDateYear(selectedDate),
                                                    ['OccurredFrom']: null,
                                                    ['OccurredTo']: null,
                                                    ['NIBRSclearancedate']: null
                                                });
                                            }
                                            else {
                                                setReportedDate(date);
                                                setValue({ ...value, ['ReportedDate']: date ? getShowingMonthDateYear(date) : null, ['BIBRSDate']: date ? getShowingMonthDateYear(date) : null, ['OccurredFrom']: null, ['OccurredTo']: null, ['NIBRSclearancedate']: null });
                                            }
                                        }}
                                        maxDate={datezone ? new Date(datezone) : null}
                                        filterTime={(date) => filterPassedTimeZone(date, datezone)}
                                        selected={reportedDate}
                                        className='requiredColor'
                                        timeInputLabel
                                        showTimeSelect
                                        timeIntervals={1}
                                        timeCaption="Time"
                                        showMonthDropdown
                                        showYearDropdown
                                        dropdownMode="select"
                                        showDisabledMonthNavigation
                                        autoComplete='off'

                                        timeFormat="HH:mm "
                                        is24Hour
                                        minDate={new Date(1991, 0, 1)}
                                    />
                            }
                        </div>
                        <div className="col-3 col-md-3 col-lg-3 mt-2 ">
                            <span data-toggle="modal" data-target="#ListModel" onClick={() => { setOpenPage('Incident Disposition') }} className='new-link '>
                                Exceptional Clearance (Yes/No)
                            </span>
                        </div>
                        <div className="col-3 col-md-3 col-lg-3 mt-2 ">
                            <Select
                                name='RMSDispositionId'
                                value={rmsDispositionDrpData?.find(obj => obj.value === (value?.RMSDispositionId || 16))}
                                isClearable={false}
                                isDisabled={adultArrestStatus}
                                options={rmsDispositionDrpData}
                                onChange={(e) => ChangeDropDown(e, 'RMSDispositionId')}
                                placeholder="Select..."
                                styles={customStylesWithOutColor}
                            />
                        </div>
                        {
                            carboTheft && (
                                <>
                                    <div className="col-2 col-md-2 col-lg-3 mt-2 pt-1">
                                        <span className="new-label">
                                            Did the incident involve Cargo theft
                                            {errors.CargoTheftError !== "true" ? (
                                                <p style={{ color: "red", fontSize: "11px", margin: "0px", padding: "0px", }} > {errors.CargoTheftError}</p>
                                            ) : null}
                                        </span>
                                    </div>
                                    <div className="col-6  col-md-6 col-lg-3 mt-1 " >
                                        {
                                            incidentErrorStatus && (
                                                <div className="nibrs-tooltip-error" style={{left:"-30px"}}>
                                                    <div className="tooltip-arrow"></div>
                                                    <div className="tooltip-content">
                                                        <span className="text-danger">⚠️ {IncidentErrorString || ''}</span>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        <Select
                                            name='IsCargoTheftInvolved'
                                            value={YesNoArr?.filter((obj) => obj.value === value?.IsCargoTheftInvolved)}
                                            options={YesNoArr}
                                            menuPlacement='bottom'
                                            isClearable={value?.IsCargoTheftInvolved ? true : false}
                                            onChange={(e) => OnChangeCargoTheft(e, 'IsCargoTheftInvolved')}
                                            placeholder="Select..."
                                            styles={value?.IsCargoTheftInvolved || value?.IsCargoTheftInvolved === false ? nibSuccessStyles : nibrscolourStyles}
                                        />
                                    </div>
                                </>
                            )
                        }
                        <div className="col-3 col-md-3 col-lg-3 mt-2 ">
                            <span data-toggle="modal" data-target="#ListModel" className='new-link '>
                                <span onClick={() => { setOpenPage('Cleared Exceptionally') }}>Exceptional Clearance Code</span>
                                {errors.ExceptionalClearaceError !== 'true' ? (
                                    <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>{errors.ExceptionalClearaceError}</p>
                                ) : null}
                            </span>
                        </div>
                        <div className="col-9 col-md-9 col-lg-3 mt-1 ">
                            <Select
                                name='NIBRSClearanceID'
                                styles={getExceptionColorCode(clsDrpCode, value?.NIBRSClearanceID)}
                                value={exceptionalClearID?.filter((obj) => obj.value === value?.NIBRSClearanceID)}
                                isClearable
                                options={exceptionalClearID}
                                onChange={(e) => ChangeDropDown(e, 'NIBRSClearanceID')}
                                placeholder="Select..."
                                isDisabled={clsDrpCode === '01' ? false : true}
                            />
                        </div>
                        <div className="col-5 col-md-5 col-lg-3 mt-2 pt-1">
                            <label htmlFor="" className='new-label '>Exceptional Clearance Date/Time   {errors.NIBRSclearancedateError !== 'true' ? (
                                <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>{errors.NIBRSclearancedateError}</p>
                            ) : null}</label>
                        </div>
                        <div className='col-7  col-md-7 col-lg-3 '>
                            <DatePicker
                                name='NIBRSclearancedate'
                                id='NIBRSclearancedate'
                                className={clsDrpCode === '01' ? value?.NIBRSclearancedate ? 'nibrsSuccessColor' : 'nibrsColor' : 'readonlyColor'}

                                onChange={(date) => {
                                    if (date) {
                                        setStatesChangeStatus(true);
                                        setChangesStatus(true);
                                        if (date > new Date(datezone)) {
                                            date = new Date(datezone);
                                        }
                                        const maxDate = new Date(datezone);
                                        maxDate.setHours(23, 59, 59, 999);
                                        if (date >= new Date()) {
                                            setValue({
                                                ...value,
                                                ["NIBRSclearancedate"]: new Date()
                                                    ? getShowingDateText(new Date())
                                                    : null,
                                            });
                                        } else if (date <= reportedDate) {
                                            setValue({
                                                ...value,
                                                ["NIBRSclearancedate"]: reportedDate
                                                    ? getShowingDateText(reportedDate)
                                                    : null,
                                            });
                                        } else {
                                            if (date.getTime() === maxDate.getTime()) {
                                                setValue({
                                                    ...value,
                                                    ["NIBRSclearancedate"]: getShowingDateText(maxDate),
                                                });
                                            } else {
                                                setValue({
                                                    ...value,
                                                    ["NIBRSclearancedate"]: date
                                                        ? getShowingDateText(date)
                                                        : null,
                                                });
                                            }
                                        }
                                    } else {
                                        setStatesChangeStatus(true);
                                        setChangesStatus(true);
                                        setValue({ ...value, ["NIBRSclearancedate"]: null });
                                    }
                                }}
                                ref={startRef4}
                                onKeyDown={(e) => {
                                    if (!((e.key >= '0' && e.key <= '9') || e.key === 'Backspace' || e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Delete' || e.key === ':' || e.key === '/' || e.key === ' ' || e.key === 'F5')) {
                                        e.preventDefault();
                                    } else {
                                        onKeyDown(e);
                                    }
                                }
                                }
                                selected={value?.NIBRSclearancedate && new Date(value?.NIBRSclearancedate)}
                                placeholderText={value?.NIBRSclearancedate ? value?.NIBRSclearancedate : 'Select...'}
                                dateFormat="MM/dd/yyyy HH:mm"
                                timeFormat="HH:mm "
                                is24Hour
                                timeInputLabel
                                isClearable={value?.NIBRSclearancedate ? true : false}
                                autoComplete='Off'

                                showMonthDropdown
                                showYearDropdown
                                dropdownMode="select"
                                showTimeSelect
                                timeIntervals={1}
                                disabled={value?.NIBRSClearanceID && exClsDateCode !== 'N' ? false : true}
                                minDate={reportedDate}
                                maxDate={new Date(datezone)}
                                filterTime={(date) =>
                                    filterPassedTimeZoneException(date, datezone, reportedDate)
                                }
                            />
                        </div>
                    </div>
                </div>
                <div className="col-12  mt-3 d-flex justify-content-between">
                    {
                        isNibrsSummited ?
                            <>
                            </>
                            :
                            <>
                                <button
                                    type="button"
                                    onClick={() => {
                                        nibrsValidateInc(incidentID);
                                        // setNibrsErrModalStatus(true);
                                    }}
                                    // data-toggle={"modal"}
                                    // data-target={"#NibrsAllModuleErrorShowModal"}
                                    className={`btn text-white btn-sm mt-2`}
                                    style={{
                                        backgroundColor: `${incidentErrorStatus ? 'red' : 'teal'}`,
                                    }}
                                // style={{
                                //     backgroundColor: `${offenderErrorStatus || propErrorStatus || vehErrorStatus || victimErrorStatus || offenseErrorStatus || isGroup_B_Offense_ArrestInc || isOffenseInc ? 'red' : 'teal'}`,
                                // }}
                                // type="button"
                                // onClick={() => {
                                //     nibrsValidateInc(incidentID, value?.ReportedDate, baseDate, oriNumber);
                                //     setNibIncScreen(false);
                                //     setNibrsErrModalStatus(true);
                                //     setoffenseClick(false);
                                // }}
                                // data-toggle={"modal"}
                                // data-target={"#NibrsErrorShowModal"}
                                // className={`btn btn-sm  text-white mr-2`}
                                // style={{
                                //     backgroundColor: `${nibrsValidateIncidentData?.length > 0 ? nibrsValidAllIncModule ? 'green' : 'red' : 'teal'}`,
                                // }}
                                >
                                    Validate TIBRS Incident
                                </button>
                                <div>
                                    {
                                        (IncSta === true || IncSta === 'true') && nibrsSubmittedAdministartive !== 1 ?
                                            <>
                                                <button type="button" disabled={!statesChangeStatus} className="btn btn-sm btn-success mr-1" onClick={(e) => { check_Validation_Error(); }} > Update </button>
                                            </>
                                            :
                                            <>
                                            </>
                                    }
                                </div>
                            </>
                    }
                </div>
                <ChangesModal func={check_Validation_Error} />
                <ListModal {...{ openPage, setOpenPage }} />
                {/* <NirbsAllModuleErrorShowModal
                    nibErrModalStatus={nibrsErrModalStatus}
                    setNibrsErrModalStatus={setNibrsErrModalStatus}
                    nibrsValidateloder={nibrsValidateloder}
                    administrativeErrorString={administrativeErrorString}
                    offenseErrorString={offenseErrorString}
                    victimErrorString={victimErrorString}
                    offenderErrorString={offenderErrorString}
                    propertyErrorString={propertyErrorString}
                    vehicleErrorString={vehicleErrorString}
                /> */}
                {/* <NirbsErrorShowModal
                    ErrorText={nibIncScreen ? incValidateErrStr : incAllModuleValidateErrStr}
                    nibErrModalStatus={nibrsErrModalStatus}
                    setNibrsErrModalStatus={setNibrsErrModalStatus}
                    nibrsValidateloder={nibrsValidateloder}
                    OffenseState={OffenseState}
                    offenseClick={offenseClick}
                /> */}
            </>
            :
            <Loader />
    )
}

export default IncidentHome

const Get_Exceptional_Code = (data, dropDownData) => {
    const result = data?.map((sponsor) => (sponsor.RMSDispositionId));
    const result2 = dropDownData?.map((sponsor) => {
        if (sponsor?.value === result[0]) {
            return { value: result[0], label: sponsor?.label, id: sponsor?.id }
        }
    });
    const val = result2?.filter(function (element) { return element !== undefined; });
    return val ? val[0]?.id : null;
}

const Get_OffenseType_Code = (data, dropDownData) => {
    const result = data?.map((sponsor) => (sponsor.OffenseTypeID))

    const result2 = dropDownData?.map((sponsor) => {
        if (sponsor.value === result[0]) {
            return { value: result[0], label: sponsor.label, id: sponsor.id }
        }
    })

    const val = result2?.filter(function (element) {
        return element !== undefined;
    });
    return val ? val[0]?.id : null;
}

const Get_ExClsDate_Code = (data, dropDownData) => {
    const result = data?.map((sponsor) =>
        (sponsor.NIBRSClearanceID)
    )
    const result2 = dropDownData?.map((sponsor) => {
        if (sponsor.value === result[0]) {
            return { value: result[0], label: sponsor.label, id: sponsor.id }
        }
    })
    const val = result2?.filter(function (element) {
        return element !== undefined;
    });
    return val ? val[0]?.id : null;
}

export const changeArrayFormat = (data, type) => {
    if (type === 'zip') {
        const result = data?.map((sponsor) =>
            ({ value: sponsor.zipId, label: sponsor.Zipcode })
        )
        return result
    }
    if (type === 'state') {
        const result = data?.map((sponsor) =>
            ({ value: sponsor.StateID, label: sponsor.StateName })
        )
        return result
    }
    if (type === 'city') {
        const result = data?.map((sponsor) =>
            ({ value: sponsor.CityID, label: sponsor.CityName })
        );
        return result
    }

    if (type === 'RmsCfsID') {
        const result = data?.map((sponsor) =>
            ({ value: sponsor.RMSCFSCodeID, label: sponsor.RMSCFSCode })
        )
        return result
    }
    if (type === 'RmsDisposition') {
        const result = data?.map((sponsor) =>
            ({ value: sponsor.IncidentDispositionsID, label: sponsor.RMSDispositionCode })
        )
        return result
    }
    if (type === 'ExceptionClearID') {
        const result = data?.map((sponsor) =>
            ({ value: sponsor.ClearanceID, label: sponsor.ClearanceCode })
        )
        return result
    }
    if (type === 'ReciveSrcID') {
        const result = data?.map((sponsor) =>
            ({ value: sponsor.ReceiveSourceID, label: sponsor.ReceiveSourceCode })
        )
        return result
    }
}

export const changeArrayFormat_WithFilter = (data, type, DropDownValue) => {
    if (DropDownValue) {
        if (type === 'CADCFSCodeID') {
            const result = data?.map((sponsor) =>
                (sponsor.CADCFSCodeID)
            )
            const result2 = DropDownValue?.map((sponsor) => {
                if (sponsor.value === result[0]) {
                    return { value: result[0], label: sponsor.label }
                }
            }
            )
            const val = result2?.filter(function (element) {
                return element !== undefined;
            });
            return val ? val[0] : null
        }
    }
}
