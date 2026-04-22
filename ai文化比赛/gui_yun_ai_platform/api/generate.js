export default async function handler(req, res) {
    // 只接受 POST 请求
    if (req.method !== 'POST') {
        return res.status(405).json({ error: '只支持 POST 请求' });
    }

    const { prompt, type, elements } = req.body;

    // 处理设计图生成
    if (type === 'design') {
        const imagePrompt = `桂林文化创意设计，融合${elements?.join('、') || '桂林元素'}，主题：${prompt}，现代美观，文创产品风格`;
        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}`;
        
        return res.status(200).json({
            success: true,
            imageUrl: imageUrl,
            title: prompt,
            description: `基于${elements?.join('、') || '桂林文化'}的创意设计，融合传统与现代美学。`,
            tags: elements || ['桂林文化']
        });
    }

    // 处理文案生成
    if (type === 'copywriting') {
        return res.status(200).json({
            success: true,
            htmlContent: `
                <h4 class="font-bold text-lg mb-3">${prompt} 宣传文案</h4>
                <p class="text-xl font-bold text-guilin-green">“千年文化，焕新呈现”</p>
                <p class="text-gray-600 mt-3">这款创意作品融合了${elements?.join('、') || '桂林文化元素'}，以现代设计语言诠释传统之美。</p>
                <div class="flex flex-wrap gap-3 mt-4">
                    <span class="px-3 py-1 bg-gray-100 rounded-full text-sm">#桂林文化</span>
                    <span class="px-3 py-1 bg-gray-100 rounded-full text-sm">#创意设计</span>
                </div>
            `
        });
    }

    // 处理脚本生成
    if (type === 'script') {
        return res.status(200).json({
            success: true,
            htmlContent: `
                <h4 class="font-bold text-lg mb-3">${prompt} 短视频脚本</h4>
                <p><strong>时长：</strong>30秒</p>
                <p><strong>风格：</strong>文化、创意</p>
                <p><strong>分镜：</strong>镜头1：特写文化元素 → 镜头2：元素幻化为产品 → 镜头3：产品展示</p>
                <p><strong>拍摄建议：</strong>使用微距镜头拍摄细节，转场流畅，配乐选择具有民族特色的现代音乐。</p>
            `
        });
    }

    // 默认返回
    res.status(200).json({ success: true, message: '生成成功' });
}