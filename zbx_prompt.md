# 张博鑫 · 提示词记录

> 高级网页设计课堂实践 · 2026—2027 学年第一学期
> 姓名:张博鑫　学号:24001010910
> 本文件记录每次课堂实践用过的提示词与关键 AI 往返,便于复盘与答辩。

---

## 任务一 · 提示词工程师：让 AI 听懂需求

**目标**:让 AI 生成 `new Swiper('#wySw4', {...})` 配置,满足 ① 无缝循环 ② 3.2 秒自动翻页且手动操作后不停止 ③ 圆点分页器可点击 ④ 初始效果为 cube。

### 需求拆解

| 原始需求 | 对应配置 |
| --- | --- |
| ① 无缝循环 | `loop: true` |
| ② 3.2 秒自动翻页、拖动后继续 | `autoplay: { delay: 3200, disableOnInteraction: false }` |
| ③ 圆点可点击 | `pagination: { el: '#wyPag4', clickable: true }` |
| ④ 初始效果 cube | `effect: 'cube'` |

### 第 1 轮提示词

```
帮我写一个 Swiper 轮播的配置,要能自动播放,下面有圆点,切换效果用 cube。
```

### 第 1 轮 AI 回答

```js
var swiper4 = new Swiper('#wySw4', {
  loop: true,
  effect: 'cube',
  autoplay: { delay: 3000 },
  pagination: { el: '.swiper-pagination' }
});
```

**自检**:4 条需求只满足 2 条

- ① 通过
- ② 不通过:delay 是 3000 不是 3200;缺 `disableOnInteraction: false`,拖动后自动播放会停
- ③ 不通过:缺 `clickable: true`,圆点不可点;`el` 用了通用类名,和 `#wyPag4` 不匹配
- ④ 通过

### 第 2 轮提示词

```
你是前端工程师,请为页面里已有的轮播容器 #wySw4 生成一段 Swiper 11 初始化代码,
只输出一个 new Swiper(...),不要额外解释。必须逐条满足以下 4 条,并在每行后面用中文注释标出对应编号:

1. 无缝循环:loop: true;
2. 自动播放:每张停留正好 3200 毫秒,并且用户手动拖动后自动播放不能停止,
   即 autoplay: { delay: 3200, disableOnInteraction: false };
3. 分页器:使用页面里 id 为 #wyPag4 的元素,圆点必须可以点击跳转,
   即 pagination: { el: '#wyPag4', clickable: true };
4. 初始效果:effect: 'cube',切换速度 speed: 800。

输出前请自己核对:4 条需求是否都在代码里出现,参数值是否与上面写的完全一致。
```

### 第 2 轮 AI 回答

```js
var swiper4 = new Swiper('#wySw4', {
  loop: true,                                              // ① 无缝循环
  effect: 'cube',                                          // ④ 初始效果:立方体
  speed: 800,                                              // ④ 切换动画时长
  autoplay: {
    delay: 3200,                                           // ② 每张停留 3.2 秒
    disableOnInteraction: false                            // ② 手动拖动后继续自动播放
  },
  pagination: { el: '#wyPag4', clickable: true }           // ③ 圆点可点击
});
```

### 验证结果

粘贴进页面实测:`delay=3200`、`disableOnInteraction=false`(自动翻页持续)、圆点 5 个且可点击、容器类名 `swiper-cube`,四项全部通过。

答题页:[task1.html](task1.html)

---

## 任务二 · creative 仿写:电影墙

**目标**:读懂 `swiper/demo/257-effect-creative.html`,为演示四新增第 7 个按钮「creative 电影墙」。

### 关键提示词

```
请解释 Swiper creativeEffect 里 prev 和 next 分别控制什么,
translate / rotate / scale / opacity 各接受什么格式的取值,
并给出一段配置:上一张缩小左移并带角度、下一张放大右移进场的"电影墙"效果。
```

### 采用结果

```js
creativeEffect: {
  prev: { shadow: true, translate: ['-42%', 0, -260], rotate: [0, 0, -12], scale: 0.72, opacity: 0.5 },
  next: { shadow: true, translate: ['58%', 0, -80], rotate: [0, 0, 10], scale: 1.08, opacity: 0.95 }
}
```

