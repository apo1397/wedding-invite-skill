/** @type {import('next').NextConfig} */
const nextConfig = {
  // Link-preview crawlers (WhatsApp etc.) only read <head>. By default Next streams metadata into <body> for
  // user agents it doesn't recognise as bots, so dynamic pages like /wedding lose their og: tags. Always put it in <head>.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
