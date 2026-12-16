/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash
 * 公共脚本：API 请求封装、本地存储鉴权、图标渲染、Toast、表单校验工具、Canvas 动画
 * 说明：本目录为课堂档案收录的静态演示副本，始终使用内置示例数据渲染，不依赖后端服务
 */
const ZBX_API_BASE = 'http://localhost:8910/api';
const ZBX_DEMO = true;
const ZBX_ASSET_ROOT = location.pathname.includes('/admin/') ? '../' : '';

// ===== 演示模式内置示例数据（与 backend/zbx_init.sql 测试数据一致） =====
const zbx_demo_db = {
  categories: [
    { zbx_id: 1, zbx_name: '印花搜枪', zbx_icon: 'zbx-icon-sticker', zbx_color: '#b05c5c', zbx_sort: 1 },
    { zbx_id: 2, zbx_name: '类型筛选', zbx_icon: 'zbx-icon-filter', zbx_color: '#5a9e6f', zbx_sort: 2 },
    { zbx_id: 3, zbx_name: '收藏品总览', zbx_icon: 'zbx-icon-collection', zbx_color: '#4a6fa5', zbx_sort: 3 },
    { zbx_id: 4, zbx_name: '新加坡Major', zbx_icon: 'zbx-icon-major', zbx_color: '#c47b7b', zbx_sort: 4 },
    { zbx_id: 5, zbx_name: '步枪', zbx_icon: 'zbx-icon-rifle', zbx_color: '#5a7fa5', zbx_sort: 5 },
    { zbx_id: 6, zbx_name: '手枪', zbx_icon: 'zbx-icon-pistol', zbx_color: '#a07a5a', zbx_sort: 6 },
    { zbx_id: 7, zbx_name: '冲锋枪', zbx_icon: 'zbx-icon-smg', zbx_color: '#7a5aa0', zbx_sort: 7 },
    { zbx_id: 8, zbx_name: '狙击枪', zbx_icon: 'zbx-icon-sniper', zbx_color: '#5aa0a0', zbx_sort: 8 },
    { zbx_id: 9, zbx_name: '匕首', zbx_icon: 'zbx-icon-knife', zbx_color: '#a05a7a', zbx_sort: 9 },
    { zbx_id: 10, zbx_name: '手套', zbx_icon: 'zbx-icon-glove', zbx_color: '#7aa05a', zbx_sort: 10 }
  ],
  items: [
    { zbx_id: 1, zbx_name: 'AK-47 | 新红浪潮 (略有磨损)', zbx_category_id: 5, zbx_wear: '略有磨损', zbx_price: 174.00, zbx_image: 'images/skin-ak47-red.png', zbx_rarity: '保密', zbx_stattrak: 0, zbx_float: 0.131452, zbx_stock: 3, zbx_sales: 28, zbx_description: '红色浪潮席卷枪身，经典AK-47皮肤，略有磨损收藏首选', zbx_create_time: '2026-12-04 09:10:00' },
    { zbx_id: 2, zbx_name: '印花 | NiKo | 2024年上海锦标赛', zbx_category_id: 1, zbx_wear: '全新', zbx_price: 0.52, zbx_image: 'images/skin-sticker-niko.png', zbx_rarity: '印花', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 99, zbx_sales: 1250, zbx_description: '2024上海Major NiKo亲签印花，纪念收藏', zbx_create_time: '2026-12-04 14:20:00' },
    { zbx_id: 3, zbx_name: 'XM1014 (StatTrak™) | 知更鸟 (战痕累累)', zbx_category_id: 8, zbx_wear: '战痕累累', zbx_price: 0.34, zbx_image: 'images/skin-xm1014.png', zbx_rarity: '消费级', zbx_stattrak: 1, zbx_float: 0.618513, zbx_stock: 12, zbx_sales: 86, zbx_description: 'StatTrak暗金霰弹枪，知更鸟涂装，战痕累累', zbx_create_time: '2026-12-05 11:05:00' },
    { zbx_id: 4, zbx_name: '格洛克 18 型 (StatTrak™) | 冬 (久经沙场)', zbx_category_id: 6, zbx_wear: '久经沙场', zbx_price: 0.93, zbx_image: 'images/skin-glock.png', zbx_rarity: '工业级', zbx_stattrak: 1, zbx_float: 0.232017, zbx_stock: 8, zbx_sales: 203, zbx_description: 'StatTrak暗金格洛克，冬季主题涂装', zbx_create_time: '2026-12-05 15:40:00' },
    { zbx_id: 5, zbx_name: 'Tec-9 | 多变迷彩 (战痕累累)', zbx_category_id: 6, zbx_wear: '战痕累累', zbx_price: 0.11, zbx_image: 'images/skin-tec9.png', zbx_rarity: '消费级', zbx_stattrak: 0, zbx_float: 0.480021, zbx_stock: 25, zbx_sales: 456, zbx_description: '多变迷彩涂装，经济实惠入门首选', zbx_create_time: '2026-12-06 10:15:00' },
    { zbx_id: 6, zbx_name: 'SCAR-20 | 暗夜死鸡 (略有磨损)', zbx_category_id: 8, zbx_wear: '略有磨损', zbx_price: 0.51, zbx_image: 'images/skin-scar20.png', zbx_rarity: '工业级', zbx_stattrak: 0, zbx_float: 0.070349, zbx_stock: 7, zbx_sales: 94, zbx_description: '暗夜死鸡独特涂装，略有磨损外观精良', zbx_create_time: '2026-12-06 18:30:00' },
    { zbx_id: 7, zbx_name: 'MAC-10 | 坐牢 (战痕累累)', zbx_category_id: 7, zbx_wear: '战痕累累', zbx_price: 0.30, zbx_image: 'images/skin-mac10.png', zbx_rarity: '消费级', zbx_stattrak: 0, zbx_float: 0.850000, zbx_stock: 15, zbx_sales: 312, zbx_description: '坐牢主题涂装，MAC-10经典皮肤', zbx_create_time: '2026-12-07 09:45:00' },
    { zbx_id: 8, zbx_name: 'M4A4 | 炽烈之炎 (崭新出厂)', zbx_category_id: 5, zbx_wear: '崭新出厂', zbx_price: 3750.00, zbx_image: 'images/skin-m4a4-fire.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.012345, zbx_stock: 1, zbx_sales: 12, zbx_description: 'M4A4隐秘级皮肤，炽烈之炎崭新出厂，投资佳品', zbx_create_time: '2026-12-07 13:20:00' },
    { zbx_id: 9, zbx_name: 'AK-47 | 火神 (崭新出厂)', zbx_category_id: 5, zbx_wear: '崭新出厂', zbx_price: 2480.00, zbx_image: 'images/skin-ak47-fire.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.023456, zbx_stock: 2, zbx_sales: 23, zbx_description: 'AK-47火神，崭新出厂收藏级', zbx_create_time: '2026-12-08 10:00:00' },
    { zbx_id: 10, zbx_name: '蝴蝶刀 | 伽玛多普勒 (崭新出厂)', zbx_category_id: 9, zbx_wear: '崭新出厂', zbx_price: 15780.00, zbx_image: 'images/skin-butterfly.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.001234, zbx_stock: 1, zbx_sales: 5, zbx_description: '蝴蝶刀伽玛多普勒，顶级奢侈品皮肤', zbx_create_time: '2026-12-08 16:50:00' },
    { zbx_id: 11, zbx_name: 'AWP | 二西莫夫 (久经沙场)', zbx_category_id: 8, zbx_wear: '久经沙场', zbx_price: 4488.00, zbx_image: 'images/skin-awp-asimov.png', zbx_rarity: '保密', zbx_stattrak: 0, zbx_float: 0.234000, zbx_stock: 2, zbx_sales: 41, zbx_description: 'AWP二西莫夫经典白橙配色，久经沙场', zbx_create_time: '2026-12-09 09:30:00' },
    { zbx_id: 12, zbx_name: '血猎手套 | 运动手套 (久经沙场)', zbx_category_id: 10, zbx_wear: '久经沙场', zbx_price: 15200.00, zbx_image: 'images/skin-glove-blood.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.187000, zbx_stock: 1, zbx_sales: 8, zbx_description: '血猎手套，久经沙场色泽饱满', zbx_create_time: '2026-12-09 15:10:00' },
    { zbx_id: 13, zbx_name: 'USP-S | 火焰黑 (略有磨损)', zbx_category_id: 6, zbx_wear: '略有磨损', zbx_price: 680.00, zbx_image: 'images/skin-usps.png', zbx_rarity: '保密', zbx_stattrak: 0, zbx_float: 0.145000, zbx_stock: 4, zbx_sales: 67, zbx_description: 'USP-S火焰黑，消音手枪经典皮肤', zbx_create_time: '2026-12-10 09:00:00' },
    { zbx_id: 14, zbx_name: '沙漠之鹰 | 印花集 (崭新出厂)', zbx_category_id: 6, zbx_wear: '崭新出厂', zbx_price: 1280.00, zbx_image: 'images/skin-deagle.png', zbx_rarity: '保密', zbx_stattrak: 0, zbx_float: 0.008900, zbx_stock: 3, zbx_sales: 55, zbx_description: '沙鹰印花集，崭新出厂土豪金必备', zbx_create_time: '2026-12-10 10:20:00' },
    { zbx_id: 15, zbx_name: 'MP9 | 新星 (久经沙场)', zbx_category_id: 7, zbx_wear: '久经沙场', zbx_price: 156.00, zbx_image: 'images/skin-mp9.png', zbx_rarity: 'Mil-Spec', zbx_stattrak: 0, zbx_float: 0.340000, zbx_stock: 9, zbx_sales: 178, zbx_description: 'MP9新星涂装，性价比冲锋枪', zbx_create_time: '2026-12-10 11:30:00' },
    { zbx_id: 16, zbx_name: 'M4A1-S | 蓝色 printed (战痕累累)', zbx_category_id: 5, zbx_wear: '战痕累累', zbx_price: 88.00, zbx_image: 'images/skin-m4a1s.png', zbx_rarity: '工业级', zbx_stattrak: 0, zbx_float: 0.780000, zbx_stock: 6, zbx_sales: 290, zbx_description: 'M4A1-S消音步枪蓝色涂装，战痕累累', zbx_create_time: '2026-12-10 12:40:00' },
    { zbx_id: 19, zbx_name: '印花 | tN1R (Foil) | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 11.79, zbx_image: 'images/skin-sg-tn1r-foil.png', zbx_rarity: '卓越', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 10, zbx_sales: 326, zbx_description: '2026新加坡Major tN1R闪亮印花，赛事纪念收藏', zbx_create_time: '2026-12-11 10:00:00' },
    { zbx_id: 20, zbx_name: '印花 | KSCERATO (Foil) | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 11.00, zbx_image: 'images/skin-sg-kscerato-foil.png', zbx_rarity: '卓越', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 59, zbx_sales: 512, zbx_description: '2026新加坡Major KSCERATO闪亮印花，巴西枪男签名', zbx_create_time: '2026-12-11 11:00:00' },
    { zbx_id: 21, zbx_name: '印花 | karrigan (Foil) | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 13.97, zbx_image: 'images/skin-sg-karrigan-foil.png', zbx_rarity: '卓越', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 17, zbx_sales: 418, zbx_description: '2026新加坡Major karrigan闪亮印花，传奇指挥签名', zbx_create_time: '2026-12-12 10:00:00' },
    { zbx_id: 22, zbx_name: '印花 | dem0n (Foil) | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 8.99, zbx_image: 'images/skin-sg-dem0n-foil.png', zbx_rarity: '卓越', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 58, zbx_sales: 265, zbx_description: '2026新加坡Major dem0n闪亮印花，新秀选手签名', zbx_create_time: '2026-12-12 14:00:00' },
    { zbx_id: 23, zbx_name: '印花 | tN1R | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 2.24, zbx_image: 'images/skin-sg-tn1r.png', zbx_rarity: '高级', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 46, zbx_sales: 890, zbx_description: '2026新加坡Major tN1R普通印花，入门收藏首选', zbx_create_time: '2026-12-13 10:00:00' },
    { zbx_id: 24, zbx_name: '印花 | Team Spirit (Foil) | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 6.88, zbx_image: 'images/skin-sg-spirit-foil.png', zbx_rarity: '卓越', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 76, zbx_sales: 634, zbx_description: '2026新加坡Major Team Spirit闪亮队标印花，绿龙战队', zbx_create_time: '2026-12-13 12:00:00' },
    { zbx_id: 25, zbx_name: '印花 | Nemiga (Foil) | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 9.50, zbx_image: 'images/skin-sg-nemiga-foil.png', zbx_rarity: '卓越', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 33, zbx_sales: 187, zbx_description: '2026新加坡Major Nemiga闪亮队标印花', zbx_create_time: '2026-12-14 09:00:00' },
    { zbx_id: 26, zbx_name: '印花 | karrigan | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 1.85, zbx_image: 'images/skin-sg-karrigan.png', zbx_rarity: '高级', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 64, zbx_sales: 1024, zbx_description: '2026新加坡Major karrigan普通印花', zbx_create_time: '2026-12-14 09:30:00' },
    { zbx_id: 27, zbx_name: '印花 | Team Spirit | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 1.66, zbx_image: 'images/skin-sg-spirit.png', zbx_rarity: '高级', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 88, zbx_sales: 956, zbx_description: '2026新加坡Major Team Spirit普通队标印花', zbx_create_time: '2026-12-14 10:00:00' },
    { zbx_id: 28, zbx_name: '印花 | Nemiga | Singapore 2026', zbx_category_id: 4, zbx_wear: '', zbx_price: 1.32, zbx_image: 'images/skin-sg-nemiga.png', zbx_rarity: '高级', zbx_stattrak: 0, zbx_float: 0.000000, zbx_stock: 47, zbx_sales: 452, zbx_description: '2026新加坡Major Nemiga普通队标印花', zbx_create_time: '2026-12-14 10:30:00' },
    { zbx_id: 29, zbx_name: 'AWP | 巨龙传说 (久经沙场)', zbx_category_id: 3, zbx_wear: '久经沙场', zbx_price: 28999.00, zbx_image: 'images/skin-col-dlore.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.265432, zbx_stock: 1, zbx_sales: 2, zbx_description: '古堡激战收藏品，龙狙，CS最传奇皮肤之一', zbx_create_time: '2026-12-11 09:00:00' },
    { zbx_id: 30, zbx_name: 'M4A4 | 咆哮 (久经沙场)', zbx_category_id: 3, zbx_wear: '久经沙场', zbx_price: 26500.00, zbx_image: 'images/skin-col-howl.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.298765, zbx_stock: 1, zbx_sales: 3, zbx_description: '猎杀者收藏品，咆哮，因侵权绝版的狼头涂装', zbx_create_time: '2026-12-11 10:00:00' },
    { zbx_id: 31, zbx_name: 'AK-47 | 火蛇 (略有磨损)', zbx_category_id: 3, zbx_wear: '略有磨损', zbx_price: 3980.00, zbx_image: 'images/skin-col-fireserpent.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.112345, zbx_stock: 2, zbx_sales: 15, zbx_description: '英勇收藏品，火蛇，绿色蛇纹经典AK皮肤', zbx_create_time: '2026-12-11 15:00:00' },
    { zbx_id: 32, zbx_name: 'AWP | 美杜莎 (久经沙场)', zbx_category_id: 3, zbx_wear: '久经沙场', zbx_price: 8900.00, zbx_image: 'images/skin-col-medusa.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.234567, zbx_stock: 1, zbx_sales: 6, zbx_description: '神魔收藏品，美杜莎，蛇发女妖冷艳涂装', zbx_create_time: '2026-12-12 09:00:00' },
    { zbx_id: 33, zbx_name: 'M4A4 | 波塞冬 (崭新出厂)', zbx_category_id: 3, zbx_wear: '崭新出厂', zbx_price: 6800.00, zbx_image: 'images/skin-col-poseidon.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.023456, zbx_stock: 1, zbx_sales: 9, zbx_description: '神魔收藏品，波塞冬，海神三叉戟主题', zbx_create_time: '2026-12-12 11:00:00' },
    { zbx_id: 34, zbx_name: 'AWP | 永恒之枪 (久经沙场)', zbx_category_id: 3, zbx_wear: '久经沙场', zbx_price: 21500.00, zbx_image: 'images/skin-col-gungnir.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.287654, zbx_stock: 1, zbx_sales: 4, zbx_description: '挪威人收藏品，永恒之枪冈格尼尔，北欧神话涂装', zbx_create_time: '2026-12-12 16:00:00' },
    { zbx_id: 35, zbx_name: 'M4A1-S | 骑士 (崭新出厂)', zbx_category_id: 3, zbx_wear: '崭新出厂', zbx_price: 3200.00, zbx_image: 'images/skin-col-knight.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.012345, zbx_stock: 2, zbx_sales: 18, zbx_description: '圣马克镇收藏品，骑士，黑金中世纪铠甲风', zbx_create_time: '2026-12-13 09:00:00' },
    { zbx_id: 36, zbx_name: 'M4A1-S | 伊卡洛斯的陨落 (崭新出厂)', zbx_category_id: 3, zbx_wear: '崭新出厂', zbx_price: 1450.00, zbx_image: 'images/skin-col-icarus.png', zbx_rarity: '隐秘', zbx_stattrak: 0, zbx_float: 0.034567, zbx_stock: 3, zbx_sales: 42, zbx_description: '神魔收藏品，伊卡洛斯，太阳神话题材涂装', zbx_create_time: '2026-12-13 14:00:00' },
    { zbx_id: 37, zbx_name: 'USP-S | 猎户 (崭新出厂)', zbx_category_id: 3, zbx_wear: '崭新出厂', zbx_price: 320.00, zbx_image: 'images/skin-col-orion.png', zbx_rarity: '保密', zbx_stattrak: 0, zbx_float: 0.045678, zbx_stock: 5, zbx_sales: 96, zbx_description: '猎杀者收藏品，猎户，橙黑星空主题手枪', zbx_create_time: '2026-12-14 08:00:00' },
    { zbx_id: 38, zbx_name: '沙漠之鹰 | 炽烈之焰 (崭新出厂)', zbx_category_id: 3, zbx_wear: '崭新出厂', zbx_price: 780.00, zbx_image: 'images/skin-col-blaze.png', zbx_rarity: '保密', zbx_stattrak: 0, zbx_float: 0.008765, zbx_stock: 4, zbx_sales: 73, zbx_description: '炙热沙城收藏品，炽烈之焰，火焰涂装沙鹰', zbx_create_time: '2026-12-14 08:30:00' }
  ],
  news: [
    { zbx_id: 1, zbx_title: 'BUFF防骗指南：近期诈骗案例解析', zbx_summary: '近期出现多起冒充客服诈骗案例，BUFF提醒广大玩家提高警惕，保护账号安全。', zbx_content: '近期我们接到多位用户反馈，有不法分子冒充BUFF客服，以“账号异常”“交易冻结”为由诱导用户点击钓鱼链接。BUFF官方永远不会主动联系用户索要验证码或密码。请务必通过官方渠道登录，开启Steam令牌保护。', zbx_image: 'images/news-antifraud.svg', zbx_category: '专栏', zbx_author: 'BUFF安全中心', zbx_views: 15820, zbx_likes: 892, zbx_create_time: '2026-12-03 10:00:00' },
    { zbx_id: 2, zbx_title: 'PARIVISION因预算不足未能买断K27选手xeedo', zbx_summary: '据外媒报道，PARIVISION因预算问题未能完成对K27选手xeedo的买断，选手去向成谜。', zbx_content: '知名电竞记者爆料，PARIVISION俱乐部由于本赛季预算超支，未能按照合同买断从K27租借来的明星选手xeedo。目前该选手已成为自由人，多支战队表示有意签约。', zbx_image: 'images/news-parivision.svg', zbx_category: '赛事', zbx_author: '电竞观察员', zbx_views: 8920, zbx_likes: 321, zbx_create_time: '2026-12-04 11:20:00' },
    { zbx_id: 3, zbx_title: 'Inner Circle重新启用jR出任主教练', zbx_summary: 'Inner Circle战队官宣重新启用jR担任主教练，带队冲击接下来的Major赛事。', zbx_content: 'Inner Circle官方微博发布公告，宣布重新启用资深教练jR出任主教练一职。jR曾带领多支战队打进Major正赛，经验丰富。粉丝对此次调整普遍持乐观态度。', zbx_image: 'images/news-innercircle.svg', zbx_category: '赛事', zbx_author: 'CS2资讯', zbx_views: 7560, zbx_likes: 418, zbx_create_time: '2026-12-05 09:40:00' },
    { zbx_id: 4, zbx_title: 'OD继续吐槽zonic：串猎鹰水平一流', zbx_summary: 'OD在看完zonic采访后直言其教练水平不行，建议猎鹰直接签下自己当教练。', zbx_content: '知名选手OD在直播中继续吐槽zonic，表示“OD不会放过任何一个串猎鹰的机会”。OD此前也多次发表zonic执教水平不行的言论，引发社区热议。', zbx_image: 'images/news-od.svg', zbx_category: '话题', zbx_author: '转载BOT', zbx_views: 12450, zbx_likes: 620, zbx_create_time: '2026-12-06 14:10:00' },
    { zbx_id: 5, zbx_title: '新加坡Major即将开赛，BUFF推出专属活动', zbx_summary: '随着新加坡Major临近，BUFF推出印花竞猜、观赛礼包等系列活动，玩家参与可获得丰厚奖励。', zbx_content: '新加坡Major是2026年首场CS2顶级赛事，全球顶尖战队将齐聚狮城争夺冠军。BUFF平台同步推出Major专属活动，包括印花竞猜、观赛礼包、战队应援等，玩家参与即有机会获得稀有印花和饰品奖励。', zbx_image: 'images/news-major.svg', zbx_category: '赛事', zbx_author: 'BUFF运营', zbx_views: 6320, zbx_likes: 285, zbx_create_time: '2026-12-07 10:30:00' },
    { zbx_id: 6, zbx_title: 'CS2更新日志：反作弊系统全面升级', zbx_summary: 'V社发布CS2最新更新，VAC反作弊系统全面升级，新增硬件封禁与行为分析功能。', zbx_content: 'Valve今日发布CS2更新公告，本次更新重点升级了VAC反作弊系统，新增硬件级别封禁机制和AI行为分析功能。官方表示此次更新将大幅减少作弊行为，为玩家营造更公平的游戏环境。', zbx_image: 'images/news-vac.svg', zbx_category: '话题', zbx_author: 'V社官方', zbx_views: 9870, zbx_likes: 534, zbx_create_time: '2026-12-08 16:00:00' },
    { zbx_id: 7, zbx_title: '玩家秀：我的十年CS收藏之路', zbx_summary: '一位老玩家分享了自己十年来的CS饰品收藏历程，从第一把沙鹰到如今的顶级蝴蝶刀。', zbx_content: '“从2016年入手第一把沙漠之鹰开始，CS饰品已经陪伴我走过十年。”这位ID为“老枪收集者”的玩家在社区分享了自己的收藏故事，从最初的几块钱印花到如今价值数万的蝴蝶刀，每一件饰品都承载着一段回忆。', zbx_image: 'images/news-antifraud.svg', zbx_category: '玩家秀', zbx_author: '老枪收集者', zbx_views: 5430, zbx_likes: 387, zbx_create_time: '2026-12-09 09:15:00' },
    { zbx_id: 8, zbx_title: '视频：Tec-9多变迷彩实战评测', zbx_summary: 'UP主实测Tec-9多变迷彩皮肤，性价比极高，适合预算有限的玩家入手。', zbx_content: '本期视频带来Tec-9多变迷彩的深度评测。作为消费级皮肤，其价格仅需0.11元，但迷彩涂装在不同光照下呈现丰富变化，是预算有限玩家的理想选择。视频中还对比了同价位其他皮肤的外观表现。', zbx_image: 'images/news-parivision.svg', zbx_category: '视频', zbx_author: '饰品测评君', zbx_views: 4210, zbx_likes: 198, zbx_create_time: '2026-12-09 15:45:00' },
    { zbx_id: 9, zbx_title: '专栏：如何判断饰品磨损值？一文看懂CSGO磨损机制', zbx_summary: '详细解析CSGO饰品磨损机制，帮助玩家理解磨损值与实际外观的关系。', zbx_content: '很多玩家对饰品磨损值存在误解。本文详细解析了崭新出厂、略有磨损、久经沙场、破损不堪、战痕累累五个磨损等级的实际外观差异，以及不同饰品磨损值的最佳选购区间，帮助玩家做出明智的购买决策。', zbx_image: 'images/news-innercircle.svg', zbx_category: '专栏', zbx_author: '饰品百科', zbx_views: 7850, zbx_likes: 462, zbx_create_time: '2026-12-10 08:50:00' },
    { zbx_id: 10, zbx_title: 'BUFF每周市场报告：印花板块持续走强', zbx_summary: '本周BUFF平台印花板块交易量增长23%，Major相关印花涨幅明显。', zbx_content: '根据BUFF平台最新数据，本周印花板块交易量环比增长23%，其中Major赛事相关印花涨幅最为明显，部分选手印花单周涨幅超过50%。分析师预计随着新加坡Major临近，印花板块仍将保持强势。', zbx_image: 'images/news-major.svg', zbx_category: '专栏', zbx_author: 'BUFF数据中心', zbx_views: 6930, zbx_likes: 301, zbx_create_time: '2026-12-10 11:10:00' },
    { zbx_id: 11, zbx_title: '【新加坡Major战队数据】黑豹夺冠新加坡Major除了黑闪和卡神稳定carry外，教父在个人火力上也是有正面贡献', zbx_summary: '整个第三阶段教父打出了79火力值，1.07Rating的钢枪指挥数据，谁能想到一个35岁老头能打出这种数据。NAVI全队看起来很平均，但是缺少了一个曾经的核心火力点，决赛的发挥证明了团队协作的重要性。', zbx_content: '黑豹FURIA在新加坡Major总决赛3:1战胜NAVI夺冠。整个第三阶段教父FalleN打出了79火力值、1.07Rating的钢枪指挥数据，作为一名35岁的老将指挥，这样的个人火力贡献令人惊叹。makazze以69火力值成为队内第二输出点。', zbx_image: 'images/news-major-data.svg', zbx_category: '玩家秀', zbx_author: 'Bu33', zbx_avatar: 'images/avatar3.svg', zbx_views: 2360, zbx_likes: 24, zbx_comments: 16, zbx_create_time: '2026-12-14 09:00:00' },
    { zbx_id: 12, zbx_title: '【Major观赛日记】决赛现场的氛围太燃了，黑豹粉丝太幸福', zbx_summary: '从小组赛一路追到决赛，教父的每一次残局都让人热血沸腾。分享一下现场拍到的奖杯和应援，明年Major继续冲！', zbx_content: '从小组赛一路追到决赛，见证黑豹FURIA捧起新加坡Major冠军奖杯。教父FalleN的每一次残局都让人热血沸腾，karrigan虽然没能带队走到最后，但这位传奇指挥的表现依然值得尊敬。分享现场拍到的奖杯和应援照片，明年Major继续冲！', zbx_image: 'images/news-major.svg', zbx_category: '玩家秀', zbx_author: '治疗型高松灯', zbx_avatar: 'images/avatar6.svg', zbx_views: 1890, zbx_likes: 42, zbx_comments: 18, zbx_create_time: '2026-12-14 10:00:00' }
  ],
  users: [
    { zbx_id: 1, zbx_username: 'admin', zbx_nickname: 'BUFF管理员', zbx_avatar: 'images/avatar1.svg', zbx_role: 1, zbx_balance: 9999.00, zbx_level: 10, zbx_steam_id: 'STEAM_0:1:00000001' },
    { zbx_id: 2, zbx_username: 'player01', zbx_nickname: 'U51816501665', zbx_avatar: 'images/avatar2.svg', zbx_role: 0, zbx_balance: 0.50, zbx_level: 3, zbx_steam_id: 'STEAM_0:1:51816501' },
    { zbx_id: 3, zbx_username: 'player02', zbx_nickname: '闪电侠', zbx_avatar: 'images/avatar3.svg', zbx_role: 0, zbx_balance: 1250.00, zbx_level: 5, zbx_steam_id: 'STEAM_0:1:51816502' },
    { zbx_id: 4, zbx_username: 'player03', zbx_nickname: '老枪收集者', zbx_avatar: 'images/avatar4.svg', zbx_role: 0, zbx_balance: 320.80, zbx_level: 7, zbx_steam_id: 'STEAM_0:1:51816503' },
    { zbx_id: 5, zbx_username: 'player04', zbx_nickname: 'CSGO萌新', zbx_avatar: 'images/avatar5.svg', zbx_role: 0, zbx_balance: 88.00, zbx_level: 1, zbx_steam_id: 'STEAM_0:1:51816504' },
    { zbx_id: 6, zbx_username: 'player05', zbx_nickname: '印花控', zbx_avatar: 'images/avatar6.svg', zbx_role: 0, zbx_balance: 450.00, zbx_level: 4, zbx_steam_id: 'STEAM_0:1:51816505' },
    { zbx_id: 7, zbx_username: 'player06', zbx_nickname: '蝴蝶刀大佬', zbx_avatar: 'images/avatar7.svg', zbx_role: 0, zbx_balance: 12000.00, zbx_level: 9, zbx_steam_id: 'STEAM_0:1:51816506' },
    { zbx_id: 8, zbx_username: 'player07', zbx_nickname: '赛博朋克', zbx_avatar: 'images/avatar8.svg', zbx_role: 0, zbx_balance: 66.66, zbx_level: 2, zbx_steam_id: 'STEAM_0:1:51816507' }
  ],
  orders: 10
};
const zbx_demo_accounts = {
  admin: { password: 'admin123', role: 1, nickname: 'BUFF管理员', id: 1, balance: 9999, level: 10, avatar: 'images/avatar1.svg' },
  player01: { password: '123456', role: 0, nickname: 'U51816501665', id: 2, balance: 0.5, level: 3, avatar: 'images/avatar2.svg' }
};

// ===== 统一请求封装（含登录态拦截） =====
async function zbx_request(path, options = {}) {
  if (ZBX_DEMO) return zbx_demo_request(path, options);
  const zbx_token = localStorage.getItem('zbx_token');
  const zbx_headers = { 'Content-Type': 'application/json' };
  if (zbx_token) zbx_headers['Authorization'] = 'Bearer ' + zbx_token;
  try {
    const zbx_res = await fetch(ZBX_API_BASE + path, {
      method: options.method || 'GET',
      headers: zbx_headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    const zbx_result = await zbx_res.json();
    console.log('[zbx]', path, zbx_result); // 服务器数据输出到控制台
    if (zbx_result.code === 401 && !options.silent) {
      localStorage.removeItem('zbx_token');
      if (!location.pathname.includes('login')) {
        zbx_toast('登录已过期，请重新登录');
        setTimeout(() => location.href = 'login.html', 1200);
      }
    }
    return zbx_result;
  } catch (zbx_err) {
    console.error('[zbx] request error:', zbx_err);
    zbx_toast('网络错误，请检查后端服务');
    return { code: -1, msg: '网络错误', data: null };
  }
}

// ===== 演示模式路由：拦截 /api 请求并返回内置示例数据 =====
function zbx_demo_request(path, options = {}) {
  const [zbx_pathname, zbx_query] = path.split('?');
  const zbx_q = new URLSearchParams(zbx_query || '');
  const zbx_method = options.method || 'GET';
  const zbx_body = options.body || {};
  const zbx_ok = (data, msg = '演示模式：内置示例数据') => {
    console.log('[zbx demo]', zbx_method, path, { code: 0, msg, data });
    return { code: 0, msg, data };
  };
  const zbx_bad = (msg, code = 400) => {
    console.error('[zbx demo]', zbx_method, path, { code, msg, data: null });
    return { code, msg, data: null };
  };
  const zbx_paging = (list, page, size) => {
    const zbx_total = list.length;
    const zbx_start = (page - 1) * size;
    return { list: list.slice(zbx_start, zbx_start + size), total: zbx_total, page, size };
  };
  const zbx_cat_name = (id) => (zbx_demo_db.categories.find((c) => c.zbx_id === id) || {}).zbx_name || '饰品';

  // 首页聚合
  if (zbx_pathname === '/home') {
    const zbx_by_sales = [...zbx_demo_db.items].sort((a, b) => b.zbx_sales - a.zbx_sales);
    const zbx_by_new = [...zbx_demo_db.items].sort((a, b) => b.zbx_create_time.localeCompare(a.zbx_create_time));
    return zbx_ok({
      categories: zbx_demo_db.categories.slice(0, 4),
      hot: zbx_by_sales.slice(0, 4),
      latest: zbx_by_new.slice(0, 4),
      news: zbx_demo_db.news.slice(0, 5)
    });
  }
  // 分类
  if (zbx_pathname === '/categories') return zbx_ok({ list: zbx_demo_db.categories });
  // 搜索
  if (zbx_pathname === '/items/search') {
    const zbx_kw = (zbx_q.get('kw') || '').toLowerCase();
    const zbx_list = zbx_demo_db.items
      .filter((it) => it.zbx_name.toLowerCase().includes(zbx_kw))
      .sort((a, b) => b.zbx_sales - a.zbx_sales)
      .map((it) => ({ ...it, zbx_category_name: zbx_cat_name(it.zbx_category_id) }));
    return zbx_ok(zbx_paging(zbx_list, 1, 50));
  }
  // 饰品详情
  const zbx_item_match = zbx_pathname.match(/^\/items\/(\d+)$/);
  if (zbx_item_match) {
    const zbx_id = Number(zbx_item_match[1]);
    const zbx_detail = zbx_demo_db.items.find((it) => it.zbx_id === zbx_id);
    if (!zbx_detail) return zbx_bad('饰品不存在', 404);
    return zbx_ok({
      detail: { ...zbx_detail, zbx_category_name: zbx_cat_name(zbx_detail.zbx_category_id) },
      related: zbx_demo_db.items.filter((it) => it.zbx_category_id === zbx_detail.zbx_category_id && it.zbx_id !== zbx_id).slice(0, 4)
    });
  }
  // 饰品列表
  if (zbx_pathname === '/items') {
    const zbx_cat = zbx_q.get('category');
    const zbx_sort = zbx_q.get('sort') || 'default';
    const zbx_page = Math.max(1, Number(zbx_q.get('page')) || 1);
    const zbx_size = Math.min(50, Number(zbx_q.get('size')) || 12);
    let zbx_list = zbx_demo_db.items.filter((it) => !zbx_cat || String(it.zbx_category_id) === zbx_cat);
    if (zbx_sort === 'price_asc') zbx_list = zbx_list.sort((a, b) => a.zbx_price - b.zbx_price);
    else if (zbx_sort === 'price_desc') zbx_list = zbx_list.sort((a, b) => b.zbx_price - a.zbx_price);
    else if (zbx_sort === 'hot') zbx_list = zbx_list.sort((a, b) => b.zbx_sales - a.zbx_sales);
    else if (zbx_sort === 'new') zbx_list = zbx_list.sort((a, b) => b.zbx_create_time.localeCompare(a.zbx_create_time));
    else zbx_list = zbx_list.sort((a, b) => a.zbx_id - b.zbx_id);
    zbx_list = zbx_list.map((it) => ({ ...it, zbx_category_name: zbx_cat_name(it.zbx_category_id) }));
    return zbx_ok(zbx_paging(zbx_list, zbx_page, zbx_size));
  }
  // 新闻列表
  if (zbx_pathname === '/news') {
    const zbx_cat = zbx_q.get('category');
    const zbx_list = zbx_demo_db.news
      .filter((n) => !zbx_cat || n.zbx_category === zbx_cat)
      .sort((a, b) => b.zbx_create_time.localeCompare(a.zbx_create_time))
      .map((n) => ({
        ...n,
        zbx_avatar: n.zbx_avatar || 'images/avatar' + ((n.zbx_id % 8) + 1) + '.svg',
        zbx_comments: n.zbx_comments ?? Math.round(n.zbx_likes * 0.55)
      }));
    return zbx_ok({ list: zbx_list });
  }
  // 新闻详情
  const zbx_news_match = zbx_pathname.match(/^\/news\/(\d+)$/);
  if (zbx_news_match) {
    const zbx_detail = zbx_demo_db.news.find((n) => n.zbx_id === Number(zbx_news_match[1]));
    if (!zbx_detail) return zbx_bad('资讯不存在', 404);
    return zbx_ok({ detail: zbx_detail });
  }
  // 登录
  if (zbx_pathname === '/login') {
    const zbx_acc = zbx_demo_accounts[zbx_body.username];
    if (!zbx_acc || zbx_acc.password !== zbx_body.password) {
      return zbx_bad('用户名或密码错误（演示账号：admin / admin123）', 401);
    }
    return zbx_ok({
      token: 'zbx_demo_token_' + zbx_body.username,
      user: { id: zbx_acc.id, username: zbx_body.username, nickname: zbx_acc.nickname, role: zbx_acc.role, balance: zbx_acc.balance, level: zbx_acc.level, avatar: zbx_acc.avatar }
    }, '登录成功');
  }
  // 注册
  if (zbx_pathname === '/register') {
    if (!zbx_body.username || !zbx_body.password || String(zbx_body.password).length < 6) return zbx_bad('用户名必填且密码至少6位');
    return zbx_ok({}, '注册成功（演示模式不写入服务器）');
  }
  // 当前用户
  if (zbx_pathname === '/profile') {
    const zbx_user = zbx_get_user();
    if (!zbx_user) return zbx_bad('请先登录', 401);
    return zbx_ok({
      user: {
        zbx_id: zbx_user.id, zbx_username: zbx_user.username, zbx_nickname: zbx_user.nickname,
        zbx_avatar: zbx_user.avatar, zbx_balance: zbx_user.balance, zbx_level: zbx_user.level,
        zbx_steam_id: 'STEAM_0:1:51816501'
      }
    });
  }
  // AI 推荐
  if (zbx_pathname === '/ai/recommend') {
    const zbx_cat = Number(zbx_body.category) || 5;
    const zbx_budget = Number(zbx_body.budget) || 5000;
    const zbx_list = zbx_demo_db.items
      .filter((it) => it.zbx_category_id === zbx_cat && it.zbx_price <= zbx_budget)
      .sort((a, b) => b.zbx_sales - a.zbx_sales)
      .slice(0, 6)
      .map((it) => ({ zbx_id: it.zbx_id, zbx_name: it.zbx_name, zbx_price: it.zbx_price, zbx_image: it.zbx_image, zbx_rarity: it.zbx_rarity, zbx_wear: it.zbx_wear }));
    return zbx_ok({ list: zbx_list, message: `AI 已根据分类 ${zbx_cat} 与预算 ¥${zbx_budget} 为你智能推荐 ${zbx_list.length} 件高性价比饰品` });
  }
  // 后台仪表盘
  if (zbx_pathname === '/admin/stats') {
    const zbx_category = zbx_demo_db.categories.map((c) => ({
      zbx_name: c.zbx_name,
      zbx_value: zbx_demo_db.items.filter((it) => it.zbx_category_id === c.zbx_id).length
    }));
    const zbx_wear_map = {};
    zbx_demo_db.items.forEach((it) => {
      if (!zbx_wear_map[it.zbx_wear]) zbx_wear_map[it.zbx_wear] = [];
      zbx_wear_map[it.zbx_wear].push(Number(it.zbx_price));
    });
    const zbx_price = Object.keys(zbx_wear_map).map((k) => ({
      zbx_name: k,
      zbx_value: Number((zbx_wear_map[k].reduce((s, v) => s + v, 0) / zbx_wear_map[k].length).toFixed(2))
    })).sort((a, b) => b.zbx_value - a.zbx_value);
    const zbx_day_map = {};
    zbx_demo_db.items.forEach((it) => {
      const zbx_day = it.zbx_create_time.slice(5, 10);
      zbx_day_map[zbx_day] = (zbx_day_map[zbx_day] || 0) + 1;
    });
    const zbx_trend = Object.keys(zbx_day_map).sort().slice(-7).map((d) => ({ zbx_date: d, zbx_value: zbx_day_map[d] }));
    return zbx_ok({
      overview: { items: zbx_demo_db.items.length, users: zbx_demo_db.users.length, news: zbx_demo_db.news.length, orders: zbx_demo_db.orders },
      category: zbx_category,
      price: zbx_price,
      trend: zbx_trend
    });
  }
  // 后台四实体列表（搜索+分页）
  const zbx_admin_match = zbx_pathname.match(/^\/admin\/(items|news|users|categories)(?:\/(\d+))?$/);
  if (zbx_admin_match) {
    const zbx_entity = zbx_admin_match[1];
    const zbx_target = zbx_entity === 'items' ? zbx_demo_db.items
      : zbx_entity === 'news' ? zbx_demo_db.news
      : zbx_entity === 'users' ? zbx_demo_db.users : zbx_demo_db.categories;
    const zbx_search_key = { items: 'zbx_name', news: 'zbx_title', users: 'zbx_username', categories: 'zbx_name' }[zbx_entity];
    // 新增
    if (zbx_method === 'POST') {
      const zbx_new = { ...zbx_body, zbx_id: Math.max(...zbx_target.map((r) => r.zbx_id)) + 1 };
      zbx_target.unshift(zbx_new);
      return zbx_ok({}, '新增成功（演示模式）');
    }
    // 修改 / 删除
    if (zbx_admin_match[2]) {
      const zbx_id = Number(zbx_admin_match[2]);
      const zbx_idx = zbx_target.findIndex((r) => r.zbx_id === zbx_id);
      if (zbx_idx < 0) return zbx_bad('记录不存在', 404);
      if (zbx_method === 'PUT') {
        zbx_target[zbx_idx] = { ...zbx_target[zbx_idx], ...zbx_body, zbx_id };
        return zbx_ok({}, '修改成功（演示模式）');
      }
      if (zbx_method === 'DELETE') {
        zbx_target.splice(zbx_idx, 1);
        return zbx_ok({}, '删除成功（演示模式）');
      }
    }
    // 列表
    const zbx_page = Math.max(1, Number(zbx_q.get('page')) || 1);
    const zbx_size = Math.min(50, Number(zbx_q.get('size')) || 10);
    const zbx_kw = (zbx_q.get('kw') || '').toLowerCase();
    const zbx_rows = [...zbx_target]
      .filter((r) => !zbx_kw || String(r[zbx_search_key] || '').toLowerCase().includes(zbx_kw))
      .sort((a, b) => b.zbx_id - a.zbx_id)
      .map((r) => (r.zbx_image ? { ...r, zbx_image: ZBX_ASSET_ROOT + r.zbx_image } : r));
    return zbx_ok(zbx_paging(zbx_rows, zbx_page, zbx_size));
  }
  // 未匹配的接口
  return zbx_bad('演示模式暂不支持该接口：' + zbx_pathname, 404);
}

// ===== Toast 提示 =====
function zbx_toast(msg, duration = 1800) {
  let zbx_el = document.getElementById('zbx_toast');
  if (!zbx_el) {
    zbx_el = document.createElement('div');
    zbx_el.id = 'zbx_toast';
    zbx_el.className = 'zbx_toast';
    document.body.appendChild(zbx_el);
  }
  zbx_el.textContent = msg;
  zbx_el.classList.add('zbx_show');
  clearTimeout(zbx_el._timer);
  zbx_el._timer = setTimeout(() => zbx_el.classList.remove('zbx_show'), duration);
}

// ===== 图标渲染：把 .zbx_icon[data-icon] 替换为本地 SVG =====
let zbx_icon_cache = null;
async function zbx_render_icons(root = document) {
  try {
    if (!zbx_icon_cache) {
      const zbx_res = await fetch(ZBX_ASSET_ROOT + 'fonts/zbx-icons.svg');
      zbx_icon_cache = await zbx_res.text();
    }
    const zbx_parser = new DOMParser();
    const zbx_svgDoc = zbx_parser.parseFromString(zbx_icon_cache, 'image/svg+xml');
    root.querySelectorAll('.zbx_icon[data-icon]').forEach((zbx_el) => {
      const zbx_name = zbx_el.dataset.icon;
      const zbx_symbol = zbx_svgDoc.getElementById('zbx-icon-' + zbx_name);
      if (zbx_symbol) {
        zbx_el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${zbx_symbol.innerHTML}</svg>`;
      }
    });
  } catch (zbx_err) {
    console.error('[zbx] icon render error:', zbx_err);
  }
}

// ===== 登录状态 =====
function zbx_is_login() { return !!localStorage.getItem('zbx_token'); }
function zbx_get_user() {
  try { return JSON.parse(localStorage.getItem('zbx_user') || 'null'); } catch (e) { return null; }
}
function zbx_logout() {
  localStorage.removeItem('zbx_token');
  localStorage.removeItem('zbx_user');
  location.href = ZBX_ASSET_ROOT + 'login.html';
}

// ===== 表单校验 =====
function zbx_validate(zbx_rules) {
  // zbx_rules: [{id, test: fn, msg}]
  let zbx_ok = true;
  zbx_rules.forEach((r) => {
    const zbx_el = document.getElementById(r.id);
    const zbx_errEl = document.getElementById(r.id + '_err');
    const zbx_val = zbx_el ? zbx_el.value.trim() : '';
    if (!r.test(zbx_val)) {
      zbx_ok = false;
      if (zbx_errEl) zbx_errEl.textContent = r.msg;
    } else if (zbx_errEl) zbx_errEl.textContent = '';
  });
  return zbx_ok;
}

// ===== Canvas 粒子动画（首页背景） =====
function zbx_canvas_particles(zbx_canvas) {
  if (!zbx_canvas) return;
  const zbx_ctx = zbx_canvas.getContext('2d');
  let zbx_w, zbx_h, zbx_particles = [];
  function zbx_resize() {
    zbx_w = zbx_canvas.width = zbx_canvas.offsetWidth;
    zbx_h = zbx_canvas.height = zbx_canvas.offsetHeight;
  }
  zbx_resize();
  window.addEventListener('resize', zbx_resize);
  for (let i = 0; i < 30; i++) {
    zbx_particles.push({
      x: Math.random() * zbx_w, y: Math.random() * zbx_h,
      vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5,
      r: Math.random() * 2 + 1
    });
  }
  function zbx_draw() {
    zbx_ctx.clearRect(0, 0, zbx_w, zbx_h);
    zbx_particles.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > zbx_w) p.vx *= -1;
      if (p.y < 0 || p.y > zbx_h) p.vy *= -1;
      zbx_ctx.beginPath();
      zbx_ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      zbx_ctx.fillStyle = '#4a7bf0';
      zbx_ctx.fill();
    });
    requestAnimationFrame(zbx_draw);
  }
  zbx_draw();
}

// ===== 价格格式化 =====
function zbx_price(v) { return '¥' + Number(v || 0).toFixed(2); }

// ===== 页面加载时渲染图标 =====
document.addEventListener('DOMContentLoaded', () => {
  zbx_render_icons();
  if (ZBX_DEMO) console.log('[zbx] GitHub Pages 静态演示模式：使用内置示例数据，写操作仅在本页内存生效');
});