**结论**:prev 决定上一张怎么"送出去",next 决定下一张怎么"迎进来";translate 管位置、rotate 管角度、scale 管大小。

答题页:[task2.html](task2.html)

---

## 任务三 · 综合创作 + 技术答辩

**目标**: ① 新增第六件展品「爱达·魔都号」(AI 生成 16:9 图片) ② 加一个课堂没讲的 Swiper 能力。

### 关键提示词(第 1 轮)

```
我在做一个"大国重器"轮播,只有 5 张图。帮我加一件新展品"爱达·魔都号",
再加一个 Swiper 的进阶功能,让页面更高级一点。
```

AI 给出:外链图片(`example.com`,404)、只有 `<img>` 的 slide、`mousewheel: true`(会抢整页滚动)。

### 关键提示词(第 2 轮)

```
按我的页面重新给方案,满足这些硬性条件:
① 新展品叫「爱达·魔都号」,说明写"2024 年 1 月首航 · 首艘国产大型邮轮";
② slide 结构必须和现有的一致:<div class="swiper-slide"> 里放 <img> + <div class="wy-cap">(h3 + p),
   图片用本地文件 swiper-imgs/aida.jpg;
③ 新增能力改用 keyboard,不要 mousewheel,并且必须限制只在轮播可见时响应;
④ 给出能直接粘进 createSwiper4() 的配置片段,并逐行解释每个参数。
```

### 采用结果

```js
keyboard: { enabled: true, onlyInViewport: true }
```

**结论**:`enabled` 控制开关,`onlyInViewport` 限定仅轮播可见时响应,避免页面滚到别处时误触。

答题页:[task3.html](task3.html)

---

## 课堂档案首页

```
帮我生成一个类似于 https://dada21234.github.io/wujunlong912/ 的网页,我的名字为张博鑫:
使用原生 HTML + CSS 编写,不使用任何 CDN 与框架;页面名称为 index.html,
主题为张博鑫的《高级网页设计》课堂实践;页面需要包含本目录下所有网页的超链接
(Swiper 轮播课程页、任务一、任务二、任务三、新闻排行榜),课堂目录中其余模块后续再增加;
整体风格保持纸感排版与编号目录;页面中同时展示这段提示词。
```

首页:[index.html](index.html)

---

## 移动端触摸交互 · 四关课堂实践

**课程页**:https://spontaneous-valkyrie-4e4229.netlify.app/mobile-events-lesson
**目标**:完成事件侦探(⭐)、手势卡片(⭐⭐)、图片查看器(⭐⭐⭐)、摇一摇(⭐⭐⭐⭐)四个任务,并整理答辩材料。

### 任务一 · 事件侦探(不写代码)

用手机 + Chrome 设备模式各跑一遍课程页第 3 节探针区,记录 5 种操作的事件顺序:

| 操作 | 事件顺序 |
| --- | --- |
| 单击 | touchstart → touchend → click |
| 向上拖动 | touchstart → touchmove × N → touchend |
| 向左快速滑 | touchstart → touchmove × N(帧数更少)→ touchend |
| 双指触摸 | 第 2 指触发新的 touchstart(touches.length=2,changedTouches 只有新增那根)→ touchmove × N → 两指先后 touchend |
| 长按后抬起 | touchstart →(600ms 内无 move)→ touchend → click |

结论:`touchmove` 次数 = 拖动时长 × 采样帧率;`click` 在 `touchend` 之后;只监听 `touchcancel` 正常抬手不会收尾,状态会卡死。
轨迹草图见答题页图 1。

### 任务二 · 手势卡片(⭐⭐)

**第 1 轮提示词**

```
帮我写一个手机左右滑动切换美食卡片的页面,要能滑动切换,加个过渡动画。
```

AI 给出的版本没有阈值、没有冷却、没有 `touch-action`,快速滑动会一次跳两张,拖动时页面还会跟着滚。

**第 2 轮提示词**

