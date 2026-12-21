/**
 * AI CostBoard — Google Apps Script 私有 Web 应用桥接脚本
 *
 * 使用步骤：
 * 1. 打开 https://script.google.com/ -> 新建项目
 * 2. 将本文件内容完整粘贴到 Code.gs 中
 * 3. 将下方 INDEX_FILE_ID 替换为你 Google Drive 中 index.html 的文件 ID
 *    （打开 Drive 文件链接 https://drive.google.com/file/d/<文件ID>/view）
 * 4. 可选：将 DATA_FILE_ID 替换为 data-template.json 的文件 ID，用于自动同步最新价格
 * 5. 点击右上角「部署」->「新建部署」-> 类型选「Web 应用」
 *    - 执行身份：我
 *    - 谁可以访问：仅限我自己（符合上游个人非商业私有使用条款）
 * 6. 打开生成的 https://script.google.com/macros/s/.../exec 链接即可访问！
 */

const INDEX_FILE_ID = "1RCppwqbOSRNBRlMJlPywzGV4CJ2qjeSj"; // index.html
const DATA_FILE_ID = ""; // 选填：取消注释下方改为 "1B3bphJPoMa0DD9qy7jf3DUTc5CYfPKlt" 可每次加载时从 data-template.json 同步覆盖本地修改

function doGet() {
  var html = DriveApp.getFileById(INDEX_FILE_ID).getBlob().getDataAsString("UTF-8");

  if (DATA_FILE_ID) {
    try {
      var jsonText = DriveApp.getFileById(DATA_FILE_ID).getBlob().getDataAsString("UTF-8");
      JSON.parse(jsonText); // 基础校验
      var safeJson = JSON.stringify(jsonText).replace(/</g, "\\u003c");
      var inject = "<script>try{localStorage.setItem('ai_costboard_state_v1'," + safeJson + ");}catch(e){}<\/script>";
      html = html.replace("</head>", inject + "</head>");
    } catch (err) {
      Logger.log("读取 data-template.json 失败，使用内置数据: " + err);
    }
  }

  return HtmlService.createHtmlOutput(html)
    .setTitle("AI CostBoard — 个人比价工作台")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT)
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}
