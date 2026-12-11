const habitoHosts = [
  "habitoliving.anuritinnovation.com",
  "www.habitoliving.anuritinnovation.com",
   "habito.pulkit-testing.freeddns.org",
  ...(process.env.NODE_ENV === "development"
    ? ["habito.localhost", "habitoliving.localhost", "www.habito.localhost"]
    : []),
]

const habitoRoutes = [
  { source: "/", destination: "/habito-site" },
  { source: "/privacy", destination: "/habito-site/privacy" },
  { source: "/terms", destination: "/habito-site/terms" },
]

/** @type {{ type: "host", value: string }[]} */
const habitoHostConditions = habitoHosts.map((host) => ({
  type: "host",
  value: host.replaceAll(".", "\\.") + "\\.?",
}))

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hybrid output so /api/contact and dynamic routing work on a Node runtime
  // (deployed via Azure Static Web Apps / Azure Functions, like the main site).
  output: "standalone",
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return habitoRoutes.map(({ destination }) => ({
      source: destination,
      missing: habitoHostConditions,
      destination: "/",
      permanent: false,
    }))
  },
  async rewrites() {
    return {
      beforeFiles: habitoHostConditions.flatMap((host) =>
        habitoRoutes.map((route) => ({ ...route, has: [host] })),
      ),
    }
  },
}

export default nextConfig