export type Msg = { role: "user" | "assistant"; content: string; image?: string; attachment?: string; sources?: {title:string;url:string}[]; images?: {title:string;url:string;pageUrl?:string;artist?:string;license?:string}[]; blocks?: {type:"text"|"image";text?:string;images?:{title:string;url:string;pageUrl?:string;artist?:string;license?:string}[]}[] };
export type Chat = { id: string; title: string; messages: Msg[]; pinned?: boolean; archived?: boolean };

export const KEY = "4hab-chats";
export const uid = () => typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); });
