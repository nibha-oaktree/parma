// Only used by the disconnected owner review. Never retain text typed by a guest.
import { resolveChange, type Diary, type Change } from "./booking-calendar";
import { type Quote } from "./stay";

const key = "parma-test-calendar-v1";
export function mockDiary():Diary{
  return JSON.parse(sessionStorage.getItem(key)||'{"nights":[],"requests":[]}');
}
export function simulateRequest(quote:Quote,id:string){
  const record=mockDiary();
  if(record.requests.some(x=>x.id===id))return;
  record.requests.unshift({id,name:"Preview guest",email:"",phone:"",message:"",quote,
    delivery:"mock_accepted",decision:"pending"});
  sessionStorage.setItem(key,JSON.stringify(record));
}
export function simulateChange(ids:string[],command:Change){
  const after=resolveChange(mockDiary(),ids,command);
  sessionStorage.setItem(key,JSON.stringify(after));
  return after;
}
