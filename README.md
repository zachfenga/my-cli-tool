# my-cli-tool

一个纯静态前端的 C++ 在线刷题网站，内置编程题、在线代码编辑器与参考解。

## 在线访问

开启 GitHub Pages 后，通过仓库 Settings → Pages 选择 `main` 根目录即可访问；也可以直接在本地打开 `index.html`。

## 本地运行

直接双击 `index.html`，或启动一个静态服务器：

```bash
# 任选其一
python -m http.server 8000
npx serve .
```

然后访问 http://localhost:8000

## 目录结构

```
├── index.html        # 网站主页面
├── css/style.css     # 样式
├── js/questions.js   # 题库数据（编程题 + 参考解）
├── js/app.js         # 页面逻辑与编辑器
├── src/main.cpp      # 本地 C++ CLI 骨架（保留）
└── CMakeLists.txt
```

## 说明

- 当前为纯静态环境，浏览器内**不提供 C++ 编译运行**，提交后不会自动评测代码，仅保存代码与进度到本地浏览器（localStorage）。
- 每题提供题目描述、输入输出、示例、提示、初始代码与参考解，可对照练习。
- 如需真正的在线判题（编译运行 + 测试用例），需要后端沙箱（Docker 隔离编译）配合，属于后续扩展。
