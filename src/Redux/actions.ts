import { SAVE_STATES } from "./types";


interface SaveStatesAction {
    type: typeof SAVE_STATES;
    payload: any; 
}


export const saveStates = (data : any) : SaveStatesAction => ({
    type: SAVE_STATES,
    payload: data
})

