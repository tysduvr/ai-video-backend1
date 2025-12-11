export default async function handler(req, res) {
  // 1. 限制必须是 POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST allowed' });
  }

  try {
    // 2. 获取前端传过来的照片（Base64）
    const { imageBase64 } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: "imageBase64 is required" });
    }

    // 3. 调用 XAI API（09b8b01b1415fd34c69cca21e42f3f35）
    const response = await fetch("https://api.x.ai/v1/media/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // ！！！！！！在 vercel 设置环境变量：XAI_API_KEY
        "Authorization": `Bearer ${process.env.XAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "grok-video-1",
        prompt: "根据用户上传的照片生成创意VIP活动AI视频",
        input_image: imageBase64,
        duration: 5
      })
    });

    const data = await response.json();

    // 4. 返回给前端
    return res.status(200).json(data);

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
