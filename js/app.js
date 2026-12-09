let cm = null;
let currentId = null;
let progress = loadProgress();

const $ = (id) => document.getElementById(id);

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("mycli_progress")) || {};
  } catch (e) {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem("mycli_progress", JSON.stringify(progress));
}

function renderList() {
  const ul = $("question-list");
  ul.innerHTML = "";
  QUESTIONS.forEach((q) => {
    const li = document.createElement("li");
    li.dataset.id = q.id;
    const p = progress[q.id];
    li.className = q.id === currentId ? "active" : "";
    li.innerHTML =
      '<div class="q-title"><span class="status-dot ' + (p && p.attempted ? "done" : "") + '"></span>' +
      q.id + ". " + q.title + "</div>" +
      '<div class="q-meta"><span class="badge ' + q.difficulty + '">' + q.difficulty + "</span>" +
      (p && p.attempted ? "已尝试" : "未开始") + "</div>";
    li.onclick = () => selectQuestion(q.id);
    ul.appendChild(li);
  });
}

function selectQuestion(id) {
  currentId = id;
  const q = QUESTIONS.find((x) => x.id === id);
  $("problem").innerHTML =
    "<h2>" + q.id + ". " + q.title + "</h2>" +
    '<div class="q-meta"><span class="badge ' + q.difficulty + '">' + q.difficulty + "</span></div>" +
    '<div class="block desc"><strong>题目描述：</strong>' + q.description + "</div>" +
    '<div class="block"><strong>输入：</strong>' + q.input + "</div>" +
    '<div class="block"><strong>输出：</strong>' + q.output + "</div>" +
    '<div class="block"><strong>示例：</strong>' +
      q.examples.map((e) => '<div class="example">输入：' + e.input + "<br>输出：" + e.output + "</div>").join("<hr>") +
    "</div>" +
    '<div class="block muted">提示：' + q.hint + "</div>";

  const saved = progress[id] && progress[id].code;
  cm.setValue(saved != null ? saved : q.starterCode);
  $("ref-panel").hidden = true;
  const fb = $("feedback");
  fb.className = "";
  fb.textContent = "";
  renderList();
}

function initEditor() {
  cm = CodeMirror.fromTextArea($("editor"), {
    mode: "text/x-c++src",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    theme: "default"
  });
}

function submit() {
  const code = cm.getValue();
  const fb = $("feedback");
  if (!code.trim()) {
    fb.className = "warn";
    fb.textContent = "请先编写代码再提交。";
    return;
  }
  progress[currentId] = { code: code, attempted: true };
  saveProgress();
  fb.className = "ok";
  fb.innerHTML =
    "已记录本次代码（保存于本地浏览器）。<br>注意：当前为纯静态环境，浏览器不提供 C++ 编译运行，无法自动评测；请对照下方参考解与示例验证思路。";
  renderList();
}

function showReference() {
  const q = QUESTIONS.find((x) => x.id === currentId);
  const ref = $("ref-panel");
  ref.hidden = !ref.hidden;
  $("ref-code").textContent = q.referenceCode;
}

function resetCode() {
  const q = QUESTIONS.find((x) => x.id === currentId);
  cm.setValue(q.starterCode);
  delete progress[currentId];
  saveProgress();
  renderList();
}

$("btn-submit").onclick = submit;
$("btn-ref").onclick = showReference;
$("btn-reset").onclick = resetCode;

initEditor();
selectQuestion(QUESTIONS[0].id);
