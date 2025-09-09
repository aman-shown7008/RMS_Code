import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { Decrypt_Id_Name, Requiredcolour, base64ToString, changeArrayFormat, changeArrayFormat_WithFilter, editorConfig, filterPassedDateTimeZone, getShowingDateText, getShowingMonthDateYear, stringToBase64, tableCustomStyles } from '../../../../Common/Utility';
import { fetchPostData, AddDeleteUpadate, ScreenPermision } from '../../../../hooks/Api';
import DataTable from 'react-data-table-component';
import { toastifyError, toastifySuccess } from '../../../../Common/AlertMsg';
import DeletePopUpModal from '../../../../Common/DeleteModal';
import Loader from '../../../../Common/Loader';
import { AgencyContext } from '../../../../../Context/Agency/Index';
import Select from "react-select";
import DatePicker from 'react-datepicker';
import { changeArrayFormat_Active_InActive } from '../../../../Common/ChangeArrayFormat';
import { RequiredFieldIncident } from '../../../Utility/Personnel/Validation';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { useDispatch, useSelector } from 'react-redux';
import { get_LocalStoreData } from '../../../../../redux/actions/Agency';
import { get_AgencyOfficer_Data, get_Report_Approve_Officer_Data } from '../../../../../redux/actions/IncidentAction';
import { get_Narrative_Type_Drp_Data } from '../../../../../redux/actions/DropDownsData';
import ChangesModal from '../../../../Common/ChangesModal';
import SelectBox from '../../../../Common/SelectBox';

// ckeditor 5
import { CKEditor } from '@ckeditor/ckeditor5-react';
import 'ckeditor5/ckeditor5.css';
import { ClassicEditor } from 'ckeditor5';
import CurrentIncMasterReport from '../CurrentIncMasterReport';


