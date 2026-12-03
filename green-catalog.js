const SUPABASE_URL="https://dzgbnpkzyyuujxiifgui.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_6I2Dg-rg-ikRWf0VHKSSwg_zM3dL8Sh";
async function catalogRows(readPage) {
  const rows=[];
  for (let offset=0;;offset+=200) {
    const page=await readPage('green_catalog?select=*&order=id.asc&limit=200&offset='+offset);
    rows.push(...page);
    if(page.length<200)return rows;
  }
}
function escapeHtml(value){
  return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
