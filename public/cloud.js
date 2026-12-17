// Supabase REST. The access token lives only in memory.
const cloud = window.KG_CONFIG?.url ? (() => {
  const {url,key} = window.KG_CONFIG;
  let token, me, revision = null, baseline;
  let editing=false;
  function refreshControls(){
    const locked=!editing || revision===null;
    const fields='#assignment,#rankCode,#salaryLevel,#salaryCoeff,#positionAllowance,#weeklyNorm,#weekEndRuleSelect,#weekRows input,#weekRows select,#weekRows textarea,#allowanceList input,#allowanceList button,#addAllowance,#timetableRows input,#timetableRows textarea,#timetableRows select,#principalTitle,#principalName,#teamLeaderName';
    document.querySelectorAll(fields).forEach(input=>{
      input.disabled=locked;
      input.classList.toggle('report-locked',locked);
    });
    el('saveBtn').disabled=locked || el('saveBtn').classList.contains('is-loading');
    el('editBtn').disabled=revision===null || editing;
  }
  const el = id => document.getElementById(id);
  async function api(path, data, method=data?'POST':'GET') {
    const res = await fetch(url + path, {
      method,
      headers: {apikey:key, ...(token ? {Authorization:'Bearer '+token} : {}), 'Content-Type':'application/json'},
      body: data && JSON.stringify(data), signal: AbortSignal.timeout(20000)
    });
    const value = await res.json();
    if (!res.ok && path.startsWith('/auth/v1/token') && [400,401,422].includes(res.status)) throw Error('Mã giáo viên hoặc mật khẩu không đúng.');
    if (!res.ok) throw Error(res.status===401 ? 'Phiên hết hạn. Đăng nhập lại.' : value.message || value.msg || 'Không thể kết nối Supabase');
    return value;
  }
  const read = path => api('/rest/v1/kg_'+path);
  function setup() {
    localStorage.removeItem(loginSessionKey());
    document.querySelector('.workspace').addEventListener('input', event => {
      if (editing && revision!==null && !event.target.closest('#cloudPanel') && event.target!==els.monthSelect) {
        queueMicrotask(()=>{saveCurrentRecord(); notice('Bản nháp trên máy · Nhấn Lưu để cập nhật.');});
      }
    });
    document.querySelector('.login-heading p').textContent='Nhập mã giáo viên và mật khẩu được cấp.';
    document.querySelector('#changePasswordOverlay .login-heading p').textContent='Mật khẩu mới tối thiểu 4 ký tự. Nên chọn mật khẩu riêng, khó đoán.';
    for(const id of ['loginCode','currentPasswordInput','newPasswordInput','confirmPasswordInput']){
      el(id).removeAttribute('maxlength');
      el(id).removeAttribute('inputmode');
      el(id).placeholder='Nhập mật khẩu';
    }
    for(const id of ['loginEmail','loginCode']) el(id).addEventListener('keydown',event=>{
      if(event.key==='Enter' && !event.isComposing) el('loginBtn').click();
    });
    for (const id of ['forgotLoginCodeBtn','leaderSummaryBtn']) el(id).style.display='none';
    el('schoolYearSelect').value='2026-2027';
    el('schoolYearSelect').disabled=true;
    els.teacherName.readOnly=els.subject.readOnly=true;
    setSyncStatus('Supabase · Quên mật khẩu vui lòng liên hệ quản trị viên.');
    el('editBtn').hidden=false;
    el('editBtn').onclick=()=>{
      if(revision===null || editing)return;
      editing=true;
      refreshControls();
      notice('Đang sửa · Nhấn Lưu để cập nhật bảng kê.');
      el('saveBtn').focus({preventScroll:true});
    };
    el('cloudPanel').hidden=false;
    el('reloadCloud').onclick=()=> {
      if(confirm('Tải lại từ máy chủ và thay thế nội dung đang nhập?')) load();
    };
    el('statsBtn').onclick=stats;
    el('weekFilter').onchange=stats;
  }
  // Keep existing credentials unchanged. Short passwords use the same
  // per-account derivation for sign-in, reauthentication and updates.
  async function authPassword(loginCode,password){
    const length=Array.from(password).length;
    if(length<4 || !password.trim()) throw Error('Mật khẩu phải có ít nhất 4 ký tự.');
    if(length>=8) return password;
    const utf8=new TextEncoder();
    const key=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveBits']);
    const salt=utf8.encode('kg:v1:'+url+':'+loginCode.toUpperCase());
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},key,256);
    return 'Kg1!'+btoa(String.fromCharCode(...new Uint8Array(bits)));
  }
  async function authenticate(loginCode,password){
    return api('/auth/v1/token?grant_type=password',{email:loginCode.toLowerCase()+'@kegio.tayphu.invalid',password:await authPassword(loginCode,password)});
  }
  async function changePassword(){
    const button=el('submitChangePasswordBtn');
    if(button.disabled) return;
    button.disabled=true;
    try{
      const old=el('currentPasswordInput').value, next=el('newPasswordInput').value;
      const minimum=me.manager || me.initial ? 10 : 4;
      if(!old || Array.from(next).length<minimum || next===old) throw Error('Nhập mật khẩu hiện tại và mật khẩu khác có ít nhất '+minimum+' ký tự.');
      if(next!==el('confirmPasswordInput').value) throw Error('Hai mật khẩu mới chưa khớp.');
      const session=await authenticate(me.loginCode,old);
      if(session.user.id!==me.user_id) throw Error('Sai tài khoản.');
      token=session.access_token;
      await api('/auth/v1/user',{password:await authPassword(me.loginCode,next),current_password:await authPassword(me.loginCode,old)},'PUT');
      if(me.initial){
        token=null;
        closeChangePasswordModal();
        setSyncStatus('Đã đổi mật khẩu. Hãy đăng nhập lại bằng mật khẩu mới.','success');
        return;
      }
      showChangePasswordStatus('Đã đổi mật khẩu.','success');
    }catch(err){showChangePasswordStatus(err.message,'error');}
    finally{
      for(const id of ['currentPasswordInput','newPasswordInput','confirmPasswordInput']) el(id).value='';
      button.disabled=false;
    }
  }
  async function login() {
    try {
      token=null;
      const code=els.loginEmail.value.trim().toUpperCase();
      if(!/^TP[0-9]{3,8}$/.test(code) || !els.loginCode.value) throw Error('Mã giáo viên hoặc mật khẩu không đúng.');
      const session=await authenticate(code,els.loginCode.value);
      token=session.access_token;
      if(session.user.app_metadata?.kg_enrolled && await api('/rest/v1/rpc/kg_initial',{})){
        me={loginCode:code,user_id:session.user.id,initial:true};
        document.querySelector('#changePasswordOverlay .login-heading p').textContent='Mật khẩu quản lý tối thiểu 10 ký tự.';
        els.loginCode.value='';
        setSyncStatus('Đổi mật khẩu tạm trước khi mở bảng kê.');
        openChangePasswordModal();
        return;
      }
      [me]=await read('teachers?user_id=eq.'+session.user.id);
      const linkedCode=me?.login_code;
      if(!me || linkedCode!==code || me.user_id!==session.user.id) {
        token=null;
        throw Error('Tài khoản chưa liên kết đúng hồ sơ. Vui lòng liên hệ quản trị viên.');
      }
      me.loginCode=code;
      document.querySelector('#changePasswordOverlay .login-heading p').textContent=me.manager
        ? 'Mật khẩu quản lý tối thiểu 10 ký tự.'
        : 'Mật khẩu mới tối thiểu 4 ký tự. Nên chọn mật khẩu riêng, khó đoán.';
      els.loginCode.value='';
      applyLoggedInTeacher({id:'sb-'+session.user.id,teacherCode:me.code,name:me.name,subject:me.subject,email:''});
      updateAdminConfigVisibility(false);
      el('leaderSummaryBtn').style.display=me.manager?'':'none';
      if(me.manager && me.code==='Admin' && code==='TP999') {
        setupAccounts({api,read,authPassword});
      }
      el('statsBtn').hidden=!me.manager;
      el('weekFilter').hidden=!me.manager;
      setLoginOverlayVisible(false);
      await load();
    } catch(err) {setSyncStatus(err.message,'error');}
  }
  function notice(message){
    el('cloudStatus').textContent=message;
    el('reportStatus').textContent=message;
  }
  async function load() {
    const workspace=document.querySelector('.workspace');
    workspace.inert=true;
    revision=null;
    editing=false;
    state.profile={...teachers[0]};
    state.entries=defaultEntries();
    state.allowances=[];
    state.timetable=structuredClone(defaultTimetable);
    setProfileInputs();
    renderAll();
    el('statsOutput').replaceChildren();
    el('weekFilter').replaceChildren(new Option('Cả tháng',''),...weeksForMonth(state.month).filter(w=>w.n).map(w=>new Option('Tuần '+w.n,w.start)));
    notice('Đang tải bảng kê…');
    try {
      const [row]=await read('reports?teacher=eq.'+encodeURIComponent(me.code)+'&month=eq.'+state.month);
      const draft=JSON.parse(localStorage.getItem(storageKey())||'null');
      const keep=draft?.pending && confirm('Có bản nháp trên máy. Mở bản nháp thay cho dữ liệu máy chủ?');
      if(draft?.pending && !keep) localStorage.removeItem(storageKey());
      const body=keep?draft:row?.body;
      revision=keep?draft.baseRevision:(row?.revision||0);
      editing=Boolean(keep || !row);
      state.profile={...teachers[0],...body?.profile,...{name:me.name,subject:me.subject,teacherCode:me.code}};
      state.entries=body?.entries||defaultEntries();
      state.timetable=body?.timetable||structuredClone(defaultTimetable);
      state.allowances=body?.allowances||[];
      if(body?.signers) state.signers=body.signers;
      setProfileInputs(); setSignerInputs(); renderAll();
      syncProfileFromInputs(); syncSignerInputs();
      baseline=keep ? null : JSON.stringify(state);
      notice(keep?'Bản nháp trên máy':row?'Đã lưu · Nhấn Sửa để chỉnh sửa bảng kê.':'Chưa có bảng kê · Nhập số tiết rồi nhấn Lưu.');
    } catch(err) { revision=null; notice(err.message+' · Hãy tải lại trước khi lưu.'); }
    finally {refreshControls();workspace.inert=false;}
  }
  function draft() {
    if(revision===null || !me || !editing) return;
    if(JSON.stringify(state)===baseline) {
      localStorage.removeItem(storageKey());
      return;
    }
    localStorage.setItem(storageKey(),JSON.stringify({...state,pending:true,baseRevision:revision}));
  }
  async function save() {
    if(revision===null) return alert('Cần tải lại dữ liệu trước khi lưu.');
    if(!editing)return;
    const workspace=document.querySelector('.workspace');
    workspace.inert=true;
    try {
      const previous=revision;
      const result=await api('/rest/v1/rpc/kg_save',{p_month:state.month,p_revision:previous,p_body:state});
      if(result!==previous+1)throw Error('Chưa xác nhận được phiên bản mới. Hãy tải lại.');
      revision=result;
      editing=false;
      baseline=JSON.stringify(state);
      localStorage.removeItem(storageKey());
      notice(previous?'Đã cập nhật bảng kê.':'Đã lưu bảng kê.');
    } catch(err) {notice(err.message); alert('Chỉ lưu nháp trên máy. '+err.message);}
    finally {refreshControls();workspace.inert=false;}
  }
  async function summary(all) {
    const filter=all?'':'&teacher=eq.'+encodeURIComponent(me.code);
    const people=await read('teachers?order=name'+(all?'':'&code=eq.'+encodeURIComponent(me.code)));
    const rows=await read('monthly?month=in.('+summaryMonths().join(',')+')'+filter);
    return people.map(p=>({...p,teacherCode:p.code,monthly:Object.fromEntries(rows.filter(r=>r.teacher===p.code).map(r=>[r.month,r]))}));
  }
  async function stats() {
    const month=state.month, week=el('weekFilter').value;
    try {
      const people=await read('teachers?order=name');
      const rows=await read(week?'weekly?starts=eq.'+week:'monthly?month=eq.'+month);
      if(month!==state.month || week!==el('weekFilter').value) return;
      const table=document.createElement('table');
      const add=values=>{const tr=table.insertRow(); values.forEach(v=>tr.insertCell().textContent=v);};
      add(['Giáo viên','Dạy','ĐM','+/−']);
      let actual=0, required=0;
      for(const p of people) {
        const r=rows.find(x=>x.teacher===p.code);
        if(r){actual+=r.actual;required+=r.required;}
        add(r?[p.name,r.actual,r.required,formatNumber(r.actual-r.required)]:[p.name,'Chưa lưu','','']);
      }
      add([rows.length+'/'+people.length+' đã lưu',formatNumber(actual),formatNumber(required),formatNumber(actual-required)]);
      el('statsOutput').replaceChildren(table);
    } catch(err){notice(err.message);}
  }
  return {setup,login,load,save,draft,summary,changePassword,refreshControls};
})() : null;