const Narrative = (props) => {

  const navigate = useNavigate();

  const { incidentReportedDate } = props

  const useQuery = () => {
    const params = new URLSearchParams(useLocation().search);
    return {
      get: (param) => params.get(param)
    };
  };

  const query = useQuery();
  var IncID = query?.get("IncId");
  var NarrativeAssignId = query?.get("narrativeAssignId");
  var IncNo = query?.get("IncNo");
  if (!IncID) IncID = 0;
  else IncID = parseInt(base64ToString(IncID));
  if (!NarrativeAssignId) NarrativeAssignId = 0;
  else NarrativeAssignId = parseInt(base64ToString(NarrativeAssignId));

  const tabParam = query.get("tab");
  const assigned = query.get("Assigned");

  const dispatch = useDispatch()
  const uniqueId = sessionStorage.getItem('UniqueUserID') ? Decrypt_Id_Name(sessionStorage.getItem('UniqueUserID'), 'UForUniqueUserID') : '';
  const localStoreData = useSelector((state) => state?.Agency?.localStoreData);
  const agencyOfficerDrpData = useSelector((state) => state.DropDown.agencyOfficerDrpData);
  const reportApproveOfficer = useSelector((state) => state.Incident.reportApproveOfficer);
  const narrativeTypeDrpData = useSelector((state) => state.DropDown.narrativeTypeDrpData);

  const { get_IncidentTab_Count, setChangesStatus, nibrsStatus, GetDataTimeZone, datezone, setassignedReportID } = useContext(AgencyContext);

  const [narrativeData, setNarrativeData] = useState([]);
  const [upDateCount, setUpDateCount] = useState(0);
  const [status, setStatus] = useState(false);
  const [narrativeID, setNarrativeID] = useState('');
  const [loder, setLoder] = useState(false);
  const [effectiveScreenPermission, setEffectiveScreenPermission] = useState([]);
  const [loginAgencyID, setLoginAgencyID] = useState('');
  const [incidentID, setIncidentID] = useState('');
  const [loginPinID, setLoginPinID] = useState();
  const [statesChangeStatus, setStatesChangeStatus] = useState(false);
  const [groupList, setGroupList] = useState([]);
  const [selectedOption, setSelectedOption] = useState("Individual");
  const [multiSelected, setMultiSelected] = useState({ optionSelected: null })

  const [narrativeAssignId, setnarrativeAssignId] = useState(false);
  const [showModalAssign, setshowModal] = useState(false);
  const [narrativeInformation, setNarrativeInformation] = useState('');
  const [editval, setEditval] = useState();
  const [LastComments, SetLastComments] = useState([]);
  const [WrittenForDataDrp, setWrittenForDataDrp] = useState([]);
  const [IsSupervisor, setIsSupervisor] = useState(false);
  const [IsSuperadmin, setIsSuperadmin] = useState(false);
  const [narrativeTypeCode, setnarrativeTypeCode] = useState('');
  const [primaryOfficer, setprimaryOfficer] = useState('');
  const [showModal, setShowModal] = useState(false);
  // ucr reportdata
  const [printIncReport, setIncMasterReport] = useState(false);
  const [IncReportCount, setIncReportCount] = useState(1);

  const [permissionForEdit, setPermissionForEdit] = useState(false);
  const [permissionForAdd, setPermissionForAdd] = useState(false);
  // Add Update Permission
  const [addUpdatePermission, setaddUpdatePermission] = useState();

  const [value, setValue] = useState({
    'IncidentId': '', 'NarrativeID': '', 'ReportedByPINActivityID': null, 'NarrativeTypeID': null, 'AsOfDate': null,
    'CreatedByUserFK': '', 'ModifiedByUserFK': '', 'ApprovingSupervisorID': '', 'NarrativeAssignedID': '', 'WrittenForID': '',
    'Comments': '', 'CommentsDoc': '',
  })

  const [errors, setErrors] = useState({
    'ReportedByPinError': '', 'AsOfDateError': '', 'NarrativeIDError': '', 'CommentsError': '', 'WrittenForIDError': '',
  })

  useEffect(() => {
    if (!localStoreData?.AgencyID || !localStoreData?.PINID) {
      if (uniqueId) dispatch(get_LocalStoreData(uniqueId));
    }
  }, []);

  useEffect(() => {
    if (localStoreData) {
      setLoginAgencyID(localStoreData?.AgencyID); setLoginPinID(parseInt(localStoreData?.PINID));
      getScreenPermision(localStoreData?.AgencyID, localStoreData?.PINID); GetDataTimeZone(localStoreData?.AgencyID); setnarrativeAssignId(NarrativeAssignId); get_NarrativesData(IncID, localStoreData?.PINID);
      setIsSupervisor(localStoreData?.IsSupervisor); get_IncidentTab_Count(IncID, localStoreData?.PINID); setIsSuperadmin(localStoreData?.IsSuperadmin);
      if (NarrativeAssignId && tabParam && !assigned) { setNarrativeID(NarrativeAssignId); GetSingleData(NarrativeAssignId); }
      else if (NarrativeAssignId && tabParam && assigned) {
        GetSingleDataOfficers(NarrativeAssignId);
      }
    }
  }, [localStoreData, IncID]);



  const checkId = (id, obj) => {
    const status = obj?.filter((item) => item?.value == id)
    return status?.length > 0
  }

  const checkWrittenId = async (id, obj) => {
    const status = await obj?.filter((item) => item?.value == id)
    return status?.length > 0
  }

  useEffect(() => {
    if (IncID) {
      setIncidentID(IncID); get_NarrativesInformation(IncID);
    }
  }, [IncID,]);

  useEffect(() => {
    if (loginAgencyID) {
      dispatch(get_AgencyOfficer_Data(loginAgencyID, IncID));
      Get_WrittenForDataDrp(loginAgencyID, IncID);
      dispatch(get_Report_Approve_Officer_Data(loginAgencyID, loginPinID));
      if (narrativeTypeDrpData?.length === 0) { dispatch(get_Narrative_Type_Drp_Data(loginAgencyID)) }
      get_Group_List(loginAgencyID); get_IncidentTab_Count(IncID, loginPinID);
    }
  }, [loginAgencyID])

  const GetSingleData = (NarrativeID) => {
    const val = { 'NarrativeID': NarrativeID }
    fetchPostData('Narrative/GetSingleData_Narrative', val)
      .then((res) => {
        const setChargeCode = res[0]?.LastComments;
        SetLastComments(setChargeCode);
        if (res) {
          setEditval(res);
          setStatus(true)
        }
        else { setEditval() }
      })
  }

  const Get_WrittenForDataDrp = async (loginAgencyID) => {
    const val = { AgencyID: loginAgencyID, }
    await fetchPostData('Narrative/GetData_WrittenForOfficer', val).then((data) => {
      if (data) {
        setWrittenForDataDrp(changeArrayFormat_Active_InActive(data, 'PINID', 'HeadOfAgency', 'IsActive'));
      } else {
        setWrittenForDataDrp([]);
      }
    })
  }


  useEffect(() => {
    if (narrativeTypeCode.toLowerCase() === 'ni') {
      setValue({ ...value, 'WrittenForID': primaryOfficer, });
    }
  }, [WrittenForDataDrp])


  const GetSingleDataOfficers = (assignedReportID) => {
    const val = { 'NarrativeAssignedID': assignedReportID }
    fetchPostData('IncidentNarrativeAssigned/GetSingleData_IncidentNarrativeAssigned', val)
      .then((res) => {
        if (res) {
          setEditval(res);
          setStatus(true)
        }
        else {
          setEditval()
        }
      })
  }

  const GetEditData = (incidentID) => {
    const val = { IncidentID: incidentID };
    fetchPostData("Incident/GetSingleData_Incident", val).then((res) => {
      if (res?.length > 0) {
        const primaryOfficerID = res[0]?.PrimaryOfficerID;
        setprimaryOfficer(primaryOfficerID);
      }
    });
  };

  useEffect(() => {
    if (IncID) {
      GetEditData(IncID);
    }
  }, [IncID, localStoreData]);

  useEffect(() => {
    if (editval?.length > 0) {

      const accessIDs = editval[0]?.ApprovingSupervisorID1?.split(',').map(id => parseInt(id));
      setValue({
        ...value,
        'AsOfDate': editval[0]?.AsOfDate || editval[0]?.CreatedDtTm ? getShowingDateText(editval[0]?.AsOfDate || editval[0]?.CreatedDtTm) : null,
        'NarrativeID': editval[0]?.NarrativeID, 'NarrativeTypeID': editval[0]?.NarrativeTypeID,
        'ReportedByPINActivityID': NarrativeAssignId && tabParam && assigned && !narrativeID ? loginPinID : editval[0]?.ReportedByPINActivityID,
        'WrittenForID': NarrativeAssignId && tabParam && assigned ? (checkWrittenId(loginPinID, WrittenForDataDrp) ? loginPinID : loginPinID) : (narrativeTypeCode?.toLowerCase() === 'ni' ? primaryOfficer : editval[0]?.WrittenForID),
        'ApprovingSupervisorID': editval[0]?.ApprovingSupervisorID1, 'Status': editval[0]?.Status, 'ModifiedByUserFK': loginPinID,
        'Comments': editval[0]?.Comments ? editval[0].Comments?.trim() : '', 'CommentsDoc': editval[0]?.CommentsDoc,
      });
      const initialSelectedOptions = (editval[0]?.ApprovingSupervisorType === 'Group' ? groupList : reportApproveOfficer)
        .filter(option => accessIDs?.includes(option.value));
      setMultiSelected({ optionSelected: initialSelectedOptions });
      setSelectedOption(editval[0]?.ApprovingSupervisorType ? editval[0]?.ApprovingSupervisorType : "Individual");
    }
    else {
      setValue({
        ...value,
        'ReportedByPINActivityID': checkId(loginPinID, agencyOfficerDrpData) ? loginPinID : loginPinID,
        'WrittenForID': narrativeTypeCode?.toLowerCase() === 'ni' ? primaryOfficer : checkWrittenId(loginPinID, WrittenForDataDrp) ? loginPinID : loginPinID,
      });
    }
  }, [editval, groupList, reportApproveOfficer, primaryOfficer])


  const escFunction = useCallback((event) => {
    if (event.key === "Escape") {
      // reset()
      setShowModal(false)
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", escFunction, false);
    return () => {
      document.removeEventListener("keydown", escFunction, false);
    };
  }, [escFunction]);

  const ChangeDropDown = (e, name) => {
    !addUpdatePermission && setStatesChangeStatus(true); !addUpdatePermission && setChangesStatus(true);
    if (e) {
      setValue({ ...value, [name]: e.value });
    } else {
      setValue({ ...value, [name]: null });
    }
  }

  const ChangeDropDownReportType = (e, name) => {
    !addUpdatePermission && setStatesChangeStatus(true); !addUpdatePermission && setChangesStatus(true);
    if (e) {
      setnarrativeTypeCode(e.type);
      setValue({ ...value, [name]: e.value });
      Get_WrittenForDataDrp(loginAgencyID, IncID);
    } else {
      setnarrativeTypeCode('');
      setValue({ ...value, [name]: null });

    }
  }

  const check_Validation_Error = () => {
    const ReportedByPinErr = RequiredFieldIncident(value.ReportedByPINActivityID)
    const AsOfDateErr = RequiredFieldIncident(value.AsOfDate)
    const NarrativeIDErr = RequiredFieldIncident(value.NarrativeTypeID)
    const CommentsErr = RequiredFieldIncident(value.Comments?.trim())
    const WrittenForIDErr = RequiredFieldIncident(value.WrittenForID)

    setErrors((prevValues) => {
      return {
        ...prevValues,
        ["ReportedByPinError"]: ReportedByPinErr || prevValues["ReportedByPinError"],
        ["AsOfDateError"]: AsOfDateErr || prevValues["AsOfDateError"],
        ["NarrativeIDError"]: NarrativeIDErr || prevValues["NarrativeIDError"],
        ["CommentsError"]: CommentsErr || prevValues["CommentsError"],
        ["WrittenForIDError"]: WrittenForIDErr || prevValues["WrittenForIDError"],
      };
    });
  }

  // Check All Field Format is True Then Submit 
  const { ReportedByPinError, AsOfDateError, NarrativeIDError, CommentsError, WrittenForIDError } = errors

  useEffect(() => {
    if (ReportedByPinError === 'true' && AsOfDateError === 'true' && NarrativeIDError === 'true' && CommentsError === 'true' && WrittenForIDError === 'true') {
      if (narrativeID && !(NarrativeAssignId && tabParam && assigned) || narrativeID) { updateNarrative() }
      else { submit() }
    }
  }, [ReportedByPinError, AsOfDateError, NarrativeIDError, CommentsError, WrittenForIDError])

  // const submit = () => {
  //   const result = narrativeData?.find(item => {
  //     if (item.Comments && value.Comments) {
  //       return item.Comments.toLowerCase() === value.Comments.toLowerCase();
  //     }
  //     return false;
  //   });
  //   const resultType = narrativeTypeCode.toLowerCase() === 'ni' && narrativeData?.filter(item => {
  //     if (item.NarrativeTypeCode) {
  //       return item.NarrativeTypeCode.toLowerCase() === 'ni';
  //     }
  //     return false;
  //   });
  //   if (result) {
  //     toastifyError('Already exist');
  //     setErrors({ ...errors, ['AsOfDateError']: '' });
  //   } else if (resultType && resultType.length > 0) {
  //     toastifyError('Report type already exists');
  //     setErrors({ ...errors, ['AsOfDateError']: '' });
  //   } else {
  //     const { CommentsDoc, NarrativeID, Comments, ReportedByPINActivityID, NarrativeTypeID, AsOfDate, WrittenForID } = value;
  //     const val = {
  //       CommentsDoc: CommentsDoc,
  //       Comments: Comments,
  //       IncidentId: IncID,
  //       NarrativeID: NarrativeID,
  //       ReportedByPINActivityID: ReportedByPINActivityID,
  //       NarrativeTypeID: NarrativeTypeID,
  //       AsOfDate: AsOfDate,
  //       NarrativeAssignedID: narrativeAssignId,
  //       WrittenForID: WrittenForID,
  //       CreatedByUserFK: loginPinID,
  //       ApprovingSupervisorID: null
  //     };
  //     AddDeleteUpadate('Narrative/Insert_Narrative', val)
  //       .then((res) => {
  //         if (res.success) {
  //           const parsedData = JSON.parse(res.data);
  //           const message = parsedData.Table[0].Message;
  //           const narrativeId = parsedData.Table[0].NarrativeID;
  //           console.log(narrativeId)
  //           toastifySuccess(res?.Message);
  //           get_NarrativesData(incidentID, loginPinID);
  //           get_IncidentTab_Count(incidentID, loginPinID);
  //           // setStatusFalse();
  //           setNarrativeID(res?.NarrativeID)
  //           setStatus(true)
  //           setStatesChangeStatus(false);
  //           setChangesStatus(false);
  //           setErrors({ ...errors, ['AsOfDateError']: '' });
  //         }
  //       })
  //       .catch((err) => {
  //         toastifyError('Error inserting narrative');
  //         console.error('Insert Narrative Error:', err);
  //       });
  //   }
  // };

  const submit = () => {
    const result = narrativeData?.find(item =>
      item.Comments && value.Comments &&
      item.Comments.toLowerCase() === value.Comments.toLowerCase()
    );
    let resultType = [];
    if (narrativeTypeCode?.toLowerCase() === 'ni') {
      resultType = narrativeData?.filter(item =>
        item.NarrativeTypeCode?.toLowerCase() === 'ni') || [];
    }
    let hasError = false;

    if (result) {
      toastifyError('Comments Already Exists');
      setErrors(prev => ({ ...prev, AsOfDateError: '' }));
      hasError = true;
    }
    if (resultType.length > 0) {
      toastifyError('Report type already exists');
      setErrors(prev => ({ ...prev, AsOfDateError: '' }));
      hasError = true;
    }
    if (hasError) return;
    const {
      CommentsDoc, NarrativeID, Comments, ReportedByPINActivityID, NarrativeTypeID, AsOfDate, WrittenForID
    } = value;
    const val = {
      CommentsDoc, Comments, IncidentId: IncID, NarrativeID, ReportedByPINActivityID, NarrativeTypeID,
      AsOfDate, NarrativeAssignedID: narrativeAssignId, WrittenForID, CreatedByUserFK: loginPinID, ApprovingSupervisorID: null
    };
    AddDeleteUpadate('Narrative/Insert_Narrative', val)
      .then((res) => {
        if (res.success) {
          toastifySuccess(res?.Message); get_NarrativesData(incidentID, loginPinID);
          get_IncidentTab_Count(incidentID, loginPinID); setNarrativeID(res?.NarrativeID);
          GetSingleData(res?.NarrativeID); setStatesChangeStatus(false);
          setChangesStatus(false); setErrors(prev => ({ ...prev, AsOfDateError: '' }));
        }
      });
  };


  const updateNarrative = (e) => {
    const result = narrativeData?.find(item => {
      if (item.Comments) {
        if (item.NarrativeID != value.NarrativeID) {
          if (item.Comments.toLowerCase() === value.Comments.toLowerCase()) {
            return item.Comments.toLowerCase() === value.Comments.toLowerCase()
          } else return item.Comments.toLowerCase() === value.Comments.toLowerCase()
        }
      }
    });

    const resultType = narrativeTypeCode.toLowerCase() === 'ni' && narrativeData?.filter(item => {
      if (item.NarrativeTypeCode) {
        return item.NarrativeTypeCode.toLowerCase() === 'ni';
      }
      return false;
    });

    if (result) {
      toastifyError('Comments Already Exists ')
      setErrors({ ...errors, ['AsOfDateError']: '' })
    }
    // else if (resultType && resultType.length > 0) {
    //   toastifyError('Report type already exists update');
    //   setErrors({ ...errors, ['AsOfDateError']: '' });
    // }
    else {
      const { CommentsDoc, NarrativeID, Comments, ReportedByPINActivityID, NarrativeTypeID, AsOfDate, WrittenForID, } = value;
      const val = {
        CommentsDoc: CommentsDoc, IncidentId: IncID, NarrativeID: NarrativeID, Comments: Comments, ReportedByPINActivityID: ReportedByPINActivityID, NarrativeTypeID: NarrativeTypeID, AsOfDate: AsOfDate, ModifiedByUserFK: loginPinID, WrittenForID: WrittenForID,
        ApprovingSupervisorID: null
      };
      AddDeleteUpadate('Narrative/Update_Narrative', val)
        .then((res) => {
          const parsedData = JSON.parse(res.data);
          const message = parsedData.Table[0].Message;
          toastifySuccess(message);
          setStatesChangeStatus(false); setChangesStatus(false); GetSingleData(narrativeID);
          setErrors({ ...errors, 'ReportedByPinError': '', 'AsOfDateError': '', 'NarrativeIDError': '', 'CommentsError': '', ['ApprovingOfficerError']: '' });
          get_NarrativesData(incidentID, loginPinID);
        })
    }
  }

  const reset = () => {
    navigate(`/Inc-Home?IncId=${stringToBase64(IncID)}&IncNo=${IncNo}&IncSta=${true}&IsCadInc=${true}&narrativeAssignId=${stringToBase64('')}`)
    setValue({
      ...value,
      'NarrativeTypeID': '',
      'NarrativeID': '', 'AsOfDate': null, 'IsReject': '', 'status': '', 'ApprovingSupervisorID': '', 'Status': '', 'IncidentId': '', 'NarrativeID': '',
      'ApprovingSupervisorType': '', 'ApprovingSupervisorID': '', 'IsApprove': '', 'CreatedByUserFK': '',
      'CommentsDoc': '', 'Comments': '',
    });
    setnarrativeTypeCode('')
    setStatus(); setNarrativeID(''); setassignedReportID('');
    setErrors({
      ...errors, 'ReportedByPinError': '', 'AsOfDateError': '', 'NarrativeIDError': '', 'CommentsError': '', ['ApprovingOfficerError']: '', 'WrittenForIDError': '',
    });
    setStatesChangeStatus(false); setChangesStatus(false);
  }



  const startRef = React.useRef();

  const onKeyDown = (e) => {
    if (e.keyCode === 9 || e.which === 9) {
      startRef.current.setOpen(false);
    }
  };

  const colourStyles = {
    control: (styles) => ({
      ...styles,
      backgroundColor: "#fce9bf",
      height: 20,
      minHeight: 35,
      fontSize: 14,
      margintop: 2,
      boxShadow: 0,
    }),
  }


  const get_NarrativesData = (incidentID, loginPinID) => {
    const val = { IncidentId: incidentID, OfficerID: loginPinID }
    fetchPostData('Narrative/GetData_Narrative', val).then(res => {
      if (res) {
        setNarrativeData(res); setLoder(true)
      } else {
        setNarrativeData([]); setLoder(true)
      }
    })
  }

  const get_NarrativesInformation = (incidentID) => {
    const val = { IncidentId: incidentID, }
    fetchPostData('Narrative/Narrative_Info', val).then(res => {
      if (res) {
        setNarrativeInformation(res); setLoder(true)
      } else {
        setNarrativeInformation([]); setLoder(true)
      }
    })
  }

  const getScreenPermision = (LoginAgencyID, LoginPinID) => {
    ScreenPermision("I032", LoginAgencyID, LoginPinID).then(res => {
      if (res) {
        setEffectiveScreenPermission(res);
        setPermissionForEdit(res[0]?.Changeok);
        setPermissionForAdd(res[0]?.AddOK);
        // for change tab when not having  add and update permission
        setaddUpdatePermission(res[0]?.AddOK != 1 || res[0]?.Changeok != 1 ? true : false);

      } else {
        setEffectiveScreenPermission([]);
        setPermissionForEdit(false);
        setPermissionForAdd(false);
        setaddUpdatePermission(true);
      }
    });
  }

  console.log(narrativeID)
  // const conditionalRowStyles = [
  //   {
  //     when: row => row?.NarrativeID === narrativeID,
  //     style: {
  //       backgroundColor: '#001f3fbd',
  //       color: 'white',
  //       cursor: 'pointer',
  //     },
  //   },
  // ];
  const conditionalRowStyles = [
    {
      // when: row => String(row.NarrativeID) === String(narrativeID),
      when: row => parseInt(row.NarrativeID) === parseInt(narrativeID),

      style: { backgroundColor: '#001f3fbd', color: 'white', cursor: 'pointer', },
    },
  ];


  const columns = [
    {
      name: 'Date/Time',
      selector: (row) => getShowingDateText(row.CreatedDtTm),
      sortable: true
    },
    {
      name: 'Report',
      selector: (row) => row?.Comments || '',
      format: (row) => (
        <>{row?.Comments ? row?.Comments.substring(0, 70) : ''}{row?.Comments?.length > 40 ? '  . . .' : null} </>
      ),
      sortable: true
    },
    {
      name: 'Prepared by',
      selector: (row) => row.ReportedBy_Description,
      sortable: true
    },
    {
      name: 'Written For',
      selector: (row) => row.WrittenFor_Officer,
      sortable: true
    },
    {
      name: 'Type',
      selector: (row) => row.NarrativeDescription,
      sortable: true
    },
    {
      name: 'Status',
      selector: row => row.Status,
      sortable: true,
      cell: row => {
        const desc = row.Status?.toLowerCase();
        let backgroundColor = 'transparent';
        let color = 'black'; // Default text color

        // Set background color based on status
        if (desc === 'pending review') {
          backgroundColor = '#007bff'; // Blue for "Pending Review"
          color = 'white';
        }
        else if (desc === 'approved') {
          backgroundColor = '#28a745'; // Green color
          color = 'white';
        }
        else if (desc === 'draft') {
          backgroundColor = '#ffc107'; // Orange color
          color = 'white';
        }
        else if (desc === 'rejected') {
          backgroundColor = '#FF0000'; // Red color
          color = 'white';
        }

        return (
          <span
            style={{
              backgroundColor,
              color,
              padding: '2px 6px',
              borderRadius: '4px',
              display: 'inline-block',
              fontWeight: 'bold',
            }}
          >
            {row.Status}
          </span>
        );
      }
    },
    {
      name: 'Comment',
      selector: (row) => row.LastComments,
      sortable: true
    },

    {
      name: 'Approving Officer/Group',
      selector: (row) => row.ApproveOfficer,
      sortable: true
    },
    // {
    //   name: <p className='text-end' style={{ position: 'absolute', top: '7px', right: 15 }}>Delete</p>,
    //   cell: row =>
    //     <div style={{ position: 'absolute', top: 4, right: 15 }}>
    //       {
    //         effectiveScreenPermission ? effectiveScreenPermission[0]?.DeleteOK ?
    //           <span onClick={(e) => setNarrativeID(row.NarrativeID)} className="btn btn-sm bg-green text-white px-1 py-0 mr-1" data-toggle="modal" data-target="#DeleteModal">
    //             <i className="fa fa-trash"></i>
    //           </span>
    //           : <></>
    //           : <span onClick={(e) => setNarrativeID(row.NarrativeID)} className="btn btn-sm bg-green text-white px-1 py-0 mr-1" data-toggle="modal" data-target="#DeleteModal">
    //             <i className="fa fa-trash"></i>
    //           </span>
    //       }
    //     </div>
    // }
    {
      name: (
        <p className='text-end' style={{ position: 'absolute', top: '7px', right: 15 }}>
          Delete
        </p>
      ),
      cell: row => (
        <div style={{ position: 'absolute', top: 4, right: 15 }}>
          {
            row.IsAllowDelete === 'true' || row.IsAllowDelete === true && (
              effectiveScreenPermission
                ? effectiveScreenPermission[0]?.DeleteOK &&
                <span
                  onClick={() => setNarrativeID(row.NarrativeID)}
                  className="btn btn-sm bg-green text-white px-1 py-0 mr-1"
                  data-toggle="modal"
                  data-target="#DeleteModal"
                >
                  <i className="fa fa-trash"></i>
                </span>
                : <span
                  onClick={() => setNarrativeID(row.NarrativeID)}
                  className="btn btn-sm bg-green text-white px-1 py-0 mr-1"
                  data-toggle="modal"
                  data-target="#DeleteModal"
                >
                  <i className="fa fa-trash"></i>
                </span>
            )
          }
        </div>
      )
    }
  ]

  const editNarratives = (row) => {
    if (row) {
      setNarrativeID(row?.NarrativeID);
      GetSingleData(row?.NarrativeID);
      setUpDateCount(upDateCount + 1);
      setStatus(true); setErrors({ ...errors, 'ReportedByPinError': '', 'AsOfDateError': '', 'NarrativeIDError': '', 'CommentsError': '', 'WrittenForIDError': '', }); setStatesChangeStatus(false);
    }
  }

  const setStatusFalse = () => {
    reset();
  }

  const DeleteNarratives = () => {
    const val = { 'narrativeID': narrativeID, 'DeletedByUserFK': loginPinID, }
    AddDeleteUpadate('Narrative/Delete_Narrative', val).then((res) => {
      if (res.success) {
        const parsedData = JSON.parse(res.data);
        const message = parsedData.Table[0].Message;
        toastifySuccess(message);
        get_IncidentTab_Count(incidentID, loginPinID); reset();
      } else { console.log("Somthing Wrong"); }
      get_NarrativesData(incidentID, loginPinID);
    })
  }

  const reportedTime = new Date(incidentReportedDate);
  let reportDate = reportedTime.getDate();


  const get_Group_List = (loginAgencyID) => {
    const value = { AgencyId: loginAgencyID, PINID: loginPinID }
    fetchPostData("Group/GetData_Grouplevel", value).then((res) => {
      if (res) {
        setGroupList(changeArrayFormat(res, 'group'))
        if (res[0]?.GroupID) {
          setValue({
            ...value,
            ['GroupName']: changeArrayFormat_WithFilter(res, 'group', res[0]?.GroupID),
            'ReportedByPINActivityID': checkId(loginPinID, agencyOfficerDrpData) ? loginPinID : '',
            'WrittenForID': narrativeTypeCode?.toLowerCase() === 'ni' ? primaryOfficer : checkWrittenId(loginPinID, WrittenForDataDrp) ? loginPinID : '',
            'IncidentId': incidentID, 'CreatedByUserFK': loginPinID,
          });
        }
      }
      else {
        setGroupList();
      }
    })
  }

  function getLabelsString(data) {
    return data.map(item => item.label).join(',');
  }

  const Add_Approval = async (id) => {
    const { ApprovingSupervisorID, status } = value;
    const documentAccess = selectedOption === "Individual" ? 'Individual' : 'Group';
    let ApprovingSupervisorName = null;
    ApprovingSupervisorName = multiSelected?.optionSelected?.length > 0 ? getLabelsString(multiSelected.optionSelected) : null;
    const val = {
      'IncidentId': incidentID, 'NarrativeID': narrativeID, 'ApprovingSupervisorType': documentAccess, 'ApprovingSupervisorID': ApprovingSupervisorID, 'IsApprove': '', 'CreatedByUserFK': loginPinID, 'IsReject': '', 'Comments': '', 'status': status, 'ApprovingSupervisorName': ApprovingSupervisorName
    };
    AddDeleteUpadate('IncidentNarrativeReport/Insert_IncidentNarrativeReport', val)
      .then((res) => {
        if (res.success) {
          const parsedData = JSON.parse(res.data);
          const message = parsedData.Table[0].Message;
          toastifySuccess(message);
          get_NarrativesData(incidentID, loginPinID);
          resets(); reset()
        } else {
          console.log("something Wrong");
        }
      }).catch(err => console.log(err));
  }

  const Agencychange = (multiSelected) => {
    setStatesChangeStatus(true)
    setMultiSelected({ optionSelected: multiSelected });
    const id = []
    const name = []
    if (multiSelected) {
      multiSelected.map((item, i) => { id.push(item.value); name.push(item.label) })
      setValue({ ...value, ['ApprovingSupervisorID']: id.toString(), ['DocumentAccess_Name']: name.toString() })
    }
  }

  const handleRadioChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedOption(selectedValue);
    setValue({ ...value, ['ApprovingSupervisorID']: "", ['DocumentAccess_Name']: "" })
    setMultiSelected({ optionSelected: [] });
    setErrors({ ...errors, ['ApprovingOfficerError']: '' })
  };


  const colourStylesUsers = {
    control: (styles, { isDisabled }) => ({
      ...styles,
      backgroundColor: isDisabled ? '#9d949436' : '#FFE2A8',
      fontSize: 14,
      marginTop: 2,
      boxShadow: 'none',
      cursor: isDisabled ? 'not-allowed' : 'default',
    }),
  };

  const check_Validation_ErrorApproval = () => {
    if (RequiredFieldIncident(value.ApprovingSupervisorID)) {
      setErrors(prevValues => { return { ...prevValues, ['ApprovingOfficerError']: RequiredFieldIncident(value.ApprovingSupervisorID) } })
    }
  }

  const { ApprovingOfficerError } = errors

  useEffect(() => {
    if (ApprovingOfficerError === 'true') {
      Add_Approval(); updateNarrative(); reset();
    }
  }, [ApprovingOfficerError])

  const resets = () => {
    setValue({
      ...value,
      'IncidentId': '', 'NarrativeID': '', 'ApprovingSupervisorType': '', 'ApprovingSupervisorID': '',
      'IsApprove': '', 'CreatedByUserFK': '', 'IsReject': '', 'Comments': '', 'status': ''
    });
    setErrors({ ...errors, ['ApprovingOfficerError']: '' })
    setMultiSelected({ optionSelected: ' ' });
  }

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `.ck-powered-by { display: none !important; }`;
    document.head.appendChild(style);
  }, []);

  const renderNarrativeData = () => {

    const narrative = Array.isArray(narrativeInformation) && narrativeInformation.length > 0 ? narrativeInformation[0] : null;

    return (
      <div className='col-xxl-12'>
        <div className='row'>
          <div className="col-lg-4">
            <label htmlFor="" className='new-summary'>Reported DT/TM :</label>
            <span style={{ color: 'black', fontSize: '13px', margin: '0px', padding: '12px' }}>
              {narrative ? getShowingDateText(narrative.ReportedDate) : ''}
            </span>
          </div>
          <div className='col-lg-4'>
            <label htmlFor="" className='new-summary'>Victim :</label>
            <span style={{ color: 'black', fontSize: '13px', margin: '0px', padding: '12px' }}>
              {narrative ? narrative.VictimNameData : ''}
            </span>
          </div>
          <div className='col-lg-4'>
            <label htmlFor="" className='new-summary'>Offender :</label>
            <span style={{ color: 'black', fontSize: '13px', margin: '0px', padding: '12px' }}>
              {narrative ? narrative.OffenderNameData : ''}
            </span>
          </div>
        </div>
        <div className='row'>
          <div className="col-lg-8">
            <label htmlFor="" className='new-summary'>Property :</label>
            <span style={{ color: 'black', fontSize: '13px', margin: '0px', padding: '12px' }}>
              {narrative ? narrative.PropertyData : ''}
            </span>
          </div>
          <div className="col-lg-4">
            <label htmlFor="" className='new-summary'>Suspect :</label>
            <span style={{ color: 'black', fontSize: '13px', margin: '0px', padding: '12px' }}>
              {narrative ? narrative.SuspectNameData : ''}
            </span>
          </div>
        </div>
        <div className='row'>
          <div className="col-lg-8">
            <label htmlFor="" className='new-summary'>Vehicle:</label>
            <span style={{ color: 'black', fontSize: '13px', margin: '0px', padding: '12px' }}>
              {narrative ? narrative?.VehicleData : ''}
            </span>
          </div>
          <div className="col-lg-4">
            <label htmlFor="" className='new-summary'>OtherName :</label>
            <span style={{ color: 'black', fontSize: '13px', margin: '0px', padding: '12px' }}>
              {narrative ? narrative.OtherNameData : ''}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const isSupervisor = IsSupervisor === true || IsSupervisor === "True";
  const isSuperadmin = IsSuperadmin === true || IsSuperadmin === "true";

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: '#FFE2A8', // Default background color
      borderColor: state.isFocused ? '#aaa' : '#ccc',
    }),
    option: (provided, state) => {
      const isInactive = state.data?.IsActive === false;
      return {
        ...provided,
        color: isInactive ? 'red' : 'Green',
        backgroundColor: state.isFocused ? '#f0f0f0' : 'white',
      };
    },
    singleValue: (provided, state) => {
      const isInactive = state.data?.IsActive === false;
      return {
        ...provided,
        color: isInactive ? 'red' : 'Green',
      };
    },
  };


  return (
    <>
      <div className="row mt-1 child">
        <div className="col-12 col-md-12 col-lg-12 px-0 pl-0">
          {/* <div>
            {renderNarrativeData()}
          </div> */}
          <div className="row mb-3">
            <div className="col-4 col-md-4 col-lg-2 mt-2 pt-2">
              <label htmlFor="" className='new-label'>Report Type  {errors.NarrativeIDError !== 'true' ? (
                <p style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.NarrativeIDError}</p>
              ) : null}</label>

            </div>
            <div className="col-7 col-md-7 col-lg-4 mt-2 ">
              <Select
                name='NarrativeTypeID'
                isClearable
                styles={value.Status === 'Pending Review' || value.Status === 'Approved' || (NarrativeAssignId && tabParam && assigned) || status || ((value.Status === 'Draft' || value.Status === 'Rejected') &&
                  !IsSuperadmin &&
                  !(value.ReportedByPINActivityID === loginPinID || value.WrittenForID === loginPinID)) ? colourStylesUsers : Requiredcolour}
                value={narrativeTypeDrpData?.filter((obj) => obj.value === value?.NarrativeTypeID)}
                options={narrativeTypeDrpData}
                onChange={(e) => ChangeDropDownReportType(e, 'NarrativeTypeID', 'NarrativeTypeCode')}
                placeholder="Select.."
                menuPlacement="bottom"
                isDisabled={value.Status === 'Pending Review' || value.Status === 'Approved' || (NarrativeAssignId && tabParam && assigned) || status || ((value.Status === 'Draft' || value.Status === 'Rejected') &&
                  !IsSuperadmin &&
                  !(value.ReportedByPINActivityID === loginPinID || value.WrittenForID === loginPinID))}
              />
            </div>
            <div className="col-4 col-md-4 col-lg-2 mt-2 pt-2">
              <label htmlFor="" className='new-label'>Date/Time {errors.AsOfDateError !== 'true' ? (
                <p style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.AsOfDateError}</p>
              ) : null}</label>
            </div>
            <div className="col-7 col-md-7 col-lg-4 mt-2 ">
              <DatePicker
                ref={startRef}
                onKeyDown={(e) => {
                  if (!((e.key >= '0' && e.key <= '9') || e.key === 'Backspace' || e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Delete' || e.key === ':' || e.key === '/' || e.key === ' ' || e.key === 'F5')) {
                    e.preventDefault();
                  } else {
                    onKeyDown(e);
                  }
                }
                }
                dateFormat="MM/dd/yyyy HH:mm"
                timeFormat="HH:mm "
                is24Hour
                timeInputLabel
                isClearable={value?.AsOfDate ? true : false}
                name='AsOfDate'
                onChange={(date) => {
                  if (date) {
                    let currDate = new Date(date);
                    let prevDate = new Date(value?.AsOfDate);
                    let maxDate = new Date(datezone);
                    !addUpdatePermission && setStatesChangeStatus(true); !addUpdatePermission && setChangesStatus(true);
                    if ((currDate.getDate() === maxDate.getDate() && currDate.getMonth() === maxDate.getMonth() && currDate.getFullYear() === maxDate.getFullYear()) && !(currDate.getDate() === prevDate.getDate() && currDate.getMonth() === prevDate.getMonth() && currDate.getFullYear() === prevDate.getFullYear())) {

                      setValue({ ...value, ['AsOfDate']: maxDate ? getShowingMonthDateYear(maxDate) : null })
                    }
                    else if (date >= new Date()) {

                      setValue({ ...value, ['AsOfDate']: new Date() ? getShowingMonthDateYear(new Date()) : null })
                    } else if (date <= new Date(incidentReportedDate)) {

                      setValue({ ...value, ['AsOfDate']: incidentReportedDate ? getShowingMonthDateYear(incidentReportedDate) : null })
                    } else {

                      setValue({ ...value, ['AsOfDate']: date ? getShowingMonthDateYear(date) : null })
                    }
                  } else {
                    setValue({ ...value, ['AsOfDate']: null })

                  }
                }}
                selected={value?.AsOfDate && new Date(value?.AsOfDate)}
                placeholderText={'Select...'}
                showTimeSelect
                timeIntervals={1}
                timeCaption="Time"
                popperPlacement="bottom"
                maxDate={new Date(datezone)}
                minDate={new Date(incidentReportedDate)}
                autoComplete="Off"
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                filterTime={(time) => filterPassedDateTimeZone(time, value?.AsOfDate, incidentReportedDate, datezone)}
                disabled={value.Status === 'Pending Review' || value.Status === 'Approved' || ((value.Status === 'Draft' || value.Status === 'Rejected') &&
                  !IsSuperadmin &&
                  !(value.ReportedByPINActivityID === loginPinID || value.WrittenForID === loginPinID)) ? true : false}
                className={value.Status === 'Pending Review' || value.Status === 'Approved' || ((value.Status === 'Draft' || value.Status === 'Rejected') &&
                  !IsSuperadmin &&
                  !(value.ReportedByPINActivityID === loginPinID || value.WrittenForID === loginPinID)) ? 'readonlyColor' : 'requiredColor'}
              />

            </div>

            <div className="col-4 col-md-4 col-lg-2 mt-2 pt-2">
              <label htmlFor="" className='new-label text-nowrap'>Prepared by  {errors.ReportedByPinError !== 'true' ? (
                <p style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.ReportedByPinError}</p>
              ) : null}</label>
            </div>
            <div className="col-7 col-md-7 col-lg-4 mt-2 ">
              <Select
                name='ReportedByPINActivityID'
                isClearable
                value={agencyOfficerDrpData?.filter((obj) => obj.value === value?.ReportedByPINActivityID)}
                options={agencyOfficerDrpData}
                onChange={(e) => ChangeDropDown(e, 'ReportedByPINActivityID')}
                placeholder="Select.."
                menuPlacement="bottom"
                isDisabled
              />
            </div>
            <div className="col-4 col-md-4 col-lg-2 mt-2 pt-2">
              <label htmlFor="" className='new-label text-nowrap'>Written For {errors.WrittenForIDError !== 'true' ? (
                <p style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.WrittenForIDError}</p>
              ) : null}</label>
            </div>
            <div className="col-7 col-md-7 col-lg-4 mt-2 ">
              <Select
                name="WrittenForID"
                isClearable

                styles={
                  value.Status === 'Pending Review' || value.Status === 'Approved' || narrativeTypeCode.toLowerCase() === 'ni' || value.Status === 'Draft' || value.Status === 'Rejected'
                    ? colourStylesUsers
                    :
                    customStyles
                }
                value={WrittenForDataDrp?.filter((obj) => obj.value === value?.WrittenForID)}
                options={WrittenForDataDrp}
                onChange={(e) => ChangeDropDown(e, 'WrittenForID')}
                placeholder="Select.."
                menuPlacement="bottom"
                isDisabled={value.Status === 'Pending Review' || value.Status === 'Approved' || value.Status === 'Draft' || narrativeTypeCode.toLowerCase() === 'ni' || value.Status === 'Rejected'}
              />


            </div>
            {value.Status === "Rejected" && (
              <>
                <div className="col-2 col-md-2 col-lg-2 mt-2 pt-2">
                  <label htmlFor="" className='new-label'>Comment</label>
                </div>
                <div className="col-4 col-md-4 col-lg-4 mt-2 text-field">
                  <textarea type="text" className="form-control" name='Justification'
                    id="Justification"
                    value={LastComments}
                    readOnly />
                </div>
              </>
            )}
          </div>
          {/* ckeditor 5 */}
          <div className="raditer-main" >
            <CKEditor
              editor={ClassicEditor}
              config={editorConfig}
              // onReady={editor => { console.log('Editor is ready to use!', editor); }}
              data={value?.CommentsDoc || ''}
              onReady={editor => {
                editor.editing.view.document.on('keydown', () => {
                  setStatesChangeStatus(true);
                });
              }}

              onChange={(event, editor) => {
                // setStatesChangeStatus(true);
                const data = editor.getData();
                // Use DOMParser to safely strip HTML
                const parser = new DOMParser();
                const doc = parser.parseFromString(data, 'text/html');
                const plainText = doc.body.textContent || '';

                setValue(prevState => ({
                  ...prevState,
                  CommentsDoc: data,
                  Comments: plainText.trim()
                }));
              }}

              className={`editor-class  ck-editor__editable_inline  ${value.Status === 'Pending Review' || value.Status === 'Approved' || ((value.Status === 'Draft' || value.Status === 'Rejected') && !IsSuperadmin && !(value.ReportedByPINActivityID === loginPinID || value.WrittenForID === loginPinID)) ? 'readonly' : ''}`}

              disabled={value.Status === 'Pending Review' || value.Status === 'Approved' || ((value.Status === 'Draft' || value.Status === 'Rejected') &&
                !IsSuperadmin &&
                !(value.ReportedByPINActivityID === loginPinID || value.WrittenForID === loginPinID))}

              readOnly={value.Status === 'Pending Review' || value.Status === 'Approved' || ((value.Status === 'Draft' || value.Status === 'Rejected') && !IsSuperadmin && !(value.ReportedByPINActivityID === loginPinID || value.WrittenForID === loginPinID))}
              placeholder="Write something..."
              style={{
                minHeight: '200px',
                maxHeight: '210px',
                overflowY: 'auto',
              }}
            />
            {errors.CommentsError !== 'true' ? (
              <span style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.CommentsError}</span>
            ) : null}

          </div>
        </div>
      </div >
      <div className="col-12">

        <div className="row ">
          {
            narrativeID ?
              <>
                <div className="col-12 col-md-12 col-lg-12">
                  <div className="row ">
                    <div className='col-lg-2'></div>
                    <div className="col-6 col-md-6 col-lg-2 mt-2 pt-1 ">
                      <div className="form-check ml-2">
                        <input
                          type="radio"
                          name="approverType"
                          value="Individual"
                          className="form-check-input"
                          checked={selectedOption === "Individual"}
                          onChange={handleRadioChange}
                          disabled={value.Status === 'Pending Review' || value.Status === 'Approved' ? true : false}
                        />
                        <label className="form-check-label" htmlFor="Individual">
                          Individual
                        </label>
                      </div>
                    </div>
                    <div className="col-6 col-md-6 col-lg-2 mt-2 pt-1 ">
                      <div className="form-check ml-2">
                        <input
                          type="radio"
                          name="approverType"
                          value="Group"
                          className="form-check-input"
                          checked={selectedOption === "Group"}
                          disabled={value.Status === 'Pending Review' || value.Status === 'Approved' ? true : false}
                          onChange={handleRadioChange}
                        />
                        <label className="form-check-label" htmlFor="Group">
                          Group
                        </label>
                      </div>
                    </div>
                    <div className='col-lg-6'></div>
                    {selectedOption === "Individual" ? (
                      <>
                        <div className="col-2 col-md-2 col-lg-2 mt-3 pt-2">
                          <span htmlFor="" className='label-name '> Report Approver{errors.ApprovingOfficerError !== 'true' ? (
                            <p style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.ApprovingOfficerError}</p>
                          ) : null}</span>
                        </div>
                        <div className="col-4 col-md-12 col-lg-4 dropdown__box">
                          <SelectBox
                            className="custom-multiselect"
                            classNamePrefix="custom"
                            options={reportApproveOfficer}
                            isMulti
                            styles={colourStylesUsers}
                            isDisabled={
                              value.Status?.trim() === 'Approved' || value.Status === 'Pending Review' ||
                              (!IsSuperadmin && value.ReportedByPINActivityID != loginPinID && value.Status === 'Draft')
                            }
                            closeMenuOnSelect={false}
                            hideSelectedOptions={true}
                            onChange={Agencychange}
                            allowSelectAll={reportApproveOfficer.length > 0 ? true : false}
                            value={multiSelected.optionSelected}
                          />

                        </div>

                      </>
                    ) : (
                      <>
                        <div className="col-2 col-md-2 col-lg-2 mt-3 pt-2">
                          <span htmlFor="" className='label-name'>  Approval Group{errors.ApprovingOfficerError !== 'true' ? (
                            <p style={{ color: 'red', fontSize: '11px', margin: '0px', padding: '0px' }}>{errors.ApprovingOfficerError}</p>
                          ) : null}</span>
                        </div>
                        <div className="col-4 col-md-12 col-lg-4 dropdown__box">
                          <SelectBox
                            className="custom-multiselect"
                            classNamePrefix="custom"
                            options={groupList}
                            isMulti
                            styles={colourStylesUsers}
                            isDisabled={
                              value.Status?.trim() === 'Approved' || value.Status === 'Pending Review' ||
                              (!IsSuperadmin && value.ReportedByPINActivityID != loginPinID && value.Status === 'Draft')
                            }
                            closeMenuOnSelect={false}
                            hideSelectedOptions={true}
                            onChange={Agencychange}
                            allowSelectAll={true}
                            value={multiSelected.optionSelected}
                          />
                        </div>

                      </>
                    )}

                    <div className='col-lg-2'></div>

                    <div className='col-3 col-md-3 col-lg-4 text-right'>
                      <div
                        id="NIBRSStatus"
                        className={
                          value.Status === "Draft"
                            ? "nibrs-draft-Nar"
                            : value.Status === "Approved"
                              ? "nibrs-submitted-Nar"
                              : value.Status === "Rejected"
                                ? "nibrs-rejected-Nar"
                                : value.Status === "Pending Review"
                                  ? "nibrs-reopened-Nar"
                                  : ""
                        }
                        style={{
                          color: "black",
                          opacity: 1,
                          height: "35px",
                          fontSize: "14px",
                          marginTop: "2px",
                          boxShadow: "none",
                          userSelect: "none",
                          padding: "5px", // optional for spacing
                        }}
                      >
                        {value.Status}
                      </div>
                    </div>
                  </div>
                </div>

              </> :
              <></>
          }

        </div>

        <div className="col-12 col-md-12 col-lg-12 text-right mb-2 mt-2 ">
          <div className='row justify-content-end align-items-center'>

            <ul className='d-flex  align-items-center ' style={{ columnGap: "10px", listStyle: "none" }}>
              <li>
                {(isSupervisor || isSuperadmin) && !narrativeAssignId && !narrativeID && (
                  <div className=''>
                    <button
                      type="button"
                      data-toggle="modal"
                      data-target="#QueueReportsModall"
                      onClick={() => setshowModal(true)}
                      style={{ backgroundColor: "#001f3f", color: "#fff" }}
                      className="btn"
                    >
                      Assign a New Report
                    </button>
                  </div>
                )}



                {
                  narrativeID && value.Status != "Pending Review" && value.Status != "Rejected" && value.Status != "Approved" || narrativeID && value.Status === "Rejected" && value.ReportedByPINActivityID === loginPinID ? <>
                    <div className=" ">
                      <button type="button" disabled={((value.ReportedByPINActivityID != loginPinID && value.Status === 'Draft') || value.Status === 'Approved') ? true : false} onClick={(e) => { check_Validation_ErrorApproval(); }} className="btn btn-sm btn-success"  >Send For Approval</button>
                    </div>
                  </> :
                    <></>
                }
              </li>
              <li className=''>
                <button type="button" className="btn btn-sm btn-success mr-1 " onClick={() => { reset(); }}>New</button>
                {
                  narrativeID && !(NarrativeAssignId && tabParam && assigned) || narrativeID ?
                    effectiveScreenPermission ?
                      effectiveScreenPermission[0]?.Changeok ?
                        <>
                          <button type="button" disabled={!statesChangeStatus || value.Status === 'Pending Review' || value.Status === 'Approve'} onClick={() => check_Validation_Error()} className="btn btn-sm btn-success pl-2 ">Update</button>
                          <button
                            type="button"
                            className="btn btn-sm btn-success ml-2 "
                            data-toggle="modal"
                            data-target="#CurrentIncidentReport"
                            onClick={() => {
                              setShowModal(true);
                              setIncMasterReport(true);
                              setIncReportCount(IncReportCount + 1);
                            }}
                          >
                            Print <i className="fa fa-print"></i>
                          </button>
                        </>

                        :
                        <>
                        </>
                      :
                      <>
                        <button type="button" disabled={!statesChangeStatus || value.Status === 'Pending Review' || value.Status === 'Approve'} onClick={() => check_Validation_Error()} className="btn btn-sm btn-success pl-2 ">Update</button>
                        <button
                          type="button"
                          className="btn btn-sm btn-success ml-2 "
                          data-toggle="modal"
                          data-target="#CurrentIncidentReport"
                          onClick={() => {
                            setShowModal(true);
                            setIncMasterReport(true);
                            setIncReportCount(IncReportCount + 1);
                          }}
                        >
                          Print <i className="fa fa-print"></i>
                        </button>
                      </>

                    :
                    effectiveScreenPermission ?
                      effectiveScreenPermission[0]?.AddOK ?
                        <button type="button" onClick={() => check_Validation_Error()} className="btn btn-sm btn-success pl-2 ">Save</button>
                        :
                        <>
                        </>
                      :
                      <button type="button" onClick={() => check_Validation_Error()} className="btn btn-sm btn-success pl-2 ">Save</button>
                }
              </li>


            </ul>
          </div>
        </div>
      </div>
      <div className="col-12 px-0 mt-1" >
        {
          loder ?
            <DataTable
              showHeader={true}
              persistTableHead={true}
              dense
              columns={columns}
              data={effectiveScreenPermission ? effectiveScreenPermission[0]?.DisplayOK ? narrativeData : '' : narrativeData}
              noDataComponent={effectiveScreenPermission ? effectiveScreenPermission[0]?.DisplayOK ? "There are no data to display" : "You don’t have permission to view data" : 'There are no data to display'}
              highlightOnHover
              customStyles={tableCustomStyles}
              conditionalRowStyles={conditionalRowStyles}
              onRowClicked={(row) => { editNarratives(row); }}
              pagination
              paginationPerPage={'100'}
              paginationRowsPerPageOptions={[100, 150, 200, 500]}
              showPaginationBottom={100}
              fixedHeaderScrollHeight='120px'
              fixedHeader
            />
            :
            <Loader />
        }
      </div>
      {/* <IdentifyFieldColor /> */}
      <ChangesModal func={check_Validation_Error} />
      <DeletePopUpModal func={DeleteNarratives} />
      <CurrentIncMasterReport
        incNumber={IncNo}
        {...{
          printIncReport,
          setIncMasterReport,
          showModal,
          setShowModal,
          IncReportCount,
          setIncReportCount,
        }}
      />
      <NarrativeModal incidentID={incidentID} showModalAssign={showModalAssign} loginAgencyID={loginAgencyID} primaryOfficer={primaryOfficer} narrativeTypeCode={narrativeTypeCode} nibrsStatus={nibrsStatus} setshowModal={setshowModal} loginPinID={loginPinID} value={value} show={showModal}
      />

    </>
  )
}
export default Narrative;


