# test1 — Johnny 自我介紹網頁

靜態單頁網站（`index.html`），冷色系韓風設計。

## GitHub
- Repo: https://github.com/tcbslc-ship-it/test1 (public)

## Zeabur Deployment
- Project ID: 6a606ab9536b84a1337ce056
- Service ID: 6a606ae3536b84a1337ce05d
- Environment ID: 6a606ab9b0b7a4abeb4e6e74
- Server (region): server-6a6068a4e4da67d3b2f7b8ac (Linode Tokyo 1C/2GB)
- Public URL: https://johnny-intro.zeabur.app

### 重新部署（更新程式碼後）
務必帶上 `--service-id`，否則會建立重複服務：

```
npx zeabur@latest deploy --project-id 6a606ab9536b84a1337ce056 --service-id 6a606ae3536b84a1337ce05d --json
```
