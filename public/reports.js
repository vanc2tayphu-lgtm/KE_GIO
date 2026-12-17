const schoolHeaders=['STT','Mã GV','Họ và tên','Môn / nhiệm vụ','Thực dạy','ĐM còn lại','Thừa','Thiếu','Trạng thái'];
const reportNumber=n=>typeof n==='number'?n.toLocaleString('vi-VN',{maximumFractionDigits:4}):n??'—';
const reportRound=n=>Math.round(n*10000)/10000;
function setupSchoolReports(read){
  const $=id=>document.getElementById(id);
  const dialog=$('schoolReport'),month=$('reportMonth'),week=$('weekFilter');
  let report,version=0,pdfUrl,pdfBlob,pdfReady;
  const pdfButtons=[$('reportPreview'),$('reportPdf')];
  function enablePdf(enabled){pdfButtons.forEach(btn=>btn.disabled=!enabled);}
  function hidePreview(){
    $('pdfPanel').hidden=true;
    $('statsOutput').hidden=false;
    $('reportPreview').textContent='Xem trước';
    $('pdfFrame').removeAttribute('src');
  }
  function clear(){
    version++;
    hidePreview();
    if(pdfUrl) URL.revokeObjectURL(pdfUrl);
    pdfUrl=pdfBlob=report=null;
    $('pdfOpen').removeAttribute('href');
    $('statsOutput').replaceChildren();
    enablePdf(false);
    $('reportExcel').disabled=true;
  }
  async function fetchAll(path){
    const result=[];
    for(;;){
      const page=await read(path+'&limit=500&offset='+result.length);
      result.push(...page);
      if(page.length<500)return result;
    }
  }
  async function refresh(){
    clear();
    const current=version,m=month.value,start=week.value;
    $('reportInfo').textContent='Đang tải số liệu toàn trường…';
    try{
      const [people,records]=await Promise.all([
        fetchAll('teachers?select=code,name,subject,login_code,user_id&order=name,code'),
        fetchAll('weekly?month=eq.'+m+(start?'&starts=eq.'+start:'')+'&order=teacher,starts')
      ]);
      if(current!==version)return;
      report=schoolSnapshot(people,records,weeksForMonth(m),m,start);
      renderSchoolReport($('statsOutput'),report);
      $('reportInfo').textContent=report.period+'  ·  Cập nhật lúc '+report.time;
      enablePdf(true);
      $('reportExcel').disabled=false;
    }catch(err){if(current===version)$('reportInfo').textContent='Không tải được báo cáo. '+err.message;}
  }
  function selectMonth(){
    week.replaceChildren(new Option('Cả tháng',''),...weeksForMonth(month.value).filter(w=>w.n).map(w=>
      new Option('Tuần '+w.n+' · '+formatShortDate(w.start)+' – '+formatShortDate(w.end),w.start)));
    return refresh();
  }
  function script(src){
    return new Promise((resolve,reject)=>{
      const element=document.createElement('script');
      element.src=src;
      element.onload=resolve;
      element.onerror=()=>reject(Error('Không tải được thư viện PDF. Kiểm tra kết nối rồi thử lại.'));
      document.head.append(element);
    });
  }
  async function pdf(preview){
    if(!report)return;
    if(preview && !$('pdfPanel').hidden){hidePreview();return;}
    const current=version, snapshot=report;
    enablePdf(false);
    try{
      if(!pdfBlob){
        $('reportInfo').textContent='Đang tạo bản PDF khổ A4…';
        pdfReady??=script('pdfmake.min.js').then(()=>script('vfs_fonts.js')).catch(err=>{pdfReady=null;throw err;});
        await pdfReady;
        if(current!==version)return;
        const blob=await new Promise((resolve,reject)=>{
          const timer=setTimeout(()=>reject(Error('Quá thời gian tạo PDF. Hãy thử lại.')),30000);
          window.pdfMake.createPdf(reportPdfDefinition(snapshot)).getBlob(file=>{clearTimeout(timer);resolve(file);});
        });
        if(current!==version)return;
        pdfBlob=blob;
        pdfUrl=URL.createObjectURL(blob);
      }
      $('reportInfo').textContent=snapshot.period+'  ·  Cập nhật lúc '+snapshot.time;
      if(!preview){downloadBlob(pdfBlob,snapshot.filename+'.pdf');return;}
      $('pdfFrame').src=pdfUrl+'#view=FitH';
      $('pdfOpen').href=pdfUrl;
      $('pdfPanel').hidden=false;
      $('statsOutput').hidden=true;
      $('reportPreview').textContent='Về tổng quan';
    }catch(err){if(current===version)$('reportInfo').textContent=err.message;}
    finally{if(current===version)enablePdf(true);}
  }
  $('statsBtn').onclick=()=>{
    month.replaceChildren(...summaryMonths().map(m=>new Option('Tháng '+m.slice(5)+'/'+m.slice(0,4),m)));
    month.value=state.month;
    dialog.showModal();
    return selectMonth();
  };
  month.onchange=selectMonth;
  week.onchange=refresh;
  $('reportRefresh').onclick=refresh;
  $('reportClose').onclick=()=>dialog.close();
  dialog.onclose=clear;
  $('reportExcel').onclick=()=>{if(report)downloadBlob(reportExcelBlob(report),report.filename+'.xlsx');};
  $('reportPreview').onclick=()=>pdf(true);
  $('reportPdf').onclick=()=>pdf(false);
}
const reportSum=(rows,key)=>reportRound(rows.reduce((n,r)=>n+Number(r[key]||0),0));
function schoolSnapshot(people,records,weeks,month,start){
  const selected=weeks.filter(w=>w.n && (!start || w.start===start));
  const dates=new Set(selected.map(w=>w.start));
  const entries=records.filter(r=>r.month===month && dates.has(r.starts));
  const directory=people.filter(p=>p.code!=='Admin' && (p.user_id || entries.some(r=>r.teacher===p.code)));
  const rows=directory.map((person,i)=>{
    const matches=entries.filter(r=>r.teacher===person.code);
    const head=[i+1,person.login_code||person.code,person.name,person.subject||''];
    if(!matches.length)return [...head,null,null,null,null,'Chưa lưu'];
    const actual=reportSum(matches,'actual'), required=reportSum(matches,'required');
    const delta=reportRound(actual-required);
    const status=matches.some(r=>r.status==='teaching')?'Đã kê':matches.every(r=>r.status==='holiday')?'Nghỉ':'Không kê';
    return [...head,actual,required,Math.max(delta,0),Math.max(-delta,0),status];
  });
  const saved=rows.filter(r=>r[4]!==null).length;
  const total=['','','TỔNG CỘNG','',...[4,5,6,7].map(i=>reportSum(rows,i)),saved+'/'+rows.length+' đã lưu'];
  const codes=new Set(directory.map(p=>p.code));
  const weekly=selected.map(w=>{
    const parts=entries.filter(r=>r.starts===w.start && codes.has(r.teacher));
    return {label:'Tuần '+w.n,range:formatShortDate(w.start)+' – '+formatShortDate(w.end),actual:reportSum(parts,'actual'),saved:parts.length};
  });
  const period=start?weekly[0].label+'  ·  '+weekly[0].range+'  ·  '+monthLabel(month):'Tháng '+month.slice(5)+'/'+month.slice(0,4);
  const filename='Ke-gio-toan-truong-'+month+(start?'-tuan-'+selected[0].n:'');
  const time=new Date().toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});
  const note='Đơn vị tính là tiết. Chỉ cộng các bảng đã lưu. Thừa và thiếu được tính riêng cho từng giáo viên trong kỳ.';
  return {period,filename,time,note,weekly,rows,total,saved};
}