const NarrativeModal = (props) => {

  const agencyOfficerDrpData = useSelector((state) => state.DropDown.agencyOfficerDrpData);
  const localStoreData = useSelector((state) => state?.Agency?.localStoreData);
  const narrativeTypeDrpData = useSelector((state) => state.DropDown.narrativeTypeDrpData);
  const [writtenForID, setWrittenForID] = useState([]);
  const [typeCode, settypeCode] = useState('');
  const { incidentID, nibrsStatus, loginPinID, setshowModal, showModalAssign, primaryOfficer, loginAgencyID, narrativeTypeCode } = props
  const dispatch = useDispatch()
  const uniqueId = sessionStorage.getItem('UniqueUserID') ? Decrypt_Id_Name(sessionStorage.getItem('UniqueUserID'), 'UForUniqueUserID') : '';

  const useQuery = () => {
    const params = new URLSearchParams(useLocation().search);
    return {
      get: (param) => params.get(param)
    };
  };

  const query = useQuery();
  var IncID = query?.get("IncId");
  if (!IncID) IncID = 0;
  else IncID = parseInt(base64ToString(IncID));

  const rejectColumns = [
    { name: 'Rejected By', selector: row => row.ApprovingOfficer, sortable: true },
    { name: 'Reason For Rejection', selector: row => row.Comments, sortable: true },
    { name: 'Date Of Rejection', selector: row => row.CreatedDtTm ? getShowingDateText(row.CreatedDtTm) : '', sortable: true },
  ];


  const [value, setValue] = useState({
    'CommentsDoc': '', 'IncidentId': '', 'NarrativeID': '', 'Comments': '', 'AssignComment': '', 'ReportType': '',
    'ReportedByPINActivityID': null, 'NarrativeTypeID': null, 'AsOfDate': null,
    'CreatedByUserFK': '', 'ModifiedByUserFK': '', 'ApprovingSupervisorID': '', 'OfficerID': '',
    'IncidentID': ''
  })

  const [errors, setErrors] = useState({
    'OfficerError': '', 'NarrativeIDError': '', 'AssignCommentError': ''
  })


  useEffect(() => {
    if (!localStoreData?.AgencyID || !localStoreData?.PINID) {
      if (uniqueId) dispatch(get_LocalStoreData(uniqueId));
    }
  }, []);

  useEffect(() => {
    if (typeCode?.toLowerCase() === 'ni') {
      setValue({ ...value, 'OfficerID': primaryOfficer, });
    }
    else {
      setValue({ ...value, 'OfficerID': '', });
    }

  }, [writtenForID])



  const Get_WrittenForDataDrp = async (loginAgencyID) => {
    const val = { AgencyID: loginAgencyID, }
    await fetchPostData('Narrative/GetData_WrittenForOfficer', val).then((data) => {
      if (data) {
        setWrittenForID(changeArrayFormat_Active_InActive(data, 'PINID', 'HeadOfAgency', 'IsActive'));

      } else {
        setWrittenForID([]);
      }
    })
  }

  useEffect(() => {
    if (localStoreData) {
      dispatch(get_AgencyOfficer_Data(localStoreData?.AgencyID, IncID))
    }
  }, [localStoreData, IncID]);



  // const colourStyles = {
  //   control: (styles) => ({
  //     ...styles,
  //     backgroundColor: "#fce9bf",
  //     height: 20,
  //     minHeight: 35,
  //     fontSize: 14,
  //     margintop: 2,
  //     boxShadow: 0,
  //   }),
  // }

  const colourStylesUsers = {
    control: (styles, { isDisabled }) => ({
      ...styles,
      backgroundColor: isDisabled ? '#9d949436' : '#fce9bf',
      fontSize: 14,
      marginTop: 2,
      boxShadow: 'none',
      cursor: isDisabled ? 'not-allowed' : 'default',
    }),
  };



  const check_Validation_Error = () => {

    const OfficerErr = RequiredFieldIncident(value?.OfficerID);
    const NarrativeTypeIDErr = RequiredFieldIncident(value.NarrativeTypeID);
    const AssignCommentErr = 'true';

    setErrors((prevValues) => {
      return {
        ...prevValues,
        ["OfficerError"]: OfficerErr || prevValues["OfficerError"],
        ["NarrativeIDError"]: NarrativeTypeIDErr || prevValues["NarrativeIDError"],
        ["AssignCommentError"]: AssignCommentErr || prevValues["AssignCommentError"],
      };
    });

  }

  const { OfficerError, NarrativeIDError, AssignCommentError } = errors

  useEffect(() => {
    if (OfficerError === 'true' && NarrativeIDError === 'true' && AssignCommentError === 'true') {
      submit()
    }
  }, [OfficerError, NarrativeIDError, AssignCommentError])

  const ChangeDropDown = (e, name) => {
    if (e) {
      if (name === 'NarrativeTypeID') {
        settypeCode(e.type)
        setValue({ ...value, [name]: e.value, 'ReportType': e.type });
        if (e.type.toLowerCase() === 'ni') {
          Get_WrittenForDataDrp(loginAgencyID, IncID);
        }

      } else {
        setValue({ ...value, [name]: e.value });
      }
    } else {
      if (name === 'NarrativeTypeID') {
        setValue({ ...value, [name]: null, 'ReportType': '' });
      } else {
        setValue({ ...value, [name]: null });
      }
    }
  }

  const submit = () => {
    const {
      NarrativeTypeID,
      OfficerID, AssignComment,
    } = value;
    const val = {
      OfficerID: OfficerID,
      NarrativeTypeID: NarrativeTypeID,
      IncidentID: incidentID,
      CreatedByUserFK: loginPinID,
      AssignComment: AssignComment,
    };
    AddDeleteUpadate('IncidentNarrativeAssigned/Insert_IncidentNarrativeAssigned', val)
      .then((res) => {
        const parsedData = JSON.parse(res.data);
        const message = parsedData.Table[0].Message;
        toastifySuccess(message);
        setshowModal(false);
        resetOfficers();
        setErrors({ ...errors, ['AssignCommentError']: '', });
      })
  }

  const resetOfficers = () => {
    setValue({
      ...value,
      'IncidentId': '', 'OfficerID': '', 'NarrativeTypeID': '', 'ReportType': '', 'AssignComment': '',
    });
    settypeCode('')

    setErrors({ ...errors, ['OfficerError']: '', ['NarrativeIDError']: '', ['AssignCommentError']: '' })

  }

  const escFunction = useCallback((event) => {
    if (event.key === "Escape") {
      resetOfficers();
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", escFunction, false);
    return () => {
      document.removeEventListener("keydown", escFunction, false);
    };
  }, [escFunction]);



  return (
    <>
      {showModalAssign && (
        <div class="modal fade" style={{ background: "rgba(0,0,0, 0.5)" }} id="QueueReportsModall" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="false">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content p-2 px-4 approvedReportsModal" >
              <div className='d-flex justify-content-between'>
                <h5 className="fw-bold">Assign Report</h5>
                <button className="btn-close b-none bg-transparent text-right" onClick={() => { resetOfficers(); setshowModal(false) }} data-dismiss="modal">X</button>
              </div>
              <div className="d-flex ">
                <div className='col-lg-12'>
                  <div className="row">
                    <div className="col-4 col-md-4 col-lg-2 mt-2 pt-2">
                      <label htmlFor="" className='new-label'>Assigned Officer {errors.OfficerError !== 'true' ? (
                        <p style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.OfficerError}</p>
                      ) : null} </label>
                    </div>
                    <div className="col-7 col-md-7 col-lg-6 mt-2 ">
                      <Select
                        name='OfficerID'
                        isClearable
                        // styles={colourStyles}
                        value={agencyOfficerDrpData?.filter((obj) => obj.value === value?.OfficerID)}
                        options={agencyOfficerDrpData}
                        onChange={(e) => ChangeDropDown(e, 'OfficerID')}
                        placeholder="Select.."
                        styles={
                          typeCode.toLowerCase() === 'ni'
                            ? colourStylesUsers
                            :
                            Requiredcolour
                        }
                        isDisabled={typeCode.toLowerCase() === 'ni'}
                        menuPlacement="bottom"
                      />
                    </div>
                    <div className='col-lg-4'></div>
                    <div className="col-4 col-md-4 col-lg-2 mt-2 pt-2">
                      <label htmlFor="" className='new-label'>Report Type {errors.NarrativeIDError !== 'true' ? (
                        <p style={{ color: 'red', fontSize: '13px', margin: '0px', padding: '0px' }}>{errors.NarrativeIDError}</p>
                      ) : null} </label>
                    </div>
                    <div className="col-7 col-md-7 col-lg-6 mt-2 ">
                      <Select
                        name='NarrativeTypeID'
                        isClearable
                        styles={Requiredcolour}
                        value={narrativeTypeDrpData?.filter((obj) => obj.value === value?.NarrativeTypeID)}
                        options={narrativeTypeDrpData}
                        onChange={(e) => ChangeDropDown(e, 'NarrativeTypeID', 'NarrativeTypeCode')}
                        placeholder="Select.."
                        menuPlacement="bottom"
                      />
                    </div>
                    <div className='col-lg-4'></div>

                  </div>
                  {Array.isArray(nibrsStatus) && (
                    (nibrsStatus.includes("CASE CLOSED") && nibrsStatus.includes("NIBRS SUBMITTED")) && (
                      <div className="mt-3">
                        <div className="alert alert-danger p-2" role="alert" style={{ fontSize: "14px", border: "1px solid red" }}>
                          <strong style={{ color: "#000" }}>NOTE:</strong> The case is currently closed. The officer will only be able to submit a supplement narrative.
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className='col-6 col-md-4 col-lg-12 mt-2 d-flex text-right ' style={{ justifyContent: "flex-end" }}>
                <button type="button" style={{ backgroundColor: "#001f3f", color: "#fff" }} className="btn  mr-1 mb-2" onClick={() => check_Validation_Error()} >Save</button>
                <button type="button" style={{ border: " 1px solid#001f3f", color: "#001f3f" }} data-dismiss="modal" onClick={() => { resetOfficers(); setshowModal(false) }} className="btn  pl-2 mb-2">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>


  );
};



