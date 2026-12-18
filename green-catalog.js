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

function productImageUrl(value){
 const raw=String(value??'').trim();if(!raw)return '';
 let u;try{u=new URL(raw)}catch{return ''}
 if(u.protocol!=='https:'||u.username||u.password)return '';
 if(u.hostname==='drive.google.com'){
  const id=u.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)(?:\/|$)/)?.[1]||(['/open','/uc','/thumbnail'].includes(u.pathname)?u.searchParams.get('id'):'');
  if(!id||!(/^[A-Za-z0-9_-]+$/).test(id))return '';
  const direct=new URL('https://drive.google.com/thumbnail');direct.searchParams.set('id',id);direct.searchParams.set('sz','w1200');
  if(u.searchParams.get('resourcekey'))direct.searchParams.set('resourcekey',u.searchParams.get('resourcekey'));
  return direct.href;
 }
 return u.href;
}
function productPhotoMarkup(value,escapedAlt='',extraClass=''){
 const url=productImageUrl(value);if(!url)return '';
 return '<div class="product-photo '+extraClass+'"><img src="'+escapeHtml(url)+'" alt="'+escapedAlt+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentElement.hidden=true"></div>';
}
