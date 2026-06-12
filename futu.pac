// Futu / Moomoo PAC 规则
// 适用: Shadowsocks Windows / macOS 客户端（PAC 模式）
// 订阅 URL: https://raw.githubusercontent.com/fallenjie/futu-rules/main/futu.pac

var futuDomains = [
  "futuhk.com", "futu.link", "futunn.com", "futuhn.com", "futu.com",
  "futu0.com", "futu1.com", "futu2.com", "futu3.com", "futu4.com",
  "futu5.com", "futu6.com", "futu7.com", "futu8.com", "futu9.com",
  "futuinc.com", "futuniuniu.com", "futu.cn", "futufin.com", "futuhk2.com",
  "futuholdings.com", "futuesop.com", "futubull.cn", "futuchain.com", "moomoo.com",
  "qtcard.futunn.com", "qtcardfthk.futufin.com", "openapi.futunn.com",
  "api.futunn.com", "api5.futunn.com", "trade.futunn.com",
  "support.futunn.com", "download.futunn.com", "cdn.futustatic.com"
];

var futuCIDR = [
  [119, 28, 37], [43, 153, 233], [124, 156, 233], [170, 106, 49],
  [119, 91, 245], [43, 153, 191], [101, 32, 198]
];

function isFutuDomain(host) {
  if (!host) return false;
  host = host.toLowerCase();
  for (var i = 0; i < futuDomains.length; i++) {
    var d = futuDomains[i];
    if (host === d || dnsDomainIs(host, "." + d)) return true;
  }
  return false;
}

function isFutuIP(ip) {
  if (!ip) return false;
  var parts = ip.split(".");
  if (parts.length !== 4) return false;
  var a = parseInt(parts[0], 10);
  var b = parseInt(parts[1], 10);
  var c = parseInt(parts[2], 10);
  for (var i = 0; i < futuCIDR.length; i++) {
    if (a === futuCIDR[i][0] && b === futuCIDR[i][1] && c === futuCIDR[i][2]) return true;
  }
  return false;
}

function FindProxyForURL(url, host) {
  if (isPlainHostName(host)) {
    if (isFutuDomain(host)) return "PROXY 127.0.0.1:1080";
    return "DIRECT";
  }
  if (isFutuDomain(host)) return "PROXY 127.0.0.1:1080";
  if (isFutuIP(host)) return "PROXY 127.0.0.1:1080";
  return "DIRECT";
}
