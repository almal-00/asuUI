const PROXY_CONFIG = [
  {
    context: [
      "/auth"
    ],
    target: "https://alex.asudev.korundm.local",
    secure: false,
    changeOrigin: true, 

  },
  {
    context: [
      "/asuPREFquarkus"
    ],
    target: "https://alex.asudev.korundm.local",
    secure: false,
    changeOrigin: true,
     
    // Add headers statically to the proxy request
    //headers: {
    //  "Static-Header": "someValue"
    //},
    // Dynamically modify the request before it is sent to the backend
    onProxyReq: (proxyReq, req, res) => {
      // Example of adding a dynamic header (e.g., from an environment variable or a cookie in the 'req' object)
      const dynamicToken = process.env.token || 'token';
      proxyReq.setHeader('Authorization', `Bearer ${dynamicToken}`);
    }
  },
  {
    context: [
      "/asuMESSAGE"
    ],
    target: "https://alex.asudev.korundm.local",
    secure: false,
    changeOrigin: true, 
    onProxyReq: (proxyReq, req, res) => {
      const dynamicToken = process.env.token || 'token';
      proxyReq.setHeader('Authorization', `Bearer ${dynamicToken}`);
    }
  },
  {
    context: [
      "/asuWEBquarkus"
    ],
    target: "https://alex.asudev.korundm.local",
    secure: false,
    changeOrigin: true, 
    onProxyReq: (proxyReq, req, res) => {
      const dynamicToken = process.env.token || 'token';
      proxyReq.setHeader('Authorization', `Bearer ${dynamicToken}`);
    }
  },
  {
    context: [
      "/asuMENU"
    ],
    target: "https://alex.asudev.korundm.local",
    secure: false,
    changeOrigin: true, 
    onProxyReq: (proxyReq, req, res) => {
      const dynamicToken = process.env.token || 'token';
      proxyReq.setHeader('Authorization', `Bearer ${dynamicToken}`);
    }
  },
  {
    context: [
      "/asuAGGREGATE"
    ],
    target: "https://alex.asudev.korundm.local",
    secure: false,
    changeOrigin: true, 
    onProxyReq: (proxyReq, req, res) => {
      const dynamicToken = process.env.token || 'token';
      proxyReq.setHeader('Authorization', `Bearer ${dynamicToken}`);
    }
  }
];

module.exports = PROXY_CONFIG;