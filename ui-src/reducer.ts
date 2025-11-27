export type Thronglet = {
  birth: number | null;
  death: number | null;
}

export type State = {
  thronglet: Thronglet;
};

export type Action = 
  | { type: "SET_THRONGLET_BIRTH", birth: number }
  | { type: "SET_THRONGLET_DEATH", death: number }
  | { type: "HYDRATE_STATE", state: State }
  

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_THRONGLET_BIRTH": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        birth: action.birth
      }
    };
    case "SET_THRONGLET_DEATH": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        death: action.death
      }
    };
    case "HYDRATE_STATE": return { 
      ...state,
      ...action.state
    };
    default: return state;
  }
};

export default reducer;