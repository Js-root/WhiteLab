export type ViewMode = 'landing' | 'new-session' | 'board' | 'join-party';

export type SessionType = 'brainstorming' | 'planning' | 'retrospective' | 'design-critique' | 'blank';

export type PrivacyType = 'open' | 'invite-only';

export type CanvasTool = 'select' | 'hand' | 'pen' | 'shape' | 'text' | 'sticky' | 'image';

export interface BoardElement {
  id: string;
  type: 'sticky' | 'shape' | 'text' | 'drawing' | 'image';
  x: number;
  y: number;
  width?: number;
  height?: number;
  title?: string;
  content?: string;
  bgColor?: string;
  textColor?: string;
  rotation?: number;
  shapeType?: 'rectangle' | 'circle' | 'diamond' | 'database';
  pathData?: string; // For pen drawing
  imageUrl?: string;
}

export interface ConnectionLine {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  dashed?: boolean;
}

export interface ActiveUser {
  id: string;
  name: string;
  initials: string;
  color: string;
  avatarBg: string;
  x: number;
  y: number;
  status?: string;
}

export interface SessionData {
  id: string;
  code: string;
  partyName: string;
  sessionType: SessionType;
  privacy: PrivacyType;
  maxMembers: number;
  createdAt: string;
}
