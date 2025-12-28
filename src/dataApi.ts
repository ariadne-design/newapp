export interface CompProps{
    data:unknown
}

export interface StateApi {
  name: string;
  age: string;
}

export interface Action {
  type: string;
  payload?: Partial<StateApi>;
}

export type Reducer<T>=(state:T,action:Action)=>T

export interface Store<T>{
    getState:()=>T,
    dispatch:(action:Action)=>void,
    subscribe:(listener:()=>void)=>void
} 