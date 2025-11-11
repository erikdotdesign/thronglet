export type ThrongletState = {
  x: number;
  y: number;
  happiness: number;
  hunger: number;
  cleanliness: number;
}

export type State = {
  thronglet: ThrongletState;
};

export type Action = 
  | { type: "SET_THRONGLET_POSITION", position: { x: number; y: number } }
  | { type: "SET_THRONGLET_HAPPINESS", happiness: number }
  | { type: "SET_THRONGLET_CLEANLINESS", cleanliness: number }
  | { type: "SET_THRONGLET_HUNGER", hunger: number }
  

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_THRONGLET_POSITION": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        ...action.position
      }
    };
    case "SET_THRONGLET_HAPPINESS": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        happiness: action.happiness
      }
    };
    case "SET_THRONGLET_HUNGER": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        hunger: action.hunger
      }
    };
    case "SET_THRONGLET_CLEANLINESS": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        cleanliness: action.cleanliness
      }
    };
    default: return state;
  }
};

export default reducer;