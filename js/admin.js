/**
 * 洛恩工具网 · 管理面板
 * 功能：添加资源 / 新建分类 / 重命名分类 / 改图标 / 删除分类 / 排序分类
 */
(function () {
  'use strict';

  function isLocal() {
    return location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  }

  /* ─── Toast ─────────────────────────────────── */
  let toastTimer;
  function toast(msg, type = 'success') {
    let el = document.getElementById('adminToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'adminToast';
      el.className = 'admin-toast';
      document.body.appendChild(el);
    }
    clearTimeout(toastTimer);
    el.textContent = msg;
    el.className = `admin-toast ${type}`;
    void el.offsetWidth;
    el.classList.add('show');
    toastTimer = setTimeout(() => el.classList.remove('show'), 3500);
  }

  /* ─── 获取分类（从 workResources 全局变量） ─── */
  function getCats() {
    if (typeof workResources === 'undefined') return [];
    return workResources.map(g => ({
      cat: g.cat,
      icon: g.icon,
      count: g.sites ? g.sites.length : 0
    }));
  }

  /* ─── API 请求 ───────────────────────────────── */
  async function api(endpoint, payload) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '操作失败');
    return data;
  }

  /* ─── 图片上传 ───────────────────────────────── */
  async function uploadImage(file) {
    const fd = new FormData();
    fd.append('image', file);
    const res = await fetch('/api/upload-image', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '上传失败');
    return data.path;
  }

  /* ══════════════════════════════════════════════
     常用 Emoji 图标列表（分类管理用）
  ══════════════════════════════════════════════ */
  const EMOJI_LIST = [
    '💬','📊','🎨','🖼️','🧩','🎭','🌈','✏️','⚡','💼',
    '🖥️','🎬','✨','🤖','🔌','🧠','📱','🌐','📦','🔧',
    '🎯','📝','🔍','💡','🚀','⭐','🏆','📌','🗂️','📋',
    '🎪','🌟','💎','🔥','🌊','🌸','🍀','🦋','🎵','🎮',
    '📚','🗃️','🔗','📡','🛠️','⚙️','🧪','🔬','🎩','🏷️'
  ];

  /* ══════════════════════════════════════════════
     构建 Emoji 选择器
  ══════════════════════════════════════════════ */
  function buildEmojiPicker(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    // 移除已有的 picker
    const existingPicker = input.parentElement.querySelector('.emoji-picker');
    if (existingPicker) existingPicker.remove();

    const picker = document.createElement('div');
    picker.className = 'emoji-picker';
    picker.innerHTML = EMOJI_LIST.map(e =>
      `<span class="emoji-item" data-emoji="${e}">${e}</span>`
    ).join('');

    picker.addEventListener('click', e => {
      const item = e.target.closest('.emoji-item');
      if (!item) return;
      input.value = item.dataset.emoji;
      picker.classList.remove('show');
      // 高亮选中
      picker.querySelectorAll('.emoji-item').forEach(el => el.classList.remove('selected'));
      item.classList.add('selected');
    });

    input.parentElement.style.position = 'relative';
    input.parentElement.appendChild(picker);

    input.addEventListener('focus', () => {
      picker.classList.add('show');
      // 高亮当前值
      picker.querySelectorAll('.emoji-item').forEach(el => {
        el.classList.toggle('selected', el.dataset.emoji === input.value);
      });
    });

    document.addEventListener('mousedown', e => {
      if (!picker.contains(e.target) && e.target !== input) {
        picker.classList.remove('show');
      }
    });
  }

  /* ══════════════════════════════════════════════
     构建管理面板 HTML
  ══════════════════════════════════════════════ */
  function buildPanel() {
    const cats = getCats();

    /* 分类管理列表 HTML */
    const catRows = cats.length
      ? cats.map((c, i) => `
        <div class="acm-row" data-cat="${encodeURIComponent(c.cat)}" data-index="${i}" draggable="true">
          <div class="acm-row-drag" title="拖拽排序">
            <svg viewBox="0 0 24 24"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>
          </div>
          <span class="acm-row-icon">${c.icon}</span>
          <span class="acm-row-name">${c.cat}</span>
          <span class="acm-row-count">${c.count}</span>
          <div class="acm-row-actions">
            <button class="acm-edit-btn" title="编辑分类">
              <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              编辑
            </button>
            <button class="acm-del-btn" title="删除分类">
              <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
              删除
            </button>
          </div>
        </div>

        <!-- 内联编辑表单（默认隐藏） -->
        <div class="acm-inline-edit" id="inlineEdit_${i}" style="display:none;">
          <div class="acm-inline-edit-inner">
            <input type="hidden" class="edit-old-cat" value="${c.cat}"/>
            <div class="admin-row" style="margin-bottom:0;">
              <div class="admin-field">
                <label>分类名称 <span class="required">*</span></label>
                <input type="text" class="edit-new-cat" value="${c.cat}" placeholder="分类名称"/>
              </div>
              <div class="admin-field">
                <label>图标（Emoji）</label>
                <div class="emoji-input-wrap">
                  <input type="text" class="edit-new-icon" value="${c.icon}" placeholder="🌐" maxlength="4" readonly/>
                </div>
              </div>
            </div>
            <div class="acm-inline-edit-btns">
              <button class="admin-cancel-btn acm-edit-cancel-btn">取消</button>
              <button class="admin-submit-btn acm-edit-save-btn">
                <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                保存修改
              </button>
            </div>
          </div>
        </div>`).join('')
      : '<div class="acm-empty">暂无分类，请先新建</div>';

    const catOpts = cats.map(c =>
      `<option value="${c.cat}">${c.icon} ${c.cat}</option>`
    ).join('');

    const panel = document.createElement('div');
    panel.id = 'adminOverlay';
    panel.className = 'admin-overlay';
    panel.innerHTML = `
      <div class="admin-modal admin-modal--wide" id="adminModal">

        <!-- Header -->
        <div class="admin-modal-hd">
          <div class="admin-tabs">
            <button class="admin-tab active" data-tab="add">+ 添加资源</button>
            <button class="admin-tab" data-tab="cats">分类管理</button>
          </div>
          <button class="admin-modal-close" id="adminClose">
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <!-- ── Tab: 添加资源 ── -->
        <div class="admin-tab-panel" id="tabAdd">
          <div class="admin-modal-body">

            <div class="admin-row">
              <div class="admin-field">
                <label>网站名称 <span class="required">*</span></label>
                <input type="text" id="aName" placeholder="例：Figma 设计工具" maxlength="60"/>
              </div>
              <div class="admin-field">
                <label>网站链接 <span class="required">*</span></label>
                <input type="url" id="aUrl" placeholder="https://www.example.com"/>
              </div>
            </div>

            <div class="admin-field">
              <label>简介描述</label>
              <textarea id="aDesc" placeholder="一句话介绍这个网站的功能和特点…" maxlength="120"></textarea>
            </div>

            <div class="admin-row">
              <div class="admin-field">
                <label>所属分类 <span class="required">*</span></label>
                <select id="aCat">
                  <option value="">— 选择分类 —</option>
                  ${catOpts}
                  <option value="__new__">＋ 新建分类…</option>
                </select>
              </div>
              <div class="admin-field">
                <label>标签</label>
                <input type="text" id="aTags" placeholder="设计, 免费, AI（用逗号分隔）"/>
              </div>
            </div>

            <!-- 新建分类（隐藏） -->
            <div id="newCatField" style="display:none;">
              <div class="admin-row">
                <div class="admin-field">
                  <label>新分类名称 <span class="required">*</span></label>
                  <input type="text" id="aNewCat" placeholder="例：视频工具"/>
                </div>
                <div class="admin-field">
                  <label>分类图标（Emoji）</label>
                  <div class="emoji-input-wrap">
                    <input type="text" id="aNewCatIcon" placeholder="🎬" maxlength="4" readonly/>
                  </div>
                </div>
              </div>
            </div>

            <!-- 图片上传 -->
            <div class="admin-field">
              <label>网站截图</label>
              <div class="admin-upload-area" id="uploadArea">
                <input type="file" id="aImg" accept="image/*"/>
                <div class="admin-upload-icon">
                  <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
                <div class="admin-upload-text">点击选择图片，或拖拽到此处</div>
                <div class="admin-upload-sub">PNG / JPG / WebP，建议 16:9 比例截图</div>
              </div>
              <div class="admin-upload-progress" id="uploadProgress">
                <div class="admin-upload-progress-fill" id="uploadProgressFill"></div>
              </div>
              <img class="admin-img-preview" id="imgPreview" alt="预览"/>
              <div class="admin-img-path" id="imgPath"></div>
            </div>
          </div>

          <div class="admin-modal-ft">
            <button class="admin-cancel-btn" id="adminCancel">取消</button>
            <button class="admin-submit-btn" id="adminSubmit">
              <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
              保存并更新代码
            </button>
          </div>
        </div>

        <!-- ── Tab: 分类管理 ── -->
        <div class="admin-tab-panel" id="tabCats" style="display:none;">
          <div class="admin-modal-body">

            <!-- 新建分类 -->
            <div class="acm-section-title">新建分类</div>
            <div class="acm-new-cat-form">
              <div class="admin-row" style="margin-bottom:0;">
                <div class="admin-field">
                  <label>分类名称 <span class="required">*</span></label>
                  <input type="text" id="ncName" placeholder="例：视频工具"/>
                </div>
                <div class="admin-field">
                  <label>图标（Emoji）</label>
                  <div class="emoji-input-wrap">
                    <input type="text" id="ncIcon" placeholder="🎬" maxlength="4" readonly/>
                  </div>
                </div>
              </div>
              <div class="acm-new-cat-action">
                <button class="admin-submit-btn" id="ncSubmit">
                  <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  新建分类
                </button>
              </div>
            </div>

            <!-- 现有分类列表 -->
            <div class="acm-section-title">
              现有分类
              <span class="acm-section-hint">可拖拽调整顺序 · 点击编辑修改名称和图标</span>
            </div>
            <div class="acm-list" id="acmList">${catRows}</div>

          </div>
          <div class="admin-modal-ft">
            <span class="admin-modal-ft-hint">修改保存后页面将自动刷新</span>
            <button class="admin-cancel-btn" id="adminCancel2">关闭</button>
          </div>
        </div>

      </div>
    `;
    document.body.appendChild(panel);
  }

  /* ══════════════════════════════════════════════
     绑定所有交互逻辑
  ══════════════════════════════════════════════ */
  function initPanel() {
    const overlay  = document.getElementById('adminOverlay');
    let uploadedImgPath = '';

    /* ── 关闭 ── */
    function closePanel() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      // 关闭所有内联编辑
      document.querySelectorAll('.acm-inline-edit').forEach(el => el.style.display = 'none');
      document.querySelectorAll('.acm-row').forEach(el => el.classList.remove('editing'));
    }
    document.getElementById('adminClose').onclick   = closePanel;
    document.getElementById('adminCancel').onclick  = closePanel;
    document.getElementById('adminCancel2').onclick = closePanel;
    overlay.addEventListener('click', e => { if (e.target === overlay) closePanel(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closePanel();
    });

    /* ── Tab 切换 ── */
    document.querySelectorAll('.admin-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.admin-tab-panel').forEach(p => p.style.display = 'none');
        tab.classList.add('active');
        const id = tab.dataset.tab === 'add' ? 'tabAdd' : 'tabCats';
        document.getElementById(id).style.display = '';
      });
    });

    /* ── 新建分类选项切换 ── */
    document.getElementById('aCat').addEventListener('change', function () {
      document.getElementById('newCatField').style.display = this.value === '__new__' ? '' : 'none';
    });

    /* ── Emoji 选择器初始化 ── */
    buildEmojiPicker('ncIcon');
    buildEmojiPicker('aNewCatIcon');
    // 为每个内联编辑的图标输入框初始化
    document.querySelectorAll('.edit-new-icon').forEach(input => {
      buildEmojiPickerForInput(input);
    });

    /* ── 图片上传 ── */
    const fileInput  = document.getElementById('aImg');
    const preview    = document.getElementById('imgPreview');
    const pathEl     = document.getElementById('imgPath');
    const uploadArea = document.getElementById('uploadArea');
    const prog       = document.getElementById('uploadProgress');
    const progFill   = document.getElementById('uploadProgressFill');

    uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('drag-over'); });
    uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('drag-over'));
    uploadArea.addEventListener('drop', e => {
      e.preventDefault();
      uploadArea.classList.remove('drag-over');
      const f = e.dataTransfer.files[0];
      if (f && f.type.startsWith('image/')) handleFile(f);
    });
    fileInput.addEventListener('change', () => { if (fileInput.files[0]) handleFile(fileInput.files[0]); });

    async function handleFile(file) {
      const reader = new FileReader();
      reader.onload = e => { preview.src = e.target.result; preview.classList.add('show'); };
      reader.readAsDataURL(file);

      pathEl.textContent = '上传中…'; pathEl.className = 'admin-img-path';
      if (!isLocal()) {
        pathEl.textContent = '（未连接本地服务器，图片不会保存）';
        uploadedImgPath = ''; return;
      }
      prog.classList.add('show');
      let pct = 0;
      const ticker = setInterval(() => { pct = Math.min(pct + 15, 85); progFill.style.width = pct + '%'; }, 100);
      try {
        uploadedImgPath = await uploadImage(file);
        clearInterval(ticker); progFill.style.width = '100%';
        setTimeout(() => { prog.classList.remove('show'); progFill.style.width = '0%'; }, 500);
        pathEl.textContent = '✓ ' + uploadedImgPath;
        pathEl.className   = 'admin-img-path ok';
      } catch (e) {
        clearInterval(ticker); prog.classList.remove('show');
        pathEl.textContent = '上传失败：' + e.message;
        uploadedImgPath = '';
      }
    }

    /* ── 提交添加资源 ── */
    document.getElementById('adminSubmit').addEventListener('click', async () => {
      const name = document.getElementById('aName').value.trim();
      const url  = document.getElementById('aUrl').value.trim();
      const desc = document.getElementById('aDesc').value.trim();
      const tags = document.getElementById('aTags').value.trim();
      const catEl = document.getElementById('aCat');
      let cat = catEl.value;
      let icon = '';

      if (cat === '__new__') {
        cat  = document.getElementById('aNewCat').value.trim();
        icon = document.getElementById('aNewCatIcon').value.trim() || '🌐';
        if (!cat) { toast('请填写新分类名称', 'error'); return; }
      }
      if (!name) { toast('请填写网站名称', 'error'); return; }
      if (!url)  { toast('请填写网站链接', 'error'); return; }
      if (!cat)  { toast('请选择分类', 'error'); return; }
      if (!isLocal()) { toast('请先启动本地服务器（node server.js）', 'error'); return; }

      const btn = document.getElementById('adminSubmit');
      btn.disabled = true;
      btn.innerHTML = `<svg viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg> 保存中…`;
      try {
        await api('/api/add-resource', { name, url, desc, cat, tags, img: uploadedImgPath, icon });
        toast('✓ 资源已添加，正在刷新…', 'success');
        closePanel();
        setTimeout(() => location.reload(), 1000);
      } catch (e) {
        toast('❌ ' + e.message, 'error');
        btn.disabled = false;
        btn.innerHTML = `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> 保存并更新代码`;
      }
    });

    /* ── 新建分类 ── */
    document.getElementById('ncSubmit').addEventListener('click', async () => {
      const name = document.getElementById('ncName').value.trim();
      const icon = document.getElementById('ncIcon').value.trim() || '🌐';
      if (!name) { toast('请填写分类名称', 'error'); return; }
      if (!isLocal()) { toast('请先启动本地服务器', 'error'); return; }
      const btn = document.getElementById('ncSubmit');
      btn.disabled = true;
      btn.innerHTML = `<svg viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/></svg> 创建中…`;
      try {
        await api('/api/add-category', { cat: name, icon });
        toast(`✓ 分类"${name}"已创建，正在刷新…`, 'success');
        closePanel();
        setTimeout(() => location.reload(), 1000);
      } catch (e) {
        toast('❌ ' + e.message, 'error');
        btn.disabled = false;
        btn.innerHTML = `<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> 新建分类`;
      }
    });

    /* ── 分类列表：内联编辑 / 删除 ── */
    const acmList = document.getElementById('acmList');

    acmList.addEventListener('click', e => {
      const row    = e.target.closest('.acm-row');
      const editBtn= e.target.closest('.acm-edit-btn');
      const delBtn = e.target.closest('.acm-del-btn');
      if (!row) return;
      const cat = decodeURIComponent(row.dataset.cat);
      const idx = row.dataset.index;

      if (editBtn) {
        e.stopPropagation();
        openInlineEdit(row, idx);
      }
      if (delBtn) {
        e.stopPropagation();
        handleDelete(cat);
      }
    });

    /* ── 内联编辑：打开 ── */
    function openInlineEdit(row, idx) {
      // 先关闭其他所有内联编辑
      document.querySelectorAll('.acm-inline-edit').forEach(el => el.style.display = 'none');
      document.querySelectorAll('.acm-row').forEach(el => el.classList.remove('editing'));

      const editForm = document.getElementById(`inlineEdit_${idx}`);
      if (!editForm) return;

      row.classList.add('editing');
      editForm.style.display = '';

      // 初始化 emoji 选择器
      const iconInput = editForm.querySelector('.edit-new-icon');
      buildEmojiPickerForInput(iconInput);

      // 绑定按钮事件（防止重复绑定，先 clone 再替换）
      const cancelBtn = editForm.querySelector('.acm-edit-cancel-btn');
      const saveBtn   = editForm.querySelector('.acm-edit-save-btn');

      const newCancelBtn = cancelBtn.cloneNode(true);
      const newSaveBtn   = saveBtn.cloneNode(true);
      cancelBtn.replaceWith(newCancelBtn);
      saveBtn.replaceWith(newSaveBtn);

      newCancelBtn.addEventListener('click', () => {
        editForm.style.display = 'none';
        row.classList.remove('editing');
      });

      newSaveBtn.addEventListener('click', async () => {
        const oldCat  = editForm.querySelector('.edit-old-cat').value;
        const newCat  = editForm.querySelector('.edit-new-cat').value.trim();
        const newIcon = editForm.querySelector('.edit-new-icon').value.trim();
        if (!newCat) { toast('分类名称不能为空', 'error'); return; }
        if (!isLocal()) { toast('请先启动本地服务器', 'error'); return; }

        newSaveBtn.disabled = true;
        newSaveBtn.innerHTML = `<svg viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/></svg> 保存中…`;

        try {
          await api('/api/rename-category', { oldCat, newCat, newIcon });
          toast(`✓ 分类已更新，正在刷新…`, 'success');
          closePanel();
          setTimeout(() => location.reload(), 1000);
        } catch (e) {
          toast('❌ ' + e.message, 'error');
          newSaveBtn.disabled = false;
          newSaveBtn.innerHTML = `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> 保存修改`;
        }
      });
    }

    /* ── 删除分类 ── */
    async function handleDelete(cat) {
      if (!isLocal()) { toast('请先启动本地服务器', 'error'); return; }
      if (!window.confirm(`确认删除分类"${cat}"？\n\n⚠️ 该分类下所有网站也将一并删除，此操作不可撤销！`)) return;
      try {
        await api('/api/delete-category', { cat });
        toast(`✓ 分类"${cat}"已删除，正在刷新…`, 'success');
        closePanel();
        setTimeout(() => location.reload(), 1000);
      } catch (e) { toast('❌ ' + e.message, 'error'); }
    }

    /* ── 拖拽排序 ── */
    initDragSort(acmList);
  }

  /* ── 为动态输入框构建 Emoji 选择器 ── */
  function buildEmojiPickerForInput(input) {
    if (!input) return;
    if (input._emojiPickerInited) return;
    input._emojiPickerInited = true;

    const wrap = input.closest('.emoji-input-wrap');
    if (!wrap) return;
    wrap.style.position = 'relative';

    // 移除已有 picker
    const old = wrap.querySelector('.emoji-picker');
    if (old) old.remove();

    const picker = document.createElement('div');
    picker.className = 'emoji-picker';
    picker.innerHTML = EMOJI_LIST.map(e =>
      `<span class="emoji-item" data-emoji="${e}">${e}</span>`
    ).join('');

    picker.addEventListener('mousedown', e => {
      e.preventDefault(); // 防止 input blur
      const item = e.target.closest('.emoji-item');
      if (!item) return;
      input.value = item.dataset.emoji;
      picker.classList.remove('show');
      picker.querySelectorAll('.emoji-item').forEach(el => el.classList.remove('selected'));
      item.classList.add('selected');
    });

    wrap.appendChild(picker);

    input.addEventListener('focus', () => {
      picker.classList.add('show');
      picker.querySelectorAll('.emoji-item').forEach(el => {
        el.classList.toggle('selected', el.dataset.emoji === input.value);
      });
    });

    input.addEventListener('blur', () => {
      setTimeout(() => picker.classList.remove('show'), 150);
    });
  }

  /* ── 拖拽排序初始化 ── */
  function initDragSort(list) {
    let dragRow = null;
    let dragOverRow = null;

    list.addEventListener('dragstart', e => {
      dragRow = e.target.closest('.acm-row');
      if (!dragRow) return;
      setTimeout(() => dragRow.classList.add('dragging'), 0);
      e.dataTransfer.effectAllowed = 'move';
    });

    list.addEventListener('dragend', e => {
      if (dragRow) dragRow.classList.remove('dragging');
      list.querySelectorAll('.acm-row').forEach(r => r.classList.remove('drag-over-top', 'drag-over-bottom'));
      dragRow = null;
      dragOverRow = null;
    });

    list.addEventListener('dragover', e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const target = e.target.closest('.acm-row');
      if (!target || target === dragRow) return;

      list.querySelectorAll('.acm-row').forEach(r => r.classList.remove('drag-over-top', 'drag-over-bottom'));

      const rect = target.getBoundingClientRect();
      const mid  = rect.top + rect.height / 2;
      if (e.clientY < mid) {
        target.classList.add('drag-over-top');
      } else {
        target.classList.add('drag-over-bottom');
      }
      dragOverRow = target;
    });

    list.addEventListener('drop', async e => {
      e.preventDefault();
      if (!dragRow || !dragOverRow || dragRow === dragOverRow) return;

      const rect = dragOverRow.getBoundingClientRect();
      const mid  = rect.top + rect.height / 2;
      const insertBefore = e.clientY < mid;

      // 在 DOM 中移动（含对应的 inline-edit div）
      const dragIdx    = dragRow.dataset.index;
      const inlineEdit = document.getElementById(`inlineEdit_${dragIdx}`);

      if (insertBefore) {
        dragOverRow.parentNode.insertBefore(dragRow, dragOverRow);
        if (inlineEdit) dragOverRow.parentNode.insertBefore(inlineEdit, dragOverRow);
      } else {
        const nextSib = dragOverRow.nextSibling;
        // nextSibling 可能是对应的 inline-edit，跳过
        const realNext = nextSib && nextSib.classList && nextSib.classList.contains('acm-inline-edit')
          ? nextSib.nextSibling : nextSib;
        dragOverRow.parentNode.insertBefore(dragRow, realNext || null);
        if (inlineEdit) dragOverRow.parentNode.insertBefore(inlineEdit, realNext || null);
      }

      list.querySelectorAll('.acm-row').forEach(r => r.classList.remove('drag-over-top', 'drag-over-bottom'));

      // 收集新顺序并调用 API
      if (!isLocal()) { toast('请先启动本地服务器', 'error'); return; }

      const newOrder = [...list.querySelectorAll('.acm-row')].map(r =>
        decodeURIComponent(r.dataset.cat)
      );

      try {
        await api('/api/reorder-categories', { order: newOrder });
        toast('✓ 分类顺序已保存', 'success');
        setTimeout(() => location.reload(), 1000);
      } catch (e) {
        toast('❌ 排序保存失败：' + e.message, 'error');
      }
    });
  }

  /* ══════════════════════════════════════════════
     注入触发按钮
  ══════════════════════════════════════════════ */
  function injectButtons() {
    if (!location.pathname.includes('work.html') && location.pathname !== '/' && !location.pathname.endsWith('/')) {
      // 只在 work.html 中注入
      if (!location.pathname.includes('work')) return;
    }

    const filterBar = document.querySelector('.filter-bar');
    if (!filterBar) return;

    // 「+ 添加资源」按钮
    const addBtn = document.createElement('button');
    addBtn.className = 'add-resource-btn';
    addBtn.innerHTML = `<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> 添加资源`;

    // 「分类管理」按钮
    const catBtn = document.createElement('button');
    catBtn.className = 'add-resource-btn add-resource-btn--outline';
    catBtn.innerHTML = `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> 分类管理`;

    function openPanel(tab) {
      resetAddForm();
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-tab-panel').forEach(p => p.style.display = 'none');
      const tabId = tab === 'add' ? 'tabAdd' : 'tabCats';
      document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
      document.getElementById(tabId).style.display = '';
      document.getElementById('adminOverlay').classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    addBtn.addEventListener('click', () => openPanel('add'));
    catBtn.addEventListener('click', () => openPanel('cats'));

    filterBar.appendChild(catBtn);
    filterBar.appendChild(addBtn);
  }

  function resetAddForm() {
    ['aName','aUrl','aDesc','aTags','aNewCat','aNewCatIcon','ncName','ncIcon'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const catEl = document.getElementById('aCat');
    if (catEl) catEl.value = '';
    const nf = document.getElementById('newCatField');
    if (nf) nf.style.display = 'none';
    const prev = document.getElementById('imgPreview');
    if (prev) { prev.src = ''; prev.classList.remove('show'); }
    const pp = document.getElementById('imgPath');
    if (pp) { pp.textContent = ''; pp.className = 'admin-img-path'; }
    const sb = document.getElementById('adminSubmit');
    if (sb) {
      sb.disabled = false;
      sb.innerHTML = `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> 保存并更新代码`;
    }
    // 关闭所有内联编辑
    document.querySelectorAll('.acm-inline-edit').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.acm-row').forEach(el => el.classList.remove('editing'));
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.filter-bar')) return;
    buildPanel();
    injectButtons();
    initPanel();
    if (!isLocal()) {
      console.warn('[洛恩工具网] 管理功能需要运行 node server.js 后访问 http://localhost:3000/work.html');
    }
  });

})();
