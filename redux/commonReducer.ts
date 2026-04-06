import {
  CLEAR_ALL,
  CLEAR_BUSINESS_FORM_DETAILS,
  SET_BUSINESS_FORM_DETAILS,
  SET_LOGIN,
  SET_USER_DETAILS,
} from "./commonActions";

// Define types for the state and action
interface BusinessFormDetails {
  // Define the structure of businessFormDetails if known
}

interface Action {
  type: string;
  payload?: any; // Adjust the type of payload as necessary
}

const initialState = {
  businessFormDetails: {} as BusinessFormDetails,
  step: 1,
  isLogin: false,
};

const commonReducer = (state = initialState, action: Action = { type: "" }) => {
  // logger.log(action, 'action.type dklcnlkdsc');
  switch (action.type) {
    // case SET_BUSINESS_FORM_DETAILS: {
    //   return {
    //     ...state,
    //     businessFormDetails: {
    //       ...state.businessFormDetails,
    //       ...action.payload,
    //     },
    //     step: 2,
    //   };
    // }
    // case CLEAR_BUSINESS_FORM_DETAILS: {
    //   return {
    //     ...state,
    //     businessFormDetails: {},
    //   };
    // }
    case CLEAR_ALL: {
      return { ...state, checkinDetails: {} };
    }
    case SET_LOGIN: {
      return { ...state, isLogin: action.payload };
    }
    case SET_USER_DETAILS: {
      return { ...state, isLogin: action.payload };
    }
    case SET_BUSINESS_FORM_DETAILS: {
      return {
        ...state,
        businessFormDetails: action.payload,
      };
    }

    default:
      return state;
  }
};

export default commonReducer;