function renderSchoolReport(root,report){
  const {total,weekly,rows,saved,note}=report;
  const add=(parent,tag,value,cls)=>{
    const node=document.createElement(tag);
    if(value!=null)node.textContent=value;
    if(cls)node.className=cls;
    parent.append(node);
    return node;
  };
  root.replaceChildren();
  const cards=add(root,'div',null,'schoolCards');
  for(const [label,value] of [['Tiết thực dạy',total[4]],['Định mức còn lại',total[5]],['Tiết thừa',total[6]],['Tiết thiếu',total[7]],['Đã lưu',saved+'/'+rows.length]]){
    const box=add(cards,'div');
    add(box,'span',label);
    add(box,'strong',reportNumber(value));
  }
  if(!saved)add(root,'p','Chưa có bảng kê được lưu trong kỳ này.','noRecords');
  if(weekly.length>1){
    const chart=add(root,'section',null,'schoolChart');
    add(chart,'h3','Tiết thực dạy theo tuần');
    const max=Math.max(1,...weekly.map(w=>w.actual));
    for(const w of weekly){
      const line=add(chart,'div');
      add(line,'b',w.label);
      add(line,'small',w.range);
      const bar=add(line,'span');
      add(bar,'i').style.width=(100*w.actual/max)+'%';
      add(line,'strong',w.saved?reportNumber(w.actual):'—');
    }
  }
  add(root,'p',note,'schoolNote');
  const table=add(add(root,'div',null,'schoolDetails'),'table');
  const row=(parent,values,tag)=>{
    const tr=add(parent,'tr');
    values.forEach((v,i)=>add(tr,tag,reportNumber(v),i===8 && v==='Chưa lưu'?'missing':''));
  };
  row(table.createTHead(),schoolHeaders,'th');
  const body=table.createTBody();
  rows.forEach(r=>row(body,r,'td'));
  row(table.createTFoot(),total,'td');
}

