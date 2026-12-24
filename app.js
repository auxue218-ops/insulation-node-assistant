const KNOWLEDGE = {
  "window-head": [
    ["成品 PVC 鹰嘴", "引线指向 XT 线条外上口，装在线条外侧上边缘，把线条表面的水向外甩。"],
    ["滴水 / 防流挂", "引线指向线条下方的红色小三角，装在窗顶外侧收口处，阻止水倒流进窗框。两者位置不同，不要混为一谈。"],
    ["XT 线条", "横向线条，剖面只看到截面：凸出墙面约 50mm，竖向高约 100mm。设置间距看立面线条范围。"],
    ["保温层", "追踪保温线是否在窗顶被打断、是否包住收口、收头如何防水。"]
  ],
  "bay-window": [
    ["飘窗护窗栏杆", "核对编号（如 HC7）、图集索引和水平推力要求（如不小于 1kN/m）。"],
    ["复合保温模板", "芯材为挤塑聚苯板（XPS）时，红色竖线是保温模板与混凝土墙的界面，不是钢筋。"],
    ["上下挑板", "看保温是否包住挑板端部，窗顶与窗台收口是否连续。"]
  ],
  "parapet": [
    ["女儿墙泛水及收口", "核对图集索引，泛水要压住保温收头，防止雨水进入保温层。"],
    ["屋面保温", "屋面保温层要与外墙保温层在女儿墙处接上，不能断开。"],
    ["压顶", "看压顶坡向和滴水，避免水沿内侧流挂。"]
  ],
  "sill": [
    ["上阳角鹰嘴", "装在窗下墙顶部外阳角，不是窗框上方。"],
    ["窗台坡度", "外低内高，水向外排；核对保温收口与窗框下口关系。"]
  ]
};

const fileInput = document.getElementById("file");
const preview = document.getElementById("preview");
let imageDataUrl = null;

fileInput.addEventListener("change", () => {
  const f = fileInput.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    imageDataUrl = reader.result;
    preview.src = imageDataUrl;
    preview.style.display = "block";
  };
  reader.readAsDataURL(f);
});

function demoExplain(type) {
  const items = KNOWLEDGE[type] || [];
  return "【内置知识卡演示】\n\n阅读顺序：先认引线落点 → 追踪保温线连续性 → 区分图纸明示与推断。\n\n" +
    items.map(([name, desc]) => `• ${name}：${desc}`).join("\n\n") +
    "\n\n填入 Grok API Key 后，可对你上传的截图做针对性讲解。";
}

async function grokExplain(type, apiKey) {
  const prompt = `你是一名建筑保温图纸讲解员。用户上传了一张外墙保温节点截图，节点类型：${type}。` +
    "请严格按以下顺序讲解：1) 先逐条指出每个标注引线的落点位置；2) 再命名构件；" +
    "3) 追踪保温层是否连续、是否包住洞口/阳角、收头如何防水；4) 明确区分图纸明示内容与你的推断，看不清就说看不清。" +
    "特别注意：成品 PVC 鹰嘴与滴水/防流挂是两个不同位置的构件，不要混为一谈。用简体中文，条理清晰。";
  const res = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: "grok-4",
      messages: [{ role: "user", content: [
        { type: "text", text: prompt },
        ...(imageDataUrl ? [{ type: "image_url", image_url: { url: imageDataUrl } }] : [])
      ]}]
    })
  });
  if (!res.ok) throw new Error(`Grok API 请求失败：${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "未返回内容。";
}

document.getElementById("analyze").addEventListener("click", async () => {
  const type = document.getElementById("nodeType").value;
  const apiKey = document.getElementById("apiKey").value.trim();
  const out = document.getElementById("result");
  if (apiKey) localStorage.setItem("grokApiKey", apiKey);
  out.textContent = "分析中…";
  try {
    out.textContent = apiKey ? await grokExplain(type, apiKey) : demoExplain(type);
  } catch (e) {
    out.textContent = `${e.message}\n\n已切换为内置知识卡演示：\n\n${demoExplain(type)}`;
  }
});

const saved = localStorage.getItem("grokApiKey");
if (saved) document.getElementById("apiKey").value = saved;
