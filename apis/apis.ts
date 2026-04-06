// export const apiBaseUrl = "https://eduaffair.in/api";
// export const fileBaseUrl = "https://eduaffair.in";
export const apiBaseUrl = "https://darlingdesire.com/api";
export const fileBaseUrl = "https://darlingdesire.com";

export const apiUrls = {
  auth: {
    login: "/AuthApi/login",
    changePassword: "/AuthApi/ChangePassword",
    getOtp: "/AuthApi/getOtp",
    verifyOtp: "/AuthApi/verifyOtp",
    resetPassword: "/AuthApi/resetPassword",
  },
  dashboard: "/DietApi/totalcount",
  designation: {
    addUpdateDesignation: "ScertApi/InsertMasterData",
    getDesignations: "ScertApi/GetPagedData?entityType=designation&",
  },
  subjects: {
    getSubjects: "ScertApi/GetPagedData?entityType=subjects",
    addUpdateSubjects: "ScertApi/InsertMasterData",
  },
  areaOfInterets: {
    getAreaOfInterest: "ScertApi/GetPagedData?entityType=areaofinterest",
    addUpdateAreaOfInterest: "ScertApi/InsertMasterData",
  },
  training: {
    getTrainingList: "ScertApi/GetPagedData?entityType=training",
    addUpdateTraining: "ScertApi/InsertMasterData",
    getDietTrainingList: "/DietApi/getTrainggdata",
    getBatchDetails: "/DietApi/getBatchDetails",
    getAssignedBlockTrainingList: "ScertApi/SelectRequestForScertBlock",
    getDetailsOfBlockTraining: "ScertApi/SelectTrainingRequestDetailForBlock",
    addQuestions: "/DietApi/AddQuestions",
    getMemberListForTraining: "/DietApi/GetTrainingViewById",
    getSubjects: "/ScertApi/GetPagedData",
    getTeachersForTraining: "/DietApi/teacherlistfortraining",
    generateListForTraining: "/DietApi/GenerateListForTraining",
    getTrainingConclusion: "/DietApi/GetTrainingConclusion",
    getGeneratedTeacherList: "/DietApi/TeacherGeneratedList",
    addattendence: "/DietApi/addAttendance",
    getAttendenceList: "/DietApi/getAttendanceList",
    generateLetterForAll: "/DietApi/GenerateLetter",
    getAttendaceList: "/DietApi/getAttendanceReport",
    getTrainingOfDIET: "/ScertApi/training_listbytitle",
    getTrainingMaster: "ScertApi/getTotalTraining",
  },
  department: {
    getDepartmentList: "ScertApi/GetPagedData?entityType=department",
    addUpdateDepartment: "ScertApi/InsertMasterData",
  },
  incharge: {
    getInchargeList: "ScertApi/GetAllIncharge",
    addUpdateIncharge: "ScertApi/InsertIncharge?entityType=admin",
    addUpdateDietIncharge: "ScertApi/InsertIncharge",
  },
  blockRegistration: "ScertApi/InsertBlock",
  masterTrainer: {
    getMasterTrainerList: "ScertApi/GetMasterTrainerList",
    getMasterTrainerListPaged: "ScertApi/getMasterTrainerList",
    profileDetails: "/ScertApi/GetteacherbyId",
  },
  getAllDistricts: "ScertApi/GetAllDistrict",
  dietRegistration: "/ScertApi/DietRegistration",
  getAllDiets: "ScertApi/GetAllDiet",
  trainingManagement: {
    scertTraining: "ScertApi/GetIndividualTraining?",
    dietWiseTraining: "ScertApi/getDietWiseTraining?",
  },
  otherTraining: {
    allMemberList: "ScertApi/GetAllGovernmentEmployee",
    addOrUpdateMember: "/ScertApi/InsertOrUpdateGovtMemberAsync",
    getOthersTraining: "ScertApi/GetOtherTraining",
    createTraining: "ScertApi/InsertOtherTraining",
  },
  notice: {
    getNotices: "ScertApi/selectAllNotice",
  },
  assignBudgets: {
    getAllBudgets: "ScertApi/GetAssignBudget",
    addBudget: "ScertApi/AssignBudgetToDiet",
  },
  reports: {
    getAllTeacherReport: "/ScertApi/Get_allteacherReport",
    getTeacherById: "/ScertApi/GetteacherbyId",
    getScertTrainingReport: "/ScertApi/Training_attendance_Report",
    getInchargeInfo: "/ScertApi/GetAllIncharge",
    getAllDietReport: "/ScertApi/GetAllDiet",
    dietTrainingListReport: "/ScertApi/diet_training_list",
    getdietwiseTraining: "/ScertApi/getDietWiseTraining",
    getDietById: "/ScertApi/all_Diet_details",
    getAllTrainingReport: "/ScertApi/Alltraining_list",
    getMonthlyReport: "/DietApi/Training_Title_Report",
    getExcelAllParticipantReport: "/Export/ExportTeacherReport?format=excel",
    getPdfAllParticipantReport: "/Export/ExportTeacherReport?format=pdf",
    getTeacherTrainingExcel: "/Export/ExportTeacherTrainingReport?format=excel",
    getTeacherTrainingPdf: "/Export/ExportTeacherTrainingReport?format=pdf",
    getScertTrainingEXcel: "/Export/ExportSCERTTrainingReport?format=excel",
    getScertTrainingPdf: "/Export/ExportSCERTTrainingReport?format=pdf",
    getDietTrainingExcel: "/Export/ExportAllDietReport?format=excel",
    getDietTrainingPdf: "/Export/ExportAllDietReport?format=pdf",
    getDietTrainingReportExcel: "/Export/ExportDIETTrainingReport?format=excel",
    getDietTrainingReportPdf: "/Export/ExportDIETTrainingReport?format=pdf",
    getDietAssignedTrainingReportExcel:
      "/Export/ExportDIETAssignedTrainingReport?format=excel",
    getDietAssignedTrainingReportPdf:
      "/Export/ExportDIETAssignedTrainingReport?format=pdf",
    getAllTrainingReportExcel: "/Export/ExportAllTrainingReport?format=excel",
    getAllTrainingReportPdf: "/Export/ExportAllTrainingReport?format=pdf",
    getMonthlyTrainingReportExcel:
      "/Export/ExportMonthlyTrainingReport?format=excel",
    getMonthlyTrainingReportPdf:
      "/Export/ExportMonthlyTrainingReport?format=pdf",
    attendanceReportExcel: "/Export/ExportAttendanceReport?format=excel",
    attendanceReportPdf: "/Export/ExportAttendanceReport?format=pdf",
    getparticipantList: "/ScertApi/View_PreviousTraining_TeacherList",
    filterfinancialReport: "/ScertApi/get-financialyears",
    getAssignBudgetReport: "/ScertApi/GetAssignBudget",
    getexcelBudgetReport:
      "/Export/ExportAssignBudgetReport?format=excel&year=undefined",
    getpdfBudgetReport:
      "/Export/ExportAssignBudgetReport?format=pdf&year=undefined",
    getbsaExcelReport: "/Export/ExportBsaReport?format=excel",
    getbsaPdfReport: "/Export/ExportBsaReport?format=pdf",
    getphysicalReport: "/ScertApi/get-physical-report",
    getAllBlockReportExcel: "/Export/ExportBlockListReport?format=excel",
    getAllBlockReportPdf: "/Export/ExportBlockListReport?format=pdf",
  },

  //DIET APIS
  DIET: {
    dietdashboard: "/DietApi/totalcount",
    trainingManagement: {
      addTraining: "DietApi/InsertTraining",
    },
    teacherManagement: {
      addTraining: "/DietApi/InsertTraining",
    },
    participantRegistration: "/DietApi/InsertTeacher",
    getTeacherReport: "/DietApi/GetTeacherReport",
    requestedTrainingsTeacherForDiet:
      "/DietApi/requestedTrainingsTeacherForDiet",
    dietTrainingRequest: "/DietApi/DietTrainingRequest",
    getTraining: "/DietApi/getTrainggdata",
    getAllTeacherTraining: "/DietApi/GetAllTeacherTraining",
    trainingTitleReport: "/DietApi/Training_Title_Report",
    insertTrainingTitle: "/DietApi/InsertTrainingTitle",
    getindividualTraining: "/ScertApi/GetIndividualTraining",
    viewBudget: "/ScertApi/GetAssignBudget",
    addBudget: "/DietApi/add-training-expense",
    teacherReportData: "/ScertApi/GetPagedData",
    teacherdropdown: "/DietApi/GetTeacherReport",
    updatedetailsbyid: "/ScertApi/GetAllDiet",
    budgetview: "DietApi/view-or-download",
    deleteDiet: "/ScertApi/DeleteDiet",
    blocklist: "/DietApi/blockWiseTraining",
    gettrainingcreate: "/DietApi/GetCreateTrainingViewById",
  },

  //Teacher APIS
  teacherdashboard: "/TeacherApi/GetDashboardCount",
  trainerManagement: {
    upcommingTrainings: "/TeacherApi/GetUpcomingTraining",
    ongoingTrainings: "/TeacherApi/GetOngoingTrainingByTeacherId",
    completedTrainings: "/TeacherApi/GetCompletetrainingByTeacherId",
    allTrainings: "/TeacherApi/teachertraininglist",
  },
  teacherexam: "/TeacherApi/selectQuestionByTrainingId",
  submitexam: "/TeacherApi/SaveAnswers",
  pretestresult: "/TeacherApi/selectPreTestResult",
  posttestresult: "/TeacherApi/selectPostTestResult",
  downloadcertificate: "/TeacherApi/ShowGeneratedLetterForTeacher",
  getfeedback: "/TeacherApi/GetFeedbackForm",
  submitfeedback: "/TeacherApi/InsertBatchFeedback",
  UpdateTeacherDetails: "/DietApi/UpdateTeacher",
  getTeacherDetailsforUpdate: "/DietApi/getTeacherByIdActive",
  DeleteTeacher: "/DietApi/DeleteTeacher",

  //Incharge APIS
  inchargedashboard: "/InchargeApi/totalCount",
  trainingManagementIncharge: {
    trainingList: "/InchargeApi/Trainingreport",
    requesttraingList: "/InchargeApi/TrainingRequestResponse",
    requestedlistdetailspopup:
      "/ScertApi/SelectRequestForScertBydeitandinchargeId",
    DietAssignedTraining: "/InchargeApi/DietAssignedTraining",
    traininglistform: "/ScertApi/GetPagedData?entityType=training",
  },
  getinchargechargenotice: "/InchargeApi/Notice",
  getinchargereports: "/inchargeApi/Trainingreport",
  addtraining: "/InchargeApi/InsertTrainingForDiet",
  addconclusion: "/DietApi/InsertDayWiseTrainingConclusion",
  trainingteacherlist: "/ScertApi/TeacherList_ByTrainingId",
  participantlist: "/ScertApi/View_PreviousTraining_TeacherList",
  getbudgetdetails: "/DietApi/getexpense",
  viewfeedback: "ScertApi/GetFeedback",
  getimgbypathname: "/DietApi/view-or-download",
  updatebatchstatus: "InchargeApi/UpdateBatchStatus",

  // master trainer
  gettotaltraining: "/ScertApi/getTotalTraining",

  getpatranknumber: "ScertApi/getpatrank",
  insertpatrank: "ScertApi/insertpatrank",
  insertNotice: "/ScertApi/InsertNotice",
  UpdateReleaseBudget: "/ScertApi/UpdateReleasedBudget",

  deletDesignation: "/ScertApi/DeleteMasterData",
  deleteSubject: "/ScertApi/DeleteMasterData",
  deleteAreaOfInterest: "/ScertApi/DeleteMasterData",
  deleteDepartment: "/ScertApi/DeleteMasterData",
  deleteIncharge: "/ScertApi/DeleteIncharge",
  deleteDietIncharge: "/ScertApi/DeleteDietIncharge",
  deletetraining: "/ScertApi/DeleteMasterData",
  deleteOtherTraining: "/DietApi/DeleteTraining",

  block: {
    getBlockDashboard: "/DietApi/totalBlockcount",
    getAllBlock: "/ScertApi/Get_allblock",
    deleteBlock: "/ScertApi/DeleteBlock",
    insertBlock: "/ScertApi/InsertBlock",
  },

  bsa: {
    getbsaDashboard: "/DietApi/totalBSAcount",
    getAllBlock: "/DietApi/getBlockList",
    getTeacherRequestForBSA: "/DietApi/getTrainingRequests",
    getAllbsa: "/ScertApi/getallbsa",
    bsaRegistration: "/ScertApi/BsaRegistration",
    deletebsa: "/ScertApi/DeleteBsa",
    getbsareport: "/ScertApi/getallbsa",
    getbsateacherlist: "/BsaApi/GetTeacherListByBatch",
  },

  assigntraingteacher: "/DietApi/SaveTeacherAssignments",
  getdietTrainingRequest: "/ScertApi/get-physical-report",
  gettrainingprogram: "/ScertApi/GetPagedData",
  getBlockProfile: "/ScertApi/Get_BlockById",

  starperformer: "/ScertApi/UpdateStarPerformer",
};
