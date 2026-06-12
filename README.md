# futu-rules

富途 / Moomoo 分流规则，策略名统一为 **futu**。

## 订阅链接

| 客户端 | 文件 | Raw 订阅 URL |
|--------|------|--------------|
| **Quantumult X** | `futu.list` | `https://raw.githubusercontent.com/fallenjie/futu-rules/main/futu.list` |
| **Shadowrocket** | `futu-shadowrocket.list` | `https://raw.githubusercontent.com/fallenjie/futu-rules/main/futu-shadowrocket.list` |
| **Shadowsocks (PAC)** | `futu.pac` | `https://raw.githubusercontent.com/fallenjie/futu-rules/main/futu.pac` |

## Quantumult X 用法

1. 在 `[policy]` 中确保有名为 `futu` 的策略（或修改 `futu-quantumultx.conf` 中的策略名）
2. 在 `[filter_remote]` 添加：

```
https://raw.githubusercontent.com/fallenjie/futu-rules/main/futu.list, tag=futu, force-policy=futu, enabled=true
```

3. 保存配置并更新资源

也可直接参考 `futu-quantumultx.conf` 配置片段。

## Shadowrocket 用法

1. 配置 → 模块 → 从 URL 安装规则，或
2. 配置 → 规则 → 添加规则集 → 输入上方 Shadowrocket 订阅 URL
3. 确保存在名为 `futu` 的策略组，并指向你的代理节点

## Shadowsocks (PAC) 用法

1. 客户端设置 → PAC 模式 → 自动配置 URL
2. 填入 PAC 订阅 URL
3. 将 PAC 内 `127.0.0.1:1080` 改为你本地 SS 代理端口（如 `1086`）

## 规则覆盖

- 富途 / Moomoo 相关域名（含 API、交易、CDN 子域）
- 7 段腾讯云 IP-CIDR (/24)