```
你是前端工程师,请生成 mobile-gesture.html,只输出完整代码,不要解释。必须逐条满足:
1、4 道中华美食卡片,含菜名、简介、渐变背景,底部显示"第 1/4 张",不需要图片;
2、监听 touchstart / touchend,touchend 里必须用 changedTouches[0] 算横向位移,阈值 40px;
3、左滑下一张、右滑上一张;第一张再往前 / 最后一张再往后,提示"已经是第一张 / 最后一张";
4、卡片容器加 touch-action: pan-y,保证纵向还能滚动页面;
5、切换加 0.3s 过渡动画;切换成功后加 300ms 冷却,防止快速连滑一次跳两张;
6、类名、id、JS 变量一律 wy_ 开头,文件头写张博鑫 / 24001010910,关键步骤写中文注释;
另外必须监听 touchcancel 清理状态。输出前逐条核对你是否都实现了。
```

**人工补强**:增加 `touchmove` 跟手(0.55 阻尼)和"位移太短"回弹提示,手感更自然。
成品:[mobile-gesture.html](mobile-gesture.html)

### 任务三 · 图片查看器(⭐⭐⭐)

**关键提示词**

```
在 mobile-zoom.html 实现图片查看器:双指 1x~4x 缩放、双击 1x/2x 切换、放大后单指拖动。
要求:以两指中点为缩放基准,不能跳;松手限制在边界内;1x 居中;
双击加 0.25s 过渡;容器 touch-action:none;旋转屏幕保留缩放状态。
给出核心公式并解释每一项,变量用 wy_ 开头。
```

**关键结论**:缩放不能只改 `scale`,要以起始帧为基准算 `t' = m − (s'/s0) × (m0 − t0)`,
让两指中点下的像素始终钉在手指下方;每帧结束统一 `wy_clamp()` 限边界。
成品:[mobile-zoom.html](mobile-zoom.html);配图 `swiper-imgs/zoom-dish.jpg` 由 AI 生成。

### 任务四 · 摇一摇抽菜谱(⭐⭐⭐⭐)

**关键提示词**

```
在 mobile-sensor.html 实现摇一摇抽今日菜谱:
1、devicemotion + accelerationIncludingGravity 算合成加速度,阈值约 18;
2、触发后 1.5 秒冷却,一次摇动只出一次结果;
3、随机菜谱 + 弹出动画;
4、没有 DeviceMotionEvent / 数据为 null / 2 秒无数据时,显示"当前设备不支持,请用手机打开",并提供"点我抽一次"降级按钮;
5、iOS 13+ 显示按钮触发 DeviceMotionEvent.requestPermission();
6、变量 wy_ 前缀,写明姓名学号,并说明为什么必须做降级。
```

**实际踩坑**:一次摇动会连续上报几十帧超过阈值,结果疯狂刷新;用阈值 + 1.5s 冷却 + 抽奖与判定分离解决。
成品:[mobile-sensor.html](mobile-sensor.html)

### 答题与答辩

四种任务的事件顺序、验收回答、轨迹草图、踩坑记录、评分维度对照与答辩 5 问,统一整理在:
[移动端触摸交互 · 四关答题与答辩](mobile-tasks.html)

---

## 综合项目 · BUFF 饰品交易平台（收录为目录第 11 项）

**日期**:2026-12-16　**大模型**:DeepSeek-V4.1-Flash

### 关键提示词

```
帮我把这个项目交到这里面（高级网页设计课堂档案 index.html）
```

### 处理思路

1. 原项目 `sanjiwangye` 是 Node.js + Express + MySQL 全栈,课堂档案是纯静态站点,无法直接跑后端;
2. 因此收录为**静态演示副本**:整份 `frontend/` 复制到 `buff-demo/`,80 个文件、图片全部本地,无任何 CDN;
3. 副本内 `js/zbx_common.js` 的 `ZBX_DEMO` 固定为 `true`,用内置示例数据渲染,不依赖 8910 端口后端,双击即可演示;
4. 课堂档案首页新增第 11 张目录卡片指向 `buff-demo/index.html`,收录数 10 → 11,原 Coming Soon 顺延为 12。

### 覆盖页面

首页四宫格 · 饰品市场列表 · 饰品详情 · 发现社区(轮播/赛事/帖子流) · 资讯详情 · 搜索 · 商店 · 库存 · 个人中心 · 登录注册 · 后台管理(概览/饰品/分类/资讯/用户)。

成品:[buff-demo/index.html](buff-demo/index.html)


