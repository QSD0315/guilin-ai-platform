import { createClient } from '@supabase/supabase-js';

// ⚠️ 替换成你的实际值（从 Supabase 复制）
const SUPABASE_URL = 'https://puvingoodrxrzqzjmwmm.supabase.co';  // 替换这里
const SUPABASE_ANON_KEY = 'sb_publishable_bIPK0djxgwE4KMsRcgn-0w_lWF4_60U';  // 替换这里（完整的 anon key）

export default async function handler(req, res) {
    // 只接受 POST 请求
    if (req.method !== 'POST') {
        return res.status(405).json({ error: '只支持 POST 请求' });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    const { user_id, title, image_url, description, tags, type } = req.body;

    // 检查是否登录
    if (!user_id) {
        return res.status(401).json({ error: '请先登录' });
    }

    // 保存到数据库
    const { data, error } = await supabase
        .from('designs')
        .insert([{ user_id, title, image_url, description, tags, type }])
        .select();

    if (error) {
        console.error('保存失败:', error);
        return res.status(500).json({ error: error.message });
    }

    res.status(200).json({ success: true, data: data[0] });
}