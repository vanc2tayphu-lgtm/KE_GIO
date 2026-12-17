const {JSDOM}=require('jsdom');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync('public/'+name,'utf8');
async function test(){
 const dom=new JSDOM(read('index.html'),{url:'https://localhost/',runScripts:'outside-only'});
 const w=dom.window;
 Object.defineProperty(w,'crypto',{value:require('node:crypto').webcrypto});
 w.TextEncoder=TextEncoder;
 const el=id=>w.document.getElementById(id);
 const me={code:'100001',login_code:'TP105',user_id:'abc',manager:true,name:'Test',subject:'Math'};
 let saved,credentials,changed,initial=false;
 Object.assign(w,{structuredClone,confirm:()=>false,KG_CONFIG:{url:'https://example.supabase.co',key:'test'},
 fetch:async(url,req)=>({ok:true,json:async()=>{
 if(url.endsWith('/auth/v1/user')){changed=[req.method,JSON.parse(req.body).password];return {};}
 if(url.includes('/auth/')){credentials=JSON.parse(req.body);return {user:{id:'abc',app_metadata:{kg_enrolled:true}},access_token:'test'};}
 if(url.includes('kg_initial'))return initial;
 if(url.includes('kg_teachers'))return [{...me}];
 if(url.includes('kg_reports'))return saved&&url.endsWith(saved.month)?[{revision:1,body:saved}]:[];
 if(url.includes('kg_save')){saved=JSON.parse(req.body).p_body;return 1;}
 if(url.includes('kg_monthly'))return [{teacher:me.code,month:'2026-09',actual:16,required:19}];
 throw Error(url);
 }}),alert:console.error});
 w.eval(read('accounts.js')+'\n'+read('cloud.js')+'\n'+read('app.js')+'\nwindow.testCloud=cloud;');
 el('loginEmail').value='someone@example.org';
 el('loginCode').value='test-only-123';
 await w.testCloud.login();
 assert.equal(credentials,undefined);
 el('loginEmail').value='TP318';
 await w.testCloud.login();
 assert.match(el('syncStatus').textContent,/liên kết/);
 el('loginEmail').value=' tp105 ';
 initial=true;
 await w.testCloud.login();
 assert.equal(el('changePasswordOverlay').classList.contains('hidden'),false);
 el('currentPasswordInput').value='test-only-123';
 el('newPasswordInput').value=el('confirmPasswordInput').value='test-only-456';
 await w.changePasswordHandler();
 assert.match(el('syncStatus').textContent,/đăng nhập lại/);
 initial=false;
 el('loginCode').value='test-only-123';
 await w.testCloud.login();
 assert.deepEqual(credentials,{email:'tp105@kegio.tayphu.invalid',password:'test-only-123'});
 assert.equal(el('loginCode').value,'');
 assert.match(el('cloudStatus').textContent,/Chưa có/,el('syncStatus').textContent);
 el('currentPasswordInput').value='test-only-123';
 el('newPasswordInput').value=el('confirmPasswordInput').value='test-only-456';
 await w.changePasswordHandler();
 assert.deepEqual(changed,['PUT','test-only-456']);
 me.manager=false;
 el('loginCode').value='test-only-456';
 await w.testCloud.login();
 assert.equal(el('changePasswordOverlay').classList.contains('hidden'),true);
 for(const value of ['123','0123']){
   el('currentPasswordInput').value='test-only-456';
   el('newPasswordInput').value=el('confirmPasswordInput').value=value;
   await w.changePasswordHandler();
   if(value.length===3) assert.equal(changed[1],'test-only-456');
 }
 assert.match(changed[1],/^Kg1!/);
 el('loginCode').value='0123';
 await w.testCloud.login();
 assert.equal(credentials.password,changed[1]);
 el('assignment').value='8B';
 el('saveBtn').click();
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(saved.entries.length,4);
 assert.equal(saved.profile.assignment,'8B');
 el('assignment').value='';
 await w.testCloud.load();
 assert.equal(el('assignment').value,'8B');
 await el('statsBtn').onclick();
 assert.match(el('statsOutput').textContent,/1\/1/);
 const weeks=[];
 for(const option of el('monthSelect').options){
   el('monthSelect').value=option.value;
   el('monthSelect').dispatchEvent(new w.Event('change'));
   await new Promise(resolve=>setImmediate(resolve));
   await w.testCloud.save();
   assert.equal(saved.month,option.value);
   weeks.push(...saved.entries.filter(e=>e.status==='teaching').map(e=>e.start));
 }
 assert.equal(weeks.length,35);
 assert.equal(new Set(weeks).size,35);
 assert(el('accountsBtn').hidden);
 const calls=[];
 const directory=[{code:'Admin',manager:true,login_code:'TP999',name:'Admin',user_id:'a'},
   {...me,name:'Đỗ Văn A'}, {...me,login_code:'TP888',name:'Test B',user_id:null}];
 el('accounts').showModal=()=>{};
 w.setupAccounts({read:async()=>directory,api:async(path,data)=>{calls.push(data);return {ok:true};},authPassword:async()=> 'derived-value'});
 el('accountsBtn').click();
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(el('accountList').querySelectorAll('button').length,3);
 el('accountSearch').value='do van';
 el('accountSearch').oninput();
 assert.equal(el('accountList').children.length,1);
 const submit=()=>el('accountEdit').onsubmit({preventDefault(){}});
 const setPassword=()=>{el('accountPassword').value=el('accountRepeat').value='0123';};
 el('accountList').querySelector('.remove').click();
 el('accountConfirm').value='TP888';
 await submit();
 assert.equal(calls.length,0);
 el('accountConfirm').value='TP105';
 await submit();
 assert.equal(calls[0].p_expected,'abc');
 assert(!('p_secret' in calls[0]));
 el('accountList').querySelector('button').click();
 setPassword();
 await submit();
 el('accountList').querySelector('[aria-label$="TP888"]').click();
 setPassword();
 await submit();
 el('accountNew').click();
 el('accountCode').value='TP1002';
 el('accountName').value='New';
 setPassword();
 await submit();
 assert.deepEqual(calls.map(c=>c.p_action),['delete','reset','reissue','create']);
 assert.equal(calls[3].p_secret,'derived-value');
 assert.equal(el('accountPassword').value,'');
 dom.window.close();
 console.log('DOM: login, save, restore, manager stats OK');
}
test().catch(err=>{console.error(err);process.exitCode=1});
