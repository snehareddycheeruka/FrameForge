
let colabTunnelUrl = process.env.COLAB_TUNNEL_URL || '';

export function getTunnelUrl() {
  return colabTunnelUrl;
}

export function setTunnelUrl(url) {
  colabTunnelUrl = url.trim().replace(/\/+$/, '');
}
