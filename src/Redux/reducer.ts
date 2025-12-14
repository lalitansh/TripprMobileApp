import * as Actions from './types';

interface State {
    states: any[];
}

interface Action {
    type: string;
    payload: any;
}


const initialState: State = {
    states: [],
}

const Reducer = (state: State = initialState, action: Action): State => {
    switch (action.type) {
        case Actions.SAVE_STATES:
            return {
                ...state,
                states: action.payload
            }

        default:
            return state;
    }
}

export default Reducer;