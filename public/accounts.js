function setupAccounts({api,read,authPassword}) {
  const $=id=>document.getElementById(id);
  const dialog=$('accounts'), form=$('accountEdit');
  const titles={create:'Cấp tài khoản mới',reissue:'Cấp lại tài khoản',reset:'Đặt lại mật khẩu',delete:'Xóa tài khoản'};
  let people=[], action, selected, busy=false;
  const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d');
  function message(text='',error=false){
    $('accountMessage').textContent=text;
    $('accountMessage').style.color=error?'var(--danger)':'var(--success)';
  }
  function edit(kind,person={}){
    action=kind;
    selected=person;
    form.reset();
    message();
    $('directory').hidden=true;
    form.hidden=false;
    $('accountAction').textContent=$('accountSubmit').textContent=titles[kind];
    $('accountSubmit').classList.toggle('danger',kind==='delete');
    for(const [field,key] of [['Code','login_code'],['Name','name'],['Subject','subject']]){
      const input=$('account'+field);
      input.value=person[key]||'';
      input.readOnly=kind!=='create';
    }
    $('accountPasswords').hidden=kind==='delete';
    $('accountDelete').hidden=kind!=='delete';
    $(kind==='create'?'accountCode':kind==='delete'?'accountConfirm':'accountPassword').focus();
  }
  function render(){
    const list=$('accountList');
    list.replaceChildren();
    const term=normalize($('accountSearch').value.trim());
    const visible=people.filter(p=>normalize([p.login_code,p.name,p.subject].join(' ')).includes(term));
    $('accountCount').textContent=visible.length+' / '+people.length+' hồ sơ · '+people.filter(p=>p.user_id).length+' có tài khoản';
    for(const person of visible){
      const row=document.createElement('div'),info=document.createElement('div');
      const name=document.createElement('strong'),meta=document.createElement('small');
      name.textContent=person.name;
      meta.textContent=[person.login_code,person.subject,person.manager?'Quản trị viên':person.user_id?'Đã cấp':'Chưa cấp'].filter(Boolean).join(' · ');
      info.append(name,meta);
      row.append(info);
      if(!person.manager && person.code!=='Admin' && person.login_code){
        for(const kind of person.user_id?['reset','delete']:['reissue']){
          const btn=document.createElement('button');
          btn.className=kind==='delete'?'secondary remove':'secondary';
          btn.textContent=kind==='delete'?'Xóa':titles[kind];
          btn.setAttribute('aria-label',titles[kind]+' '+person.login_code);
          btn.onclick=()=>edit(kind,person);
          row.append(btn);
        }
      }
      list.append(row);
    }
  }
  function back(){
    form.reset();
    form.hidden=true;
    $('directory').hidden=false;
    message();
  }
  async function refresh(success=''){
    back();
    people=[];
    render();
    $('accountNew').disabled=true;
    message(success+' Đang tải danh sách…');
    try{
      people=await read('teachers?select=code,login_code,name,subject,user_id,manager&order=name');
      render();
      message(success);
      $('accountNew').disabled=false;
    }catch(err){message(success+' Không tải được danh sách. Đóng và mở lại để thử lại.',true);}
  }
  $('accountsBtn').hidden=false;
  $('accountsBtn').onclick=()=>{dialog.showModal();$('accountSearch').value='';refresh();};
  $('accountsClose').onclick=()=>dialog.close();
  dialog.onclose=()=>form.reset();
  dialog.oncancel=e=>{if(busy)e.preventDefault();};
  $('accountSearch').oninput=render;
  $('accountCode').oninput=e=>e.target.value=e.target.value.toUpperCase();
  $('accountNew').onclick=()=>edit('create');
  $('accountCancel').onclick=back;
  form.onsubmit=async e=>{
    e.preventDefault();
    if(busy)return;
    const code=$('accountCode').value.trim().toUpperCase();
    const payload={p_action:action,p_login:code,p_expected:selected.user_id||null};
    if(action==='create'){
      payload.p_name=$('accountName').value.trim();
      payload.p_subject=$('accountSubject').value.trim();
      if(!payload.p_name)return message('Nhập tên giáo viên.',true);
    }
    if(action==='delete' && $('accountConfirm').value.trim().toUpperCase()!==selected.login_code)
      return message('Mã xác nhận không khớp.',true);
    busy=true;
    const buttons=[$('accountSubmit'),$('accountCancel'),$('accountsClose')];
    buttons.forEach(b=>b.disabled=true);
    try{
      if(action!=='delete'){
        const password=$('accountPassword').value;
        if(password!==$('accountRepeat').value)throw Error('Hai mật khẩu chưa khớp.');
        payload.p_secret=await authPassword(code,password);
        if(new TextEncoder().encode(payload.p_secret).length>72)throw Error('Mật khẩu quá dài.');
      }
      message('Đang xử lý…');
      const result=await api('/rest/v1/rpc/kg_account',payload);
      if(!result?.ok)throw Error('Chưa xác nhận được kết quả. Kiểm tra lại danh sách.');
      $('accountSearch').value='';
      await refresh(titles[action]+' thành công · '+code+'.');
    }catch(err){message(err.message,true);}
    finally{busy=false;buttons.forEach(b=>b.disabled=false);}
  };
}
