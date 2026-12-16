/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 后台通用 CRUD 脚本：列表、搜索、分页、新增、编辑、删除
 */

// zbx_config: { api, title, columns:[{key,label,render}], form:[{key,label,type,options}], detailUrl }
function zbx_create_admin(zbx_config) {
  let zbx_page = 1, zbx_kw = '', zbx_editId = null;
  const zbx_size = 8;

  async function zbx_load() {
    const zbx_res = await zbx_request(`/admin/${zbx_config.api}?page=${zbx_page}&size=${zbx_size}&kw=${encodeURIComponent(zbx_kw)}`, { silent: true });
    if (zbx_res.code === 401) { location.href = '../login.html'; return; }
    if (zbx_res.code !== 0) { zbx_toast(zbx_res.msg); return; }
    const zbx_d = zbx_res.data;
    document.getElementById('zbx_tbody').innerHTML = zbx_d.list.map((row) => `
      <tr>
        ${zbx_config.columns.map((col) => `<td>${col.render ? col.render(row) : (row[col.key] ?? '--')}</td>`).join('')}
        <td class="zbx_actions">
          <button class="zbx_btn zbx_btn-sm" onclick="zbx_open_edit(${row.zbx_id})">编辑</button>
          <button class="zbx_btn zbx_btn-sm zbx_btn-danger" onclick="zbx_del(${row.zbx_id})">删除</button>
        </td>
      </tr>`).join('') || `<tr><td colspan="${zbx_config.columns.length + 1}" style="text-align:center;color:#aaa;padding:30px">暂无数据</td></tr>`;
    // 分页
    const zbx_pages = Math.ceil(zbx_d.total / zbx_size) || 1;
    let zbx_html = `<span style="font-size:12px;color:#888">共 ${zbx_d.total} 条</span>`;
    zbx_html += `<button onclick="zbx_go(${Math.max(1, zbx_page - 1)})">上一页</button>`;
    for (let i = 1; i <= zbx_pages; i++) {
      zbx_html += `<button class="${i === zbx_page ? 'zbx_active' : ''}" onclick="zbx_go(${i})">${i}</button>`;
    }
    zbx_html += `<button onclick="zbx_go(${Math.min(zbx_pages, zbx_page + 1)})">下一页</button>`;
    document.getElementById('zbx_pager').innerHTML = zbx_html;
    document.getElementById('zbx_total').textContent = zbx_d.total;
  }

  window.zbx_go = (p) => { zbx_page = p; zbx_load(); };
  window.zbx_search = () => { zbx_kw = document.getElementById('zbx_search_input').value.trim(); zbx_page = 1; zbx_load(); };

  // 新增/编辑模态框
  window.zbx_open_add = () => { zbx_editId = null; document.getElementById('zbx_modal_title').textContent = '新增' + zbx_config.title; zbx_fill_form({}); document.getElementById('zbx_modal').classList.add('zbx_show'); };
  window.zbx_open_edit = async (id) => {
    zbx_editId = id;
    const zbx_res = await zbx_request(`/admin/${zbx_config.api}?page=1&size=1000&kw=`, { silent: true });
    if (zbx_res.code !== 0) return;
    const zbx_row = zbx_res.data.list.find((r) => r.zbx_id === id) || {};
    document.getElementById('zbx_modal_title').textContent = '编辑' + zbx_config.title;
    zbx_fill_form(zbx_row);
    document.getElementById('zbx_modal').classList.add('zbx_show');
  };

  function zbx_fill_form(row) {
    document.getElementById('zbx_form').innerHTML = zbx_config.form.map((f) => {
      if (f.type === 'select') {
        return `<div class="zbx_form-group"><label>${f.label}</label>
          <select class="zbx_form-control" id="zbx_f_${f.key}">
            ${f.options.map((o) => `<option value="${o.v}" ${String(row[f.key]) === String(o.v) ? 'selected' : ''}>${o.t}</option>`).join('')}
          </select></div>`;
      }
      if (f.type === 'textarea') {
        return `<div class="zbx_form-group"><label>${f.label}</label><textarea class="zbx_form-control" id="zbx_f_${f.key}" style="height:70px;padding:8px">${row[f.key] || ''}</textarea></div>`;
      }
      return `<div class="zbx_form-group"><label>${f.label}</label>
        <input class="zbx_form-control" id="zbx_f_${f.key}" type="${f.type || 'text'}" value="${row[f.key] ?? ''}"></div>`;
    }).join('');
  }

  window.zbx_save = async () => {
    const zbx_body = {};
    zbx_config.form.forEach((f) => {
      let v = document.getElementById('zbx_f_' + f.key).value;
      if (['zbx_price','zbx_balance','zbx_float','zbx_sort','zbx_sales','zbx_stock','zbx_views','zbx_likes','zbx_level','zbx_role','zbx_stattrak','zbx_category_id'].includes(f.key)) v = Number(v) || 0;
      zbx_body[f.key] = v;
    });
    const zbx_res = await zbx_request(`/admin/${zbx_config.api}${zbx_editId ? '/' + zbx_editId : ''}`, {
      method: zbx_editId ? 'PUT' : 'POST', body: zbx_body
    });
    if (zbx_res.code === 0) {
      zbx_toast(zbx_editId ? '修改成功' : '新增成功');
      document.getElementById('zbx_modal').classList.remove('zbx_show');
      zbx_load();
    } else zbx_toast(zbx_res.msg);
  };

  window.zbx_del = async (id) => {
    if (!confirm('确认删除该记录？')) return;
    const zbx_res = await zbx_request(`/admin/${zbx_config.api}/${id}`, { method: 'DELETE' });
    if (zbx_res.code === 0) { zbx_toast('删除成功'); zbx_load(); }
    else zbx_toast(zbx_res.msg);
  };

  window.zbx_close_modal = () => document.getElementById('zbx_modal').classList.remove('zbx_show');

  // 搜索框回车
  document.getElementById('zbx_search_input').addEventListener('keydown', (e) => { if (e.key === 'Enter') zbx_search(); });
  // 加载
  if (!zbx_is_login()) location.href = '../login.html';
  else zbx_load();
}
