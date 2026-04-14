import {
  ACTION_UPDATE_HERO_STATE,
  ACTION_SET_NPCS,
  ACTION_RECORD_ENTITY_DAMAGE,
  ACTION_UPDATE_NPC_STATE,
  SUS_LEVEL
} from '../CONSTANTS';

const initialEntityState = {
  heroState: {
    pos: {
      x: 0,
      y: 0,
    },
    damageTaken: 0,
    hitPoints: 100,
    alive: true
  },
  npcStates: [],
  susList: [
    {
      id: "hero",
      susLevel: SUS_LEVEL.FOE,
      pos: {
        x: 0,
        y: 0
      }
    }
  ]
}

const damagedEntity = (entity, damage) => {
  if (entity.damageTaken + damage >= entity.hitPoints) {

    return {
      ...entity,
      damageTaken: entity.damageTaken + damage,
      alive: false
    }
  }

  return {
    ...entity,
    damageTaken: entity.damageTaken + damage
  }
}

export default function gameReducer(state = initialEntityState, action) {
  switch (action.type) {
    case ACTION_UPDATE_HERO_STATE :
      const updateSusList = state.susList.map(sus => {
        if(sus.id === 'hero' && action.payload.pos) {
          return {
            ...sus,
            pos: action.payload.pos
          }
        } else {
          return sus;
        }
      });
      return {
        ...state,
        heroState: {
          ...state.heroState,
          ...action.payload 
        },
        susList: updateSusList
      }

    case ACTION_SET_NPCS :
      return { ...state, npcStates: action.payload}

    case ACTION_RECORD_ENTITY_DAMAGE :
      if (action.payload.victimId === "hero") {
        return { ...state, heroState: damagedEntity(state.heroState, action.payload.damage)}
      } else {
        const susListAdditions = [];
        const newNpcStates = state.npcStates.map(npc => {
          if(npc.id === action.payload.victimId) {
            const damagedNpc = damagedEntity(npc, action.payload.damage);
            if (!damagedNpc.alive) susListAdditions.push({
              ...damagedNpc,
              susLevel: SUS_LEVEL.ANOMALY
            });
            return damagedNpc;
          } else {
            return npc;
          }
        })
        return { ...state, npcStates: newNpcStates, susList: [...state.susList, ...susListAdditions] }
      }

    case ACTION_UPDATE_NPC_STATE :
      const updateNpcState = state.npcStates.map(npc => {
        if(npc.id === action.payload.id) {
          return {
            ...npc,
            ...action.payload
          }
        } else {
          return npc;
        }
      });
      return { ...state, npcStates: updateNpcState };

    default:
      return state
  }
}