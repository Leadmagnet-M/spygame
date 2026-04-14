import {
  GAME_STATE,
  ACTION_TOGGLE_PAUSE,
  ACTION_CHANGE_GAME_STATE,
  ACTION_RESET_GAME_INSTANCE,
  ACTION_SET_SCENERY_BLOCKS,
  ACTION_OBJECTIVE_COMPLETED,
  ACTION_TOGGLE_MODAL,
  MODAL_ID
} from '../CONSTANTS';

const initialGameState = {
  gameState: GAME_STATE.INACTIVE,
  prevGameState: null,
  gameInstance: 0,
  objectiveCompleted: false,
  hudInstructions: '',
  hudMarkers: [],
  sceneryBlocks: [],
  activeModalId: null
}

export default function gameReducer(state = initialGameState, action) {
  switch (action.type) {
    case ACTION_TOGGLE_PAUSE:
      return { ...state,
              prevGameState: state.gameState,
              gameState: state.gameState === GAME_STATE.PAUSED ? GAME_STATE.ACTIVE : GAME_STATE.PAUSED,
              activeModalId: state.gameState === GAME_STATE.PAUSED ? null : MODAL_ID.PAUSE
              }

    case ACTION_CHANGE_GAME_STATE:
      return { ...state, prevGameState: state.gameState, gameState: action.payload }
    
    case ACTION_RESET_GAME_INSTANCE:
      return { ...initialGameState, gameState: state.gameState, hudMarkers: state.hudMarkers, sceneryBlocks: state.sceneryBlocks, gameInstance: state.gameInstance + 1 };

    case ACTION_SET_SCENERY_BLOCKS :
      return { ...state, sceneryBlocks: action.payload }

    case ACTION_OBJECTIVE_COMPLETED :
      return { ...state, objectiveCompleted: action.payload}

    case ACTION_TOGGLE_MODAL :
      return { ...state, gameState: state.gameState === GAME_STATE.ACTIVE ? GAME_STATE.PAUSED : state.gameState, activeModalId: action.payload || null };

    default:
      return state
  }
}