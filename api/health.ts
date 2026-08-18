export default function handler(_req: any, res: any) {
  res.status(200).json({
    status: "ok",
    environment: "vercel-serverless",
    timestamp: new Date().toISOString(),
  });
}
