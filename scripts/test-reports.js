const {JSDOM}=require('jsdom');
const fs=require('node:fs');
const assert=require('node:assert/strict');
async function test(){
 const w=new JSDOM(fs.readFileSync('public/index.html','utf8'),{url:'https://localhost/',runScripts:'outside-only'}).window;
 Object.assign(w,{TextEncoder,Blob,structuredClone});
 const source=['config','cloud','reports','app'].map(file=>fs.readFileSync('public/'+file+'.js','utf8')).join('\n');
 w.eval(source+'\nwindow.test={schoolSnapshot,reportPdfDefinition,reportExcelBlob,weeksForMonth};');
 const {schoolSnapshot,reportPdfDefinition,reportExcelBlob,weeksForMonth}=w.test;
 const month='2026-09', weeks=weeksForMonth(month);
 const people=Array.from({length:62},(_,i)=>({name:'Nguyễn Thị Hoàng Anh '+(i+1),subject:i%2?'Khoa học tự nhiên':'Ngữ văn',code:'T'+i,login_code:'TP'+(100+i),user_id:'u'+i}));
 people.push({code:'Admin',user_id:'admin'},{code:'gone',user_id:null});
 const records=weeks.flatMap((week,index)=>[
  {teacher:'T0',month,starts:week.start,status:'teaching',actual:index===0?21.5:18,required:19},
  {teacher:'T1',month,starts:week.start,status:'teaching',actual:0,required:19},
  {teacher:'Admin',month,starts:week.start,status:'teaching',actual:99,required:0}
 ]);
 const pdfMake=require('pdfmake/build/pdfmake');
 pdfMake.addVirtualFileSystem(require('pdfmake/build/vfs_fonts'));
 for(const start of ['',weeks[0].start]){
   const report=schoolSnapshot(people,records,weeks,month,start);
   assert.equal(report.rows.length,62);
   assert.equal(report.saved,2);
   assert.equal(report.rows[1][4],0);
   assert.equal(report.rows[2][4],null);
   assert.deepEqual(Array.from(report.total.slice(4,8)),start?[21.5,38,2.5,19]:[75.5,152,0,76.5]);
   const excel=Buffer.from(await reportExcelBlob(report).arrayBuffer());
   const pdf=await new Promise(resolve=>pdfMake.createPdf(reportPdfDefinition(report)).getBuffer(resolve));
   assert.equal(pdf.slice(0,4).toString(),'%PDF');
   assert.equal(excel.slice(0,2).toString(),'PK');
   if(process.argv.includes('--samples')){
     fs.mkdirSync('tmp/reports',{recursive:true});
     const path='tmp/reports/'+(start?'week':'month');
     fs.writeFileSync(path+'.pdf',pdf);
     fs.writeFileSync(path+'.xlsx',excel);
   }
 }
 w.close();
 console.log('Weekly/monthly totals, zero vs missing, XLSX and PDF OK');
}
test().catch(e=>{console.error(e.stack);process.exitCode=1});