function reportPdfDefinition(report){
  const {period,rows,total,time,note,weekly}=report;
  const line=(values,kind,i)=>values.map((v,j)=>({
    text:reportNumber(v),alignment:j===2||j===3?'left':j===0||j===1||j===8?'center':'right',
    bold:kind!=='body',color:kind==='head'?'white':'#142d46',
    fillColor:kind==='head'?'#163454':kind==='sum'?'#d7efe9':i%2?'#f0f5f9':'white',
    margin:[0,3,0,3]
  }));
  const tableRows=[line(schoolHeaders,'head'),...rows.map((r,i)=>line(r,'body',i)),line(total,'sum')];
  return {
    pageSize:'A4',pageMargins:[30,80,30,46],
    defaultStyle:{font:'Roboto',fontSize:9},
    info:{title:'Thống kê giờ dạy toàn trường · '+period},
    header:()=>({margin:[30,23,30,0],stack:[
      {columns:[{text:'TRƯỜNG THCS TÂY PHÚ',bold:true},{text:'Năm học 2026–2027',alignment:'right'}],color:'#245371'},
      {text:'BẢNG TỔNG HỢP GIỜ DẠY TOÀN TRƯỜNG',bold:true,fontSize:14,alignment:'center',margin:[0,6,0,2]},
      {text:period+'    •    Đơn vị tính: tiết',alignment:'center'}
    ]}),
    footer:(page,count)=>({columns:[{text:'Cập nhật lúc '+time},{text:'Trang '+page+' / '+count,alignment:'right'}],margin:[30,14,30,0],fontSize:8,color:'#526480'}),
    content:[
      {text:'Thực dạy '+reportNumber(total[4])+'     •     Định mức còn lại '+reportNumber(total[5])+'     •     Thừa '+reportNumber(total[6])+'     •     Thiếu '+reportNumber(total[7])+'     •     '+total[8],bold:true,alignment:'center',margin:[0,4,0,8]},
      ...(weekly.length>1?[{text:weekly.map(w=>w.label+' ('+w.range+'): '+(w.saved?reportNumber(w.actual):'—')).join('     '),alignment:'center',margin:[0,0,0,9],fontSize:8}]:[]),
      {table:{headerRows:1,dontBreakRows:true,widths:[19,40,'*',74,40,47,33,33,54],body:tableRows},
        layout:{hLineWidth:()=>0.4,vLineWidth:()=>0.4,hLineColor:()=>'#bdcbd6',vLineColor:()=>'#bdcbd6',paddingLeft:()=>3,paddingRight:()=>3}},
      {text:note,fontSize:8,margin:[0,8,0,0],color:'#435b70'}
    ]
  };
}

