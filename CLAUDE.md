# test1 — Johnny 自我介紹網頁

冷色系韓風設計的自我介紹網頁（`index.html`），並附**訪客留言板**。

## 架構
- **後端**：`server.js` — Node.js + Express，提供靜態頁面與 `/api/messages`（GET 列出 / POST 新增）。
- **資料庫**：SQLite（Node 24 內建 `node:sqlite`，無原生依賴），DB 檔位於 `/data/guestbook.db`。
- **持久化**：Zeabur 服務掛載了名為 `guestbook-data` 的 volume 於 `/data`，資料可跨重啟/重新部署存活（已驗證）。
- 本機開發：`npm install` 後 `npm start`，DB 落在 `./data/`（可用環境變數 `DATA_DIR` 覆寫）。

## GitHub
- Repo: https://github.com/tcbslc-ship-it/test1 (public)

## Zeabur Deployment
- Project ID: 6a606ab9536b84a1337ce056
- Service ID: 6a606ae3536b84a1337ce05d
- Environment ID: 6a606ab9b0b7a4abeb4e6e74
- Server (region): server-6a6068a4e4da67d3b2f7b8ac (Linode Tokyo 1C/2GB)
- Public URL: https://johnny-intro.zeabur.app

### 重新部署（更新程式碼後）
務必帶上 `--service-id`，否則會建立重複服務。volume 上的留言資料不受重新部署影響：

```
npx zeabur@latest deploy --project-id 6a606ab9536b84a1337ce056 --service-id 6a606ae3536b84a1337ce05d --json
```

> 註：本機 npx 對 zeabur binary 曾出現快取/防毒攔截問題。若 `npx zeabur` 無法執行，清除 `%LocalAppData%\npm-cache\_npx` 下的 zeabur 快取後重試。服務/部署狀態也可直接打 Zeabur GraphQL API（`https://api.zeabur.com/graphql`，Bearer token 於 `~/.config/zeabur/cli.yaml`）。
