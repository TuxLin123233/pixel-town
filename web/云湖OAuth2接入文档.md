# 云湖 OAuth2 接入文档（第一版）

本文面向第三方应用开发者，介绍如何通过云湖账号登录并获取用户 ID、昵称和头像。

## 1. 版本说明

| 版本 | 登录方式 | 状态 |
|---|---|---|
| 第一版 | 在云湖授权网页使用邮箱和密码登录 | 当前版本 |
| 第二版 | 通过云湖 APP 完成授权登录 | 计划支持，接入方式另行发布 |

第一版采用 OAuth2 授权码模式，并强制使用 PKCE S256。本文示例适用于具有后端服务、能够安全保存 `client_secret` 的应用。

用户在云湖授权网页输入邮箱和密码，第三方应用无需收集云湖账号密码。令牌兑换、刷新和用户信息请求由第三方应用后端完成。

## 2. 创建应用并获取凭据

打开 [云湖 OAuth2 授权机器人](https://yhfx.jwznb.com/share?key=2Zfa8aLUIpQw&ts=1773300327)，机器人 ID：`45781752`。

按机器人提示填写应用名称和回调配置，获取：

- `client_id`：应用标识，用于授权请求和令牌请求。
- `client_secret`：应用密钥，仅保存在应用后端，请妥善保存。

**服务端校验的是预先登记的完整回调 URL，不是仅校验域名。** 请确保申请配置最终登记的地址与实际使用的 `redirect_uri` 完全一致。如果机器人界面使用“域名白名单”这一名称，也应确认最终登记的完整回调地址。

回调地址示例：

```text
生产环境：https://your-app.example.com/oauth/callback
本地开发：http://127.0.0.1:9000/callback
```

回调地址规则：

- 协议、主机、端口、路径和查询参数均参与精确匹配，末尾 `/` 的差异也会导致失败。
- 生产地址必须使用 HTTPS；HTTP 仅允许 `127.0.0.1`、`localhost`、`::1` 等本机回环地址。
- 不允许 URL fragment（`#...`）或 URL 中的用户名、密码。
- 完整地址最长 255 字节。
- 授权请求和兑换令牌时使用同一个原始回调地址；回调附带的 `code`、`state` 不应拼入兑换请求的 `redirect_uri`。

本文后续使用 `http://127.0.0.1:9000/callback`，测试前需登记该地址，并在本机提供对应的回调服务。正式接入时替换为已登记的生产地址。

## 3. 接口地址与权限

服务地址：`https://oauth2.jwzhd.com`

| 方法 | 地址 | 用途 |
|---|---|---|
| GET | `/oauth/authorize` | 在浏览器中发起授权 |
| POST | `/oauth/token` | 兑换或刷新令牌 |
| GET | `/api/userinfo` | 获取已授权的用户信息 |
| GET | `/oauth/grants` | 用户登录后查看、撤销已授权应用 |

令牌请求使用 `application/x-www-form-urlencoded`，不使用 JSON 请求体。

| scope | 可获取的字段 |
|---|---|
| `openid` | `user_id` |
| `profile` | `nickname`、`avatar_url` |
| `user_info` | 上述全部字段，兼容权限 |

建议明确请求 `openid profile`，多个权限以空格分隔，放入 URL 时编码为 `openid%20profile`。省略 `scope` 时，当前服务默认使用 `openid profile`。

此处 `openid` 是本服务用于读取用户标识的权限名称。本文描述 OAuth2 接口，不承诺完整的 OpenID Connect 协议或 `id_token` 返回。

## 4. 授权码流程

流程：生成 state 和 PKCE 参数 → 浏览器进入云湖登录及授权页面 → 应用处理回调 → 后端兑换令牌 → 后端获取用户信息。

### 4.1 生成 state 和 PKCE 参数

每次发起授权时，应用后端生成新的随机值：

- `state`：长度 32–128，使用安全随机字符串，并绑定本次浏览器会话。
- `code_verifier`：长度 43–128，只使用字母、数字及 `-`、`.`、`_`、`~`，使用安全随机生成器生成。
- `code_challenge`：对 `code_verifier` 计算 SHA-256，再进行 Base64URL 编码，去掉末尾的 `=`。

```text
code_challenge = BASE64URL(SHA256(code_verifier))
code_challenge_method = S256
```

`state` 和 `code_verifier` 应由后端保存在有时效的会话记录中，并在回调处理后消费。`code_verifier` 不放入授权 URL，也不发送给登录页面。具体算法见 [RFC 7636](https://www.rfc-editor.org/rfc/rfc7636#section-4.1)。

下面的 Python 3 示例可用于本地生成测试参数和授权链接：

```python
import base64
import hashlib
import secrets
from urllib.parse import urlencode

client_id = "YOUR_CLIENT_ID"
redirect_uri = "http://127.0.0.1:9000/callback"
state = secrets.token_urlsafe(32)
code_verifier = secrets.token_urlsafe(32)
code_challenge = base64.urlsafe_b64encode(
    hashlib.sha256(code_verifier.encode("ascii")).digest()
).rstrip(b"=").decode("ascii")

params = {
    "response_type": "code",
    "client_id": client_id,
    "redirect_uri": redirect_uri,
    "scope": "openid profile",
    "state": state,
    "code_challenge": code_challenge,
    "code_challenge_method": "S256",
}

# 本地测试时保存这两项，用于校验回调和兑换令牌。
# 正式应用应保存到后端会话，不打印到生产日志。
print("state:", state)
print("code_verifier:", code_verifier)
print("authorize_url:", "https://oauth2.jwzhd.com/oauth/authorize?" + urlencode(params))
```

不要在回调时重新生成 verifier；兑换时必须使用发起本次授权时保存的原值。

### 4.2 跳转用户授权

将浏览器重定向到上一步生成的 `authorize_url`，其结构如下。占位符必须替换为实际值，各参数需进行 URL 编码：

```text
https://oauth2.jwzhd.com/oauth/authorize?response_type=code&client_id=YOUR_CLIENT_ID&redirect_uri=http%3A%2F%2F127.0.0.1%3A9000%2Fcallback&scope=openid%20profile&state=RANDOM_STATE&code_challenge=PKCE_S256_CHALLENGE&code_challenge_method=S256
```

| 参数 | 必填 | 说明 |
|---|---|---|
| `response_type` | 是 | 固定为 `code` |
| `client_id` | 是 | 申请获得的应用标识 |
| `redirect_uri` | 本文要求显式传入 | 已登记的完整回调地址 |
| `scope` | 否 | 建议为 `openid profile` |
| `state` | 是 | 本次生成的 32–128 长度随机值 |
| `code_challenge` | 是 | S256 生成的 43 字符挑战值 |
| `code_challenge_method` | 是 | 固定为 `S256`，不支持 `plain` |

未登录用户先使用云湖邮箱和密码登录，随后进入授权确认页，查看应用名称、回调域名、当前账号和权限。用户点击“同意授权”后，系统跳转至应用回调地址：

```text
http://127.0.0.1:9000/callback?code=AUTH_CODE&state=ORIGINAL_STATE
```

用户点击“拒绝”时返回：

```text
http://127.0.0.1:9000/callback?error=access_denied&state=ORIGINAL_STATE
```

用户可选择“记住对此应用的授权”。只有用户仍已登录，且账号、应用、回调地址一致、请求权限没有扩大时，才能跳过重复确认。该选项默认不勾选，默认有效期 30 天，实际期限由服务配置决定。

### 4.3 处理授权回调

回调接口应按以下顺序处理：

1. 查找当前浏览器会话对应的待处理授权记录。
2. 校验返回的 `state` 与记录中的值一致；记录不存在或校验失败时终止流程。
3. 检查 `error`；若为 `access_denied`，提示用户已取消授权，不兑换令牌。
4. 无错误时检查 `code` 非空，并取出同一记录保存的 `code_verifier`。
5. 由后端发起兑换请求，并消费本次待处理记录，避免重复处理回调。

授权码只能成功兑换一次，当前代码的有效期为 10 分钟。收到后应立即兑换；过期或已经使用时，需要重新发起授权。

### 4.4 用 code 兑换令牌

以下请求由应用后端发送，替换所有占位符：

```bash
curl -X POST 'https://oauth2.jwzhd.com/oauth/token' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  --data-urlencode 'grant_type=authorization_code' \
  --data-urlencode 'code=AUTH_CODE' \
  --data-urlencode 'redirect_uri=http://127.0.0.1:9000/callback' \
  --data-urlencode 'client_id=YOUR_CLIENT_ID' \
  --data-urlencode 'client_secret=YOUR_CLIENT_SECRET' \
  --data-urlencode 'code_verifier=ORIGINAL_PKCE_VERIFIER'
```

成功返回 HTTP 200，响应结构示例：

```json
{
  "access_token": "ACCESS_TOKEN",
  "token_type": "Bearer",
  "expires_in": 7200,
  "refresh_token": "REFRESH_TOKEN",
  "scope": "openid profile"
}
```

- `access_token`：调用用户信息接口使用的令牌。
- `token_type`：令牌类型，当前为 `Bearer`。
- `expires_in`：access token 的有效秒数，以实际响应为准；当前默认配置为 7200 秒。
- `refresh_token`：刷新令牌，保存在应用后端。
- `scope`：实际授权的权限集合，顺序不影响含义。

`client_secret`、access token、refresh token 不应出现在前端源代码、公开地址或生产日志中。curl 示例用于说明请求格式，请勿将真实凭据写入公开脚本。

### 4.5 获取用户信息并完成应用登录

```bash
curl 'https://oauth2.jwzhd.com/api/userinfo' \
  -H 'Authorization: Bearer ACCESS_TOKEN'
```

请求了 `openid profile` 时，成功返回 HTTP 200：

```json
{
  "user_id": "EXAMPLE_USER_ID",
  "nickname": "示例用户",
  "avatar_url": "https://example.com/avatar.png"
}
```

| 字段 | 类型 | 说明 |
|---|---|---|
| `user_id` | string | 云湖用户 ID，用于关联应用中的用户账号 |
| `nickname` | string | 用户昵称 |
| `avatar_url` | string | 用户头像地址 |

上述用户信息均为示例占位值，不对应真实用户。请求 `profile` 时只返回昵称和头像；请求 `openid` 时只返回用户 ID。JSON 字段顺序不固定。

应用后端获取用户信息后，通过 `user_id` 查找或创建本应用账号，并建立本应用自己的登录会话。不要使用可能变更的昵称或头像作为账号关联标识。

## 5. 刷新令牌

access token 过期时，应用后端可使用 refresh token 获取新的令牌：

```bash
curl -X POST 'https://oauth2.jwzhd.com/oauth/token' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  --data-urlencode 'grant_type=refresh_token' \
  --data-urlencode 'refresh_token=REFRESH_TOKEN' \
  --data-urlencode 'client_id=YOUR_CLIENT_ID' \
  --data-urlencode 'client_secret=YOUR_CLIENT_SECRET'
```

刷新请求不需要 `code`、`redirect_uri` 或 `code_verifier`。不传 `scope` 时沿用原权限；如传入，必须是原权限的子集，不能扩大权限。

成功响应结构与授权码兑换响应相同。刷新成功后，旧 refresh token 和对应的旧 access token 会失效，应原子更新后端保存的令牌及过期时间，后续使用新令牌。对同一个 refresh token 避免并发刷新。

当前配置的 refresh token 默认有效期为 15 天，实际以服务部署配置为准。刷新失败时根据错误处理；令牌过期、失效或授权被撤销时，需要重新发起授权，不应无限重试。

## 6. 常见错误与处理

授权参数不合法时，服务可能直接返回 HTTP 400 和 JSON 错误，不会跳转到应用回调。用户明确拒绝授权时，才通过回调返回 `error=access_denied` 和原始 `state`。

| 场景或错误 | 常见原因 | 处理方式 |
|---|---|---|
| `state must be between 32 and 128 characters` | state 长度不符合要求，或含首尾空白 | 重新生成安全随机 state |
| `invalid authorization request` | 缺少 PKCE、challenge 格式错误、回调不匹配或 response_type 错误 | 检查授权参数和登记配置 |
| `invalid scope` / `invalid_scope` | 使用了不支持的权限，或刷新时扩大权限 | 使用支持的 scope，刷新时保持或缩小权限 |
| `access_denied` | 用户拒绝授权 | 提示取消，允许用户主动重新授权 |
| `invalid_client` | 应用标识或密钥错误 | 检查后端应用凭据 |
| `invalid_grant` | 授权码或刷新令牌无效、过期、已使用或授权被撤销；兑换参数不匹配 | 检查本次请求，必要时重新授权 |
| PKCE 校验错误 | verifier 缺失、格式错误或与 challenge 不对应 | 使用同一次授权保存的原始 verifier |
| userinfo 返回 HTTP 401 | token 缺失、无效、过期或授权被撤销 | 必要时刷新一次；无法恢复时重新授权 |

令牌端点错误响应包含 `error`，可能同时包含 `error_description`；错误文字可能随版本变化。应用应结合 HTTP 状态码、错误字段和当前流程阶段处理，不依赖完整错误文案做判断。

## 7. 用户撤销授权

用户可在浏览器访问 [已授权应用管理页](https://oauth2.jwzhd.com/oauth/grants)，登录后查看并撤销授权。

撤销后，相关授权码不能兑换，access token 不能通过本服务校验，refresh token 不能刷新。重新授权会签发新令牌，不会恢复旧令牌。记住授权的期限只影响是否跳过重复确认，不改变已签发令牌自身的有效期。

撤销云湖授权不会自动清除第三方应用自己的登录会话；第三方应用应根据业务需求处理后续令牌失效。

## 8. 接入检查

- 已取得应用凭据，并确认完整回调 URL 已登记。
- 每次授权生成独立的 state 和 verifier，并在后端绑定当前会话保存。
- 授权请求携带 PKCE S256 参数；兑换请求使用原始 verifier。
- 回调先校验 state，再处理错误或兑换授权码。
- 使用 `openid profile` 获取用户 ID、昵称和头像。
- 密钥和令牌只保存在后端，通过 user_id 建立本应用登录会话。
- 刷新成功后替换旧令牌，并处理用户拒绝、令牌过期和授权撤销。

本文依据当前服务端代码编写。上线前应使用测试应用在目标环境完成一次授权、拒绝、刷新和撤销流程验证，确认线上部署与本文一致。

---

# 附录：像素小镇接入步骤（待定稿）

> 状态：待确认，暂未改代码。  
> 结论：可以接入。项目是 Cloudflare Pages Functions，能在后端安全保存 `client_secret`。  
> 范围：只做“云湖网页授权登录”，不做 APP 授权（第二版还没开放）。  
> 原则：保留现有用户名/密码登录，云湖只作为多一个登录入口。

## A1. 先准备（必须人工完成）

1. 打开云湖 OAuth2 授权机器人：
   <https://yhfx.jwznb.com/share?key=2Zfa8aLUIpQw&ts=1773300327>，机器人 ID：`45781752`。
2. 建议建两个应用：
   - 测试应用：像素小镇测试，回调地址 `http://127.0.0.1:9000/api/oauth/callback`
   - 正式应用：像素小镇，回调地址 `https://light-field.pages.dev/api/oauth/callback`
3. 记下两个应用的 `client_id` 和 `client_secret`。

注意：回调地址是完整地址精确匹配，协议、主机、端口、路径、末尾斜杠都不能差；生产必须 HTTPS。

## A2. 配置密钥

4. Cloudflare 控制台 → Pages 项目 → Settings → Environment variables，添加：

   ```text
   YH_CLIENT_ID=...
   YH_CLIENT_SECRET=...
   YH_REDIRECT_URI=https://light-field.pages.dev/api/oauth/callback
   ```

   已有的 `AUTH_SECRET` 不动。

5. 本地开发新建 `web/.dev.vars`：

   ```text
   AUTH_SECRET=...
   YH_CLIENT_ID=...
   YH_CLIENT_SECRET=...
   YH_REDIRECT_URI=http://127.0.0.1:9000/api/oauth/callback
   ```

   并把 `.dev.vars` 加进 `.gitignore`。

## A3. 新增后端文件（3 个）

6. `functions/api/_yh.js`
   - 生成 state、`code_verifier`
   - 计算 `code_challenge = BASE64URL(SHA256(verifier))`
   - 调云湖令牌接口和 userinfo 接口
   - 需要时加密保存 refresh token

7. `functions/api/oauth/start.js`（`GET /api/oauth/start`）
   - 生成 state（32 字节随机）和 `code_verifier`（32 字节随机）
   - 算 S256 challenge
   - KV 写入 `yh:pending:<state>` = `{ verifier, next }`，TTL 600 秒
   - 302 跳转到 `https://oauth2.jwzhd.com/oauth/authorize`，参数：
     `response_type=code`、`client_id`、`redirect_uri`、
     `scope=openid profile`、`state`、`code_challenge`、
     `code_challenge_method=S256`
   - 可带 `?next=/mine`，只允许站内路径

8. `functions/api/oauth/callback.js`（`GET /api/oauth/callback`）
   - 取 query 里的 `state`、`code`、`error`
   - 先校验 state 在 KV 里存在，不存在直接 400
   - `error=access_denied` 时提示“已取消”，不换 token
   - 用同一个 state 记录里的 verifier 去 `POST /oauth/token`
   - 再调 `GET /api/userinfo` 拿 `user_id`、`nickname`、`avatar_url`
   - 删除 `yh:pending:<state>`，防止重复处理
   - 用 `user_id` 查 `yh:uid:<user_id>`：
     - 有记录 → 取本地 `uid`
     - 没记录 → 自动建本地账号（见“待确认”）
   - 用现有 `issueToken()` 发本站令牌
   - 返回一个极简 HTML：把 token 写进 `localStorage` 后跳转，不要把 token 放 URL query

## A4. KV 键名

```text
yh:pending:<state>    授权中的临时记录，TTL 600 秒
yh:uid:<云湖user_id>   云湖 user_id 到本站 uid 的映射
yh:tok:<本站uid>       可选，加密保存 refresh token（v1 可不做）
```

## A5. 前端改动

9. `public/views/login.js`：在现有登录按钮下面加一个“用云湖账号登录”按钮，点击跳转 `/api/oauth/start?next=/mine`。样式沿用 `auth-btn`，不要改现有 `id` / `class`。
10. 可选：在 `/terms` 加一段说明：“选择云湖登录时，会跳转到云湖授权页面”。

## A6. 本地测试

11. 启动：

    ```bash
    npx wrangler pages dev public --port 9000 --kv LIGHTFIELD_KV
    ```

    `.dev.vars` 会自动读取。

12. 打开 `http://127.0.0.1:9000/login`，点“用云湖账号登录”。

13. 验证清单：
    - 同意授权：回到本站并已登录
    - 点拒绝：提示取消，不建号
    - 手动改 state：返回 400
    - 同一个 code 用第二次：失败
    - 回调地址未登记：授权页报错，不跳回

## A7. 待确认（定了再写代码）

- **首次云湖登录怎么建本站账号？**
  - 方案一（推荐 v1）：自动建号，用户名 = `yh_` + `user_id` 前 8 位；昵称、头像存 `user.yhNickname` / `user.yhAvatar`，只做展示。
  - 方案二：绑定已有账号，用户先用用户名密码登录，再去设置页点“绑定云湖”。
- **要不要保存 refresh token？**
  - v1 建议不保存：登录只取一次用户信息，过期就重新授权。
  - 以后要长期同步头像/昵称时，再用 AES-GCM 加密存 KV。
- **生产域名是不是 `light-field.pages.dev`？**
  - 如果换成自定义域名，回调地址要一起改。

## A8. 注意事项

- `client_secret`、access token、refresh token 只放后端，不进前端、不进日志。
- 授权码 10 分钟内有效且只能换一次，收到就换。
- 账号关联只认 `user_id`，昵称和头像会变，不能当主键。
- 云湖是第三方服务，它挂了登录入口也会挂，所以别删用户名密码登录。
- 第一版用户必须有云湖账号，且要先在云湖网页登录邮箱密码。

## A9. 涉及文件汇总

新增：

```text
functions/api/_yh.js
functions/api/oauth/start.js
functions/api/oauth/callback.js
```

小改：

```text
public/views/login.js   只加一个按钮
.gitignore              加 .dev.vars
public/views/terms.js   可选，加授权说明
```