function reportExcelBlob(report){
  const {period,rows,total,time,note,weekly}=report;
  const xmlHeader='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const styles=xmlHeader+'<styleSheet xmlns="'+ns+'">'+
    '<fonts count="3">'+['FF17344F','FFFFFFFF','FF114D53'].map((color,i)=>'<font>'+(i?'<b/>':'')+'<sz val="11"/><color rgb="'+color+'"/><name val="Calibri"/></font>').join('')+'</fonts>'+
    '<fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+
    ['FF163454','FFF0F5F9','FFD7EFE9'].map(c=>'<fill><patternFill patternType="solid"><fgColor rgb="'+c+'"/><bgColor indexed="64"/></patternFill></fill>').join('')+
    '</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'+
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'+
    '<cellXfs count="5">'+[[0,0],[1,2],[0,3],[2,4],[2,0]].map(([font,fill])=>'<xf numFmtId="0" fontId="'+font+'" fillId="'+fill+'" borderId="0" xfId="0" applyAlignment="1" applyFont="1" applyFill="1"><alignment vertical="center" wrapText="1"/></xf>').join('')+
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  const data=[],merges=[];
  function push(values,style,height=22){
    const n=data.length+1;
    if(values.length===1)merges.push('<mergeCell ref="A'+n+':I'+n+'"/>');
    data.push('<row r="'+n+'" ht="'+height+'" customHeight="1">'+values.map((value,i)=>cellXml(colName(i+1)+n,{value,style,type:typeof value==='number'?'n':'s'})).join('')+'</row>');
  }
  push(['THCS TÂY PHÚ   /   TỔNG HỢP GIỜ DẠY TOÀN TRƯỜNG   /   2026–2027'],1,30);
  push([period+'     •     Cập nhật lúc '+time],4);
  push([note],0,30);
  push(schoolHeaders,1,26);
  rows.forEach((r,i)=>push(r,i%2?2:0,Math.max(22,16*Math.ceil(r[2].length/26),16*Math.ceil(r[3].length/17))));
  const last=data.length;
  push(total,3,28);
  if(weekly.length>1){
    push(['TIẾT THỰC DẠY THEO TUẦN'],1);
    weekly.forEach(w=>push(['',w.label,w.range,'Thực dạy',w.saved?w.actual:null,'','','',w.saved+' đã lưu'],2));
  }
  const sheet=xmlHeader+'<worksheet xmlns="'+ns+'"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'+
    '<sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+
    [7,15,32,22,14,16,11,11,18].map((width,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+width+'" customWidth="1"/>').join('')+
    '</cols><sheetData>'+data.join('')+'</sheetData>'+(rows.length?'<autoFilter ref="A4:I'+last+'"/>':'')+
    '<mergeCells count="'+merges.length+'">'+merges.join('')+'</mergeCells><pageMargins left="0.3" right="0.3" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>';
  const book=workbookXml('Thong ke').replace('</workbook>',"<definedNames><definedName name=\"_xlnm.Print_Titles\" localSheetId=\"0\">'Thong ke'!$1:$4</definedName></definedNames></workbook>");
  return new Blob([zipFiles({'[Content_Types].xml':contentTypesXml(),'_rels/.rels':rootRelsXml(),'xl/workbook.xml':book,
    'xl/_rels/workbook.xml.rels':workbookRelsXml(),'xl/styles.xml':styles,'xl/worksheets/sheet1.xml':sheet})],
    {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
