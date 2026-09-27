import { readingRoom } from './reading-room.js';
import { collectionRooms } from './collection-rooms.js';

export const levels = [readingRoom, ...collectionRooms];
export const initialLevel = levels[0];
