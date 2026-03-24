# 理想汽车品牌故事 - 拟真翻书网页

一个具有强沉浸感的品牌故事网页作品,采用拟真翻书交互设计。

## ✨ 核心特性

### 📖 拟真翻书体验
- **3D翻页动画**：模拟真实书籍的翻页效果
- **独立页面结构**：每个Part是独立的一页
- **页内滚动**：长内容支持纵向滚动阅读
- **平滑过渡**：0.8秒的缓动翻页动画

### 🎨 视觉设计
- **衬线字体**：
  - 中文：Noto Serif SC（优雅的宋体风格）
  - 英文：Cormorant Garamond（高端杂志风格）
- **纸张质感**：细微的纸纹理背景
- **精致排版**：
  - 首字下沉（Drop Cap）
  - 充足的留白空间
  - 精心调整的行高（2.0）和字间距
- **色彩系统**：
  - 纸张色：#f9f7f4（温暖的米白色）
  - 主文本：#2c2c2c（深灰色）
  - 强调色：#8b7355（优雅的棕色）

### 🎯 交互方式
1. **按钮点击**：底部导航按钮
2. **键盘操作**：← → 方向键
3. **滚轮翻页**：向上/向下滚动（带防抖）
4. **触摸滑动**：左右滑动（移动端）
5. **鼠标视差**：轻微的3D跟随效果

## 📁 项目结构

```
brand-story-book/
├── index.html          # HTML结构
├── style.css           # 样式定义
└── script.js           # 交互逻辑
```

## 🚀 使用方法

### 本地运行

1. 直接打开 `index.html` 文件：
   ```bash
   open index.html  # macOS
   # 或双击文件
   ```

2. 使用本地服务器（推荐）：
   ```bash
   # 使用 Python
   python -m http.server 8000

   # 使用 Node.js (http-server)
   npx http-server -p 8000
   ```
   然后访问 `http://localhost:8000`

### 在线部署

可以直接部署到：
- **Netlify**：拖放文件夹即可
- **Vercel**：连接 Git 仓库自动部署
- **GitHub Pages**：上传到 GitHub 仓库并开启 Pages

## 📱 响应式支持

- **桌面端**（>768px）：完整的翻书体验 + 鼠标视差效果
- **平板端**（768px）：优化的排版和字体大小
- **移动端**（<480px）：触摸滑动 + 紧凑布局

## 🎨 内容结构

### 封面
- 品牌标题
- 副标题
- 装饰元素
- 引导文案

### Part 1 - 百年情感
人类与车的百年关系 → 单向的爱 → 科技的使命

### Part 2 - 具身智能
从不在场到在场 → 感知与回应 → 生命的诞生

### Part 3 - 用户故事
150万用户的真实故事 → 关系的转变 → 新的可能

### Part 4 - 未来承诺
11年的积累 → L9 Livis → 具身智能生态

## 🛠️ 技术细节

### 核心技术栈
- **HTML5**：语义化结构
- **CSS3**：3D变换、过渡动画、自定义滚动条
- **Vanilla JavaScript**：原生JS实现，无依赖

### 关键特性实现

#### 1. 翻页动画
```css
transform: rotateY(180deg);
transition: all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1);
backface-visibility: hidden;
```

#### 2. 纸张质感
```css
background-image: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0,0,0,0.01) 2px,
    rgba(0,0,0,0.01) 4px
);
```

#### 3. 内容淡入动画
每个段落依次淡入，增强阅读节奏感

#### 4. 鼠标视差效果
轻微的3D跟随，增加沉浸感

### 性能优化
- **预加载下一页**：使用 Intersection Observer
- **防抖处理**：滚轮事件防抖（150ms）
- **懒加载**：使用 requestIdleCallback 加载非关键资源
- **硬件加速**：使用 transform 和 opacity 实现动画

### 无障碍支持
- **ARIA标签**：为每个页面添加语义化标签
- **键盘导航**：完整的键盘操作支持
- **焦点管理**：页面切换时自动管理焦点
- **语义化HTML**：使用正确的HTML5标签

## 🎯 设计理念

### 排版原则
1. **节奏感**：通过首字下沉、段落间距创造阅读节奏
2. **层次感**：不同类型内容使用不同的视觉处理
3. **呼吸感**：充足的留白让内容有呼吸空间

### 交互原则
1. **直观性**：多种交互方式，用户可自由选择
2. **流畅性**：0.8秒的翻页动画，既不太快也不太慢
3. **反馈性**：按钮状态、页面指示器提供清晰反馈

### 美学原则
1. **克制**：不过度使用动画和特效
2. **优雅**：选择高品质的字体和色彩
3. **质感**：通过细节营造真实的书籍感受

## 🔧 自定义配置

### 修改颜色
在 `style.css` 的 `:root` 中修改：
```css
:root {
    --color-paper: #f9f7f4;        /* 纸张颜色 */
    --color-text-primary: #2c2c2c; /* 主文本颜色 */
    --color-accent: #8b7355;       /* 强调色 */
}
```

### 修改动画时长
在 `style.css` 中搜索 `transition` 和 `animation-delay`

### 修改字体
在 `style.css` 的 `@import` 中更换 Google Fonts

## 📊 浏览器兼容性

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ iOS Safari 14+
- ✅ Android Chrome 90+

## 📝 更新内容

只需在 `index.html` 中修改对应 Part 的内容即可，排版样式会自动应用。

## 🎁 特别说明

### 字体加载
使用 Google Fonts，首次加载可能稍慢，建议：
1. 使用本地字体文件
2. 或添加字体预加载：
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

### 移动端优化
移动端自动禁用鼠标视差效果，使用触摸滑动翻页。

## 💡 灵感来源

- 高端杂志排版（Monocle、Kinfolk）
- 出版书籍设计（企鹅出版社、New Directions）
- 品牌叙事（Apple、Tesla）
- 交互设计（Page Flip 效果）

## 📧 反馈建议

如有任何问题或建议，欢迎反馈！

---

**🚗 理想汽车 × 品牌故事**

*给车赋予生命——让它感知你，回应你，陪伴你。*
