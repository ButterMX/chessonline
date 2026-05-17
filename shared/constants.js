export const ROOM_CODE_LENGTH = 6;
export const ROOM_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const SERVER_EVENTS = {
  CREATE_ROOM: 'create_room',
  JOIN_ROOM: 'join_room',
  RECONNECT: 'reconnect',
  MAKE_MOVE: 'make_move',
  RESIGN: 'resign',
  OFFER_DRAW: 'offer_draw',
  ACCEPT_DRAW: 'accept_draw',
  DECLINE_DRAW: 'decline_draw',
  PLAYER_DISCONNECT: 'player_disconnect',
};

export const CLIENT_EVENTS = {
  ROOM_CREATED: 'room_created',
  ROOM_JOINED: 'room_joined',
  ROOM_FULL: 'room_full',
  ROOM_NOT_FOUND: 'room_not_found',
  GAME_STATE: 'game_state',
  MOVE_MADE: 'move_made',
  MOVE_INVALID: 'move_invalid',
  GAME_OVER: 'game_over',
  OPPONENT_DISCONNECTED: 'opponent_disconnected',
  OPPONENT_RECONNECTED: 'opponent_reconnected',
  DRAW_OFFERED: 'draw_offered',
  DRAW_ACCEPTED: 'draw_accepted',
  DRAW_DECLINED: 'draw_declined',
  ERROR: 'error',
};

export const GAME_STATUS = {
  WAITING: 'waiting',
  PLAYING: 'playing',
  CHECKMATE: 'checkmate',
  STALEMATE: 'stalemate',
  DRAW: 'draw',
  RESIGNED: 'resigned',
  DISCONNECTED: 'disconnected',
};

export const COLORS = {
  WHITE: 'w',
  BLACK: 'b',
};

export const generateRoomCode = () => {
  let code = '';
  for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
    code += ROOM_CODE_CHARS.charAt(Math.floor(Math.random() * ROOM_CODE_CHARS.length));
  }
  return code;
};
