export type Category='Animais'|'Frutas'|'Cores'|'Escola'|'Objetos'|'Cumprimentos'|'Emoções'|'Tecnologia'|'Alfabeto';
export type Mode='home'|'discover'|'memory'|'letters'|'pair'|'library'|'awards'|'access';
export interface Sign {id:string;word:string;category:Category;reference:string;source:string;video?:string;hand:string;orientation:string;location:string;movement:string;expression:string;validation:'referência publicada; revisão local pendente';avatarStatus:'pendente';}
export interface Settings {text:boolean;contrast:boolean;reduce:boolean;presentation:boolean;side:'left'|'right';speed:number;mediated:boolean;remote:boolean;vlibras?:boolean;}
export interface Progress {xp:number;correct:number;streak:number;best:number;phases:Record<string,number>;studied:string[];history:{id:string;date:string}[];}
export interface Media {url:string;kind:'video'|'image';source?:string;reference?:string;}
