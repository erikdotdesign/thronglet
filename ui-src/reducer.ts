export type ThrongletState = {
  x: number;
  y: number;
  mood: number;     // 0–100
  energy: number;   // 0–100
  attention: number; // 0–100
}

export type State = {
  thronglet: ThrongletState;
};

export type Action = 
  | { type: "SET_THRONGLET_POSITION", position: { x: number; y: number } }
  | { type: "SET_THRONGLET_MOOD", mood: number }
  

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_THRONGLET_POSITION": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        ...action.position
      }
    };
    case "SET_THRONGLET_MOOD": return { 
      ...state,
      thronglet: {
        ...state.thronglet,
        mood: action.mood
      }
    };
    default: return state;
  }
};

export default reducer;