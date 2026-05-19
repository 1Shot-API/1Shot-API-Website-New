const config = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
          },
          {
            key: "Link",
            value:
              '</openrpc/openrpc.json>; rel="service-desc"; type="application/openrpc+json"',
          },
          {
            key: "Link",
            value:
              '</openapi/m2mGatewaySpec.yaml>; rel="service-desc"; type="application/yaml"',
          },
          {
            key: "Link",
            value:
              '</docs/api-reference/public-relayer>; rel="service-doc"; type="text/html"',
          },
          {
            key: "Link",
            value:
              '</docs/api-reference/dev-platform>; rel="service-doc"; type="text/html"',
          },
          {
            key: "Link",
            value: '</llms.txt>; rel="describedby"; type="text/plain"',
          },
        ],
      },
    ];
  },
};

export default config;
