const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
function session({fail=false}={}) {
 const routes=[],tokens=[];let cleared=false;
 const user={id:'verified-user',role:'student',email:'student@example.com',full_name:'Verified Student'};
 const react={createContext:()=>({Provider:'provider'}),useState:value=>[value,()=>{}],useEffect:()=>{},useContext:()=>{}};
 const module={exports:{}};
 const requireMock=name=>{
  if(name==='react')return {...react,default:react,__esModule:true};
  if(name==='react/jsx-runtime')return {jsx:(type,props)=>({type,props})};
  if(name==='next/navigation')return {useRouter:()=>({push:path=>routes.push(path)}),usePathname:()=>'/app-v3'};
  if(name==='@/lib/email-link-destination')return {emailLinkDestination:()=>'/dashboard'};
  if(name==='@/lib/api')return {api:{get:async()=>{if(fail)throw new Error('invalid session');return user;}},setAuthToken:token=>tokens.push(token),getAuthToken:()=>null,clearAuthToken:()=>{cleared=true;}};
  throw new Error(name);
 };
 const code=ts.transpileModule(fs.readFileSync('src/context/AuthContext.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
 vm.runInNewContext(code,{require:requireMock,module,exports:module.exports,window:{location:{pathname:'/app-v3',search:''}}});
 return {auth:module.exports.AuthProvider({children:null}).props.value,routes,tokens,user,cleared:()=>cleared};
}
test('mobile token completion supplies verified user without navigating to desktop',async()=>{
 const s=session();let completed;
 await s.auth.signInWithToken('google-session',{onAuthenticated:user=>{completed=user;}});
 assert.equal(completed,s.user);assert.deepEqual(s.routes,[]);assert.deepEqual(s.tokens,['google-session']);
});
test('desktop token completion retains its dashboard destination',async()=>{
 const s=session();await s.auth.signInWithToken('google-session');assert.deepEqual(s.routes,['/dashboard']);
});
test('invalid sessions never complete mobile sign-in',async()=>{
 const s=session({fail:true});let completed=false;
 await assert.rejects(s.auth.signInWithToken('invalid',{onAuthenticated:()=>{completed=true;}}),/invalid session/);
 assert.equal(completed,false);assert.equal(s.cleared(),true);assert.deepEqual(s.routes,[]);
});
test('mobile logout clears session without leaving app',()=>{
 const s=session();s.auth.logout({redirect:false});assert.equal(s.cleared(),true);assert.deepEqual(s.routes,[]);
});
