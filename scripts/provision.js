// Run locally as an administrator. Never bundle this script with the website.
const fs = require('node:fs');
const url = 'https://uttqgyywczlxplcukayr.supabase.co';
const key = process.env.SUPABASE_SECRET_KEY;
const password = process.env.KG_INITIAL_PASSWORD;
const login = (process.argv[2] || '').trim().toUpperCase();
const seed = fs.readFileSync('public/app.js','utf8').match(/const rawTeacherSeed = \[([\s\S]*?)\];/)[1];
const rows = [...seed.matchAll(/code: "([^"]+)"[^\n]*?loginCode: "(TP\d+)"/g)];
if (rows.length !== 63 || new Set(rows.map(r=>r[2])).size !== rows.length) throw Error('Kiểm tra lại danh sách mã.');
const row = rows.find(r=>r[2]===login);
if (!row) throw Error('Chọn mã giáo viên hợp lệ, ví dụ TP105.');
const code = row[1];
const email = login.toLowerCase()+'@kegio.tayphu.invalid';
async function request(path,method='GET',body) {
  const res=await fetch(url+path,{
    method,redirect:'error',signal:AbortSignal.timeout(20000),
    headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=representation'},
    body:body && JSON.stringify(body)
  });
  if(!res.ok) throw Error('Supabase HTTP '+res.status+' — kiểm tra Authentication và quyền truy cập. Không tự liên kết tài khoản có sẵn.');
  return res.json();
}
async function main(){
  if(process.argv[3]==='--check') return console.log(login,code,email);
  if(!key?.startsWith('sb_secret_') || !password || password.length<8)
    throw Error('Thiếu SUPABASE_SECRET_KEY hoặc KG_INITIAL_PASSWORD tối thiểu 8 ký tự.');
  const path='/rest/v1/kg_teachers?code=eq.'+encodeURIComponent(code)+'&user_id=is.null&manager=eq.false&select=code';
  if((await request(path)).length!==1) throw Error('Hồ sơ không tồn tại, đã liên kết hoặc là quản lý.');
  const user=await request('/auth/v1/admin/users','POST',{email,password,email_confirm:true});
  if(!user.id || user.email!==email) throw Error('Kiểm tra tài khoản vừa tạo trước khi liên kết.');
  console.log('Đã tạo Auth cho',login,'UID',user.id);
  const linked=await request(path,'PATCH',{user_id:user.id});
  if(linked.length!==1 || linked[0].code!==code) throw Error('Chưa liên kết được. Kiểm tra UID vừa tạo.');
  console.log('Đã liên kết hồ sơ',code);
}
main().catch(err=>{console.error(err.message);process.exitCode=1;});
