const DRAFT_PREFIX = 'blog_draft_';
const DRAFT_INDEX_KEY = 'blog_draft_index';

// 获取所有草稿ID列表
function getDraftIds() {
  const data = localStorage.getItem(DRAFT_INDEX_KEY);
  return data ? JSON.parse(data) : [];
}

// 更新草稿ID列表
function saveDraftIds(ids) {
  localStorage.setItem(DRAFT_INDEX_KEY, JSON.stringify(ids));
}

// 保存草稿
export function saveDraft(id, data) {
  const ids = getDraftIds();
  if (! ids.includes(id)) {
    ids.push(id);
    saveDraftIds(ids);
  }
  localStorage.setItem(DRAFT_PREFIX + id, JSON.stringify({
    ... data,
    id,
    lastSaved: new Date().toISOString()
  }));
}

// 获取单个草稿
export function getDraft(id) {
  const data = localStorage.getItem(DRAFT_PREFIX + id);
  return data ? JSON.parse(data) : null;
}

// 获取所有草稿
export function getAllDrafts() {
  const ids = getDraftIds();
  return ids
    .map(id => getDraft(id))
    .filter(Boolean)
    .sort((a, b) => new Date(b.lastSaved) - new Date(a.lastSaved));
}

// 删除草稿
export function deleteDraft(id) {
  localStorage.removeItem(DRAFT_PREFIX + id);
  const ids = getDraftIds().filter(rid => rid !== id);
  saveDraftIds(ids);
}

// 清空所有草稿
export function clearAllDrafts() {
  getDraftIds().forEach(id => localStorage.removeItem(DRAFT_PREFIX + id));
  localStorage.removeItem(DRAFT_INDEX_KEY);
}

// 导出所有草稿为JSON
export function exportDrafts() {
  const drafts = getAllDrafts();
  const dataStr = JSON.stringify(drafts, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  
  const exportFileDefaultName = `drafts_${new Date().toISOString().slice(0,10)}.json`;
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
}