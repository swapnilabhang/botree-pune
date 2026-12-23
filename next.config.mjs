// true = home sodun sagli pages under-construction var jatat. Site live karaychi asel tar false kara.
const UNDER_CONSTRUCTION = true;

const pages = [
  "services", "work", "work-detail", "work-stihl", "blog", "contact",
  "service-advertising", "service-branding", "service-design", "service-digital", "service-web",
];

export default {
  async redirects() {
    // juni .html links pan chaltil
    const oldUrls = [
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/:page.html", destination: "/:page", permanent: false },
    ];
    const hold = UNDER_CONSTRUCTION
      ? pages.map((p) => ({ source: `/${p}`, destination: "/under-construction", permanent: false }))
      : [];
    return [...oldUrls, ...hold];
  },
};
