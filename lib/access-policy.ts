export type AdminRole='owner'|'admin'|'editor';
export const roleAllowed=(role:AdminRole,allowed:AdminRole[])=>allowed.includes(role);
export const mayPublish=(role:AdminRole)=>role==='owner'||role==='admin';
