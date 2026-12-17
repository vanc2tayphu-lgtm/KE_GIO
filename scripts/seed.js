const fs = require('node:fs');
const source = fs.readFileSync('google-apps-script.gs','utf8');
const rows = JSON.parse(source.match(/const TEACHER_SEED_ROWS = (\[[\s\S]*?\n\]);/)[1].replace(/,\s*\]$/,']'));
const quote = v => "'" + v.replaceAll("'","''") + "'";
const values = rows.map(row => '(' + row.slice(0,3).map(quote).join(',') + ')');
fs.writeFileSync('supabase/seed.private.sql', 'insert into public.kg_teachers(code,name,subject) values\n' +
  values.join(',\n') + '\non conflict(code) do nothing;\n');
console.log(values.length, 'teacher records, no credentials');
