import { GAME_STATE } from './CONSTANTS';

// GAME
export const selectGameState = state => state.game.gameState;
export const selectPrevGameState = state => state.game.prevGameState;
export const selectGameInstance = state => state.game.gameInstance;
export const selectGameStateActive = state => state.game.gameState === GAME_STATE.ACTIVE;
export const selectHeroState = state => state.entity.heroState;
export const selectNpcStates = state => state.entity.npcStates;
export const selectSceneryBlocks = state => state.game.sceneryBlocks;
export const selectSusList = state => state.entity.susList;
export const selectObjectiveCompleted = state => state.game.objectiveCompleted;
export const selectedActiveModalId = state => state.game.activeModalId;