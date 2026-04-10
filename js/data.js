/**
 * 洛恩工具网 · 资源数据
 * 来源：语雀《工作资源》文档（完整版）
 * 图片：images/document_image_rId{N}.png（来自 docx 导出）
 */

// ──────────────────────────────────────────────
// 首页模块入口
// ──────────────────────────────────────────────
const modules = [
  {
    id: 'work',
    icon: '📦',
    name: '工作资源',
    desc: '产品社区 · 图标库 · 素材 · AI工具 · 效率工具 · 配色 · 字体……',
    url: 'work.html',
    color: '#6366f1',
    stat: '151 个网站 · 16 个分类'
  },
  {
    id: 'interview',
    icon: '🎯',
    name: 'PM 面经',
    desc: '产品感知 · 数据分析 · 产品设计 · 战略竞品 · AI产品，每小时刷新推荐',
    url: 'interview.html',
    color: '#0a0a0a',
    stat: '23 道题 · 8 大类 · 每小时更新'
  }
];

// ──────────────────────────────────────────────
// 工作资源数据（完整 · 14 大分类 · 100+ 站点）
// img 路径相对于 work.html 所在目录
// ──────────────────────────────────────────────
const workResources = [
  {
    cat: '产品社区',
    icon: '💬',
    sites: [
      {
        name: 'PMCAFF 互联网产品社区',
        url: 'https://www.pmcaff.com/',
        desc: '国内最活跃的产品经理社区，产品设计、需求分析、行业动态。',
        img: 'images/document_image_rId5.png',
        tags: ['产品经理', '社区']
      },
      {
        name: '人人都是产品经理',
        url: 'https://www.woshipm.com/',
        desc: '产品经理学习、交流、分享平台，涵盖产品策略、用研、运营。',
        img: 'images/document_image_rId7.png',
        tags: ['产品经理', '学习']
      },
      {
        name: '优设网 · 产品细节猎人',
        url: 'https://www.uisdc.com/hunter',
        desc: '互联网产品有趣功能细节收集站。',
        img: 'images/document_image_rId9.png',
        tags: ['产品', '细节']
      }
    ]
  },

  {
    cat: '数据/报告',
    icon: '📊',
    sites: [
      {
        name: '蒲公英 · 免费内测分发',
        url: 'https://www.pgyer.com/',
        desc: '免费的内测分发平台，用于 iOS 企业包分发 / iOS 内测分发。',
        img: 'images/document_image_rId11.png',
        tags: ['测试分发', 'iOS']
      },
      {
        name: '研报客',
        url: 'https://www.yanbaoke.com/index',
        desc: '行业研究报告一站式查阅平台。',
        img: 'images/document_image_rId13.png',
        tags: ['研报', '行业']
      },
      {
        name: '七麦数据',
        url: 'https://www.qimai.cn/rank',
        desc: '监测 APP 各商店应用上架 / 下载 / 评分数据与榜单。',
        img: 'images/document_image_rId15.png',
        tags: ['APP数据', '榜单']
      },
      {
        name: '点点数据',
        url: 'https://app.diandian.com/rank/android/',
        desc: '监测 APP 各商店应用上架 / 下载 / 评分数据与榜单（安卓）。',
        img: 'images/document_image_rId17.png',
        tags: ['APP数据', '安卓']
      },
      {
        name: '百度指数',
        url: 'https://index.baidu.com/v2/index.html',
        desc: '百度搜索关键词趋势数据分析平台。',
        img: 'images/document_image_rId19.png',
        tags: ['关键词', '趋势']
      },
      {
        name: '站长指数',
        url: 'https://index.chinaz.com/',
        desc: '网站相关指数查询工具。',
        img: 'images/document_image_rId21.png',
        tags: ['网站分析', '数据']
      },
      {
        name: '360趋势',
        url: 'https://trends.so.com/',
        desc: '360趋势大数据分享平台，洞察搜索热点。',
        img: 'images/document_image_rId23.png',
        tags: ['趋势', '大数据']
      },
      {
        name: '友盟',
        url: 'https://workbench.umeng.com/allapp',
        desc: 'APP 常用第三方 SDK 通用数据与埋点数据平台。',
        img: 'images/document_image_rId25.png',
        tags: ['埋点', 'SDK']
      },
      {
        name: '百度统计',
        url: 'https://tongji.baidu.com/',
        desc: 'WEB 网页 / H5 数据接入统计监测工具。',
        img: 'images/document_image_rId27.png',
        tags: ['统计', '网页']
      },
      {
        name: '艾瑞咨询',
        url: 'https://www.iresearch.com.cn/',
        desc: '产业研究报告，互联网行业深度分析。',
        img: 'images/document_image_rId29.png',
        tags: ['研报', '行业']
      },
      {
        name: '第八区 · iOS 企业签名检测',
        url: 'https://www.dibaqu.com/utils/certificate',
        desc: 'iOS 企业签名在线检测工具。',
        img: 'images/document_image_rId31.png',
        tags: ['iOS', '签名检测']
      }
    ]
  },

  {
    cat: '图标库',
    icon: '🔷',
    sites: [
      {
        name: '阿里巴巴矢量图标库 iconfont',
        url: 'https://www.iconfont.cn/',
        desc: '海量免费矢量图标下载，支持多格式导出。',
        img: 'images/document_image_rId33.png',
        tags: ['图标', '免费']
      },
      {
        name: 'iconoir · 高品质免费图标库',
        url: 'https://iconoir.com/',
        desc: '高品质的开源 SVG 图标库，简洁现代风格。',
        img: 'images/document_image_rId35.png',
        tags: ['图标', 'SVG', '开源']
      },
      {
        name: 'IconPark · 字节图标插画库',
        url: 'https://iconpark.oceanengine.com/official',
        desc: '字节跳动出品，丰富的图标与插画资源。',
        img: 'images/document_image_rId37.png',
        tags: ['图标', '插画', '字节']
      },
      {
        name: 'LineIcons · 线条图标库',
        url: 'https://lineicons.com/',
        desc: '精美的线条风格图标库，免费可商用。',
        img: 'images/document_image_rId39.png',
        tags: ['图标', '线条']
      },
      {
        name: 'Simple Icons · 免费SVG图标',
        url: 'https://simpleicons.org/',
        desc: '2000+ 品牌 SVG 图标，全部免费使用。',
        img: 'images/document_image_rId41.png',
        tags: ['品牌图标', 'SVG', '免费']
      },
      {
        name: 'Flaticon · 矢量图标和贴纸',
        url: 'https://www.flaticon.com/',
        desc: '海量矢量图标与贴纸，支持 PNG/SVG/EPS 下载。',
        img: 'images/document_image_rId43.png',
        tags: ['图标', '贴纸']
      },
      {
        name: 'Storyset · 免费可商用插画素材',
        url: 'https://storyset.com/',
        desc: '免费可商用插画素材，支持配置和简单动画。',
        img: 'images/document_image_rId45.png',
        tags: ['插画', '免费', '动画']
      }
    ]
  },

  {
    cat: 'UI 组件库',
    icon: '🧩',
    sites: [
      {
        name: 'TDesign React Mobile · 腾讯',
        url: 'https://tdesign.tencent.com/mobile-react/components/tab-bar',
        desc: '腾讯 UI 组件库，配套工具完善，设计工整，文档清晰。',
        img: 'images/document_image_rId47.png',
        tags: ['UI组件', '腾讯', 'React']
      },
      {
        name: 'Ant Design Mobile · 阿里',
        url: 'https://mobile.ant.design/zh/components/image-viewer',
        desc: '阿里前端 UI 库，面向移动端的 React 组件。',
        img: 'images/document_image_rId49.png',
        tags: ['UI组件', '阿里', '移动端']
      },
      {
        name: 'Ant Design · 企业级 UI',
        url: 'https://4x-ant-design.antgroup.com/components/menu-cn/',
        desc: '企业级 UI 设计语言和 React 组件库，面向中后台。',
        img: 'images/document_image_rId51.png',
        tags: ['UI组件', '中后台', 'React']
      }
    ]
  },

  {
    cat: '素材网',
    icon: '🎨',
    sites: [
      {
        name: '产品经理原型素材库',
        url: 'https://www.axureshop.com/',
        desc: '支持任意行业搜索与原型预览的 Axure 素材库。',
        img: 'images/document_image_rId53.png',
        tags: ['原型', 'Axure', '素材']
      },
      {
        name: "macOSicons",
        url:  "https://macosicons.com/",
        desc: "免费的macOS风格图标",
        img:  "images/user/user_1773728205902.png",
        tags: ["macOS风格","图标"],
      },
      {
        name: '花瓣 · 设计灵感库',
        url: 'https://huaban.com/follow',
        desc: '设计灵感收集与分享平台，素材图库。',
        img: 'images/document_image_rId55.png',
        tags: ['设计灵感', '素材']
      },
      {
        name: '觅元素 · 免费素材下载',
        url: 'https://www.51yuansu.com/beijing/',
        desc: '免费素材下载网，每日限量下载。',
        img: 'images/document_image_rId57.png',
        tags: ['素材', '免费']
      },
      {
        name: 'Streamline Emojis · 免费Emoji图标库',
        url: 'https://www.streamlinehq.com/emojis/freebies-freemojis',
        desc: '高质量免费 Emoji 图标，支持多种格式。',
        img: 'images/document_image_rId59.png',
        tags: ['Emoji', '图标', '免费']
      },
      {
        name: 'emojis.click · AI文字转Emoji',
        url: 'https://emojis.click/zh',
        desc: '用 AI 找到最适合的表情，文字转 emoji 工具。',
        img: 'images/document_image_rId61.png',
        tags: ['Emoji', 'AI']
      },
      {
        name: 'Collect UI · UI设计灵感库',
        url: 'https://collectui.com/',
        desc: '按分类区分的 UI 灵感库，日常 UI 灵感来源。',
        img: 'images/document_image_rId63.png',
        tags: ['UI灵感', '分类']
      },
      {
        name: 'SaaS Landing Page · 660个官网案例',
        url: 'https://saaslandingpage.com/',
        desc: '660 个优质官网落地页案例，by Cruip。',
        img: 'images/document_image_rId65.png',
        tags: ['落地页', '案例']
      },
      {
        name: '美叶 · APP参考灵感集',
        url: 'https://www.meiye.art/inspiration/1/1461',
        desc: 'APP 界面参考灵感集合，分类清晰。',
        img: 'images/document_image_rId67.png',
        tags: ['APP', '灵感']
      },
      {
        name: '可视化平台优秀项目案例',
        url: 'https://anov.cucloud.cn/anov-projects/',
        desc: '可视化平台优秀项目案例展示。',
        img: 'images/document_image_rId69.png',
        tags: ['可视化', '案例']
      },
      {
        name: '即时设计 · 资源广场',
        url: 'https://js.design/square',
        desc: '即时设计资源广场，成品作品与素材下载。',
        img: 'images/document_image_rId71.png',
        tags: ['设计资源', '成品']
      },
      {
        name: 'Figma Community · 成品作品',
        url: 'https://www.figma.com/community',
        desc: 'Figma 社区，设计文件、插件、模板一站下载。',
        img: 'images/document_image_rId73.png',
        tags: ['Figma', '模板']
      },
      {
        name: 'MasterGo Community · 蓝湖',
        url: 'https://mastergo.com/community/',
        desc: '蓝湖 MasterGo 设计社区，成品作品展示。',
        img: 'images/document_image_rId75.png',
        tags: ['设计社区', '模板']
      },
      {
        name: 'UINote · APP完整UI截图库',
        url: 'https://uinotes.com/',
        desc: '完整 UI 截图，线上 APP 模块截图参考。',
        img: 'images/document_image_rId77.png',
        tags: ['APP截图', '参考']
      },
      {
        name: '站酷 · 设计作品平台',
        url: 'https://www.zcool.com.cn/',
        desc: '设计作品与设计教程互动平台。',
        img: 'images/document_image_rId79.png',
        tags: ['设计', '作品', '教程']
      },
      {
        name: '致设计 · 设计交流平台',
        url: 'https://www.zhisheji.com/',
        desc: '设计作品教程交流平台。',
        img: 'images/document_image_rId81.png',
        tags: ['设计', '交流']
      },
      {
        name: '学UI网 · UI设计学习平台',
        url: 'https://www.xueui.cn/',
        desc: 'UI 设计师学习教程平台，系统成体系。',
        img: 'images/document_image_rId83.png',
        tags: ['UI学习', '教程']
      },
      {
        name: '优设 · 设计师交流平台',
        url: 'https://www.uisdc.com/',
        desc: '设计师交流学习平台，资讯与教程。',
        img: 'images/document_image_rId85.png',
        tags: ['设计', '资讯']
      },
      {
        name: '优优教程网 · 免费自学软件',
        url: 'https://uiiiuiii.com/',
        desc: '免费自学软件教程网，UI/PS/AE 等。',
        img: 'images/document_image_rId87.png',
        tags: ['教程', '免费']
      },
      {
        name: 'UI中国 · 用户体验设计平台',
        url: 'https://www.ui.cn/',
        desc: '用户体验设计平台，UI 作品与资讯。',
        img: 'images/document_image_rId89.png',
        tags: ['UI', '用户体验']
      },
      {
        name: '数字像素 · 可视化作品素材网',
        url: 'https://www.shuzixs.com/#/home/',
        desc: '可视化作品与素材网站。',
        img: 'images/document_image_rId91.png',
        tags: ['可视化', '素材']
      },
      {
        name: '堆友 · 3D人物头像场景编辑',
        url: 'https://d.design/editor?pageType=avatar&materialId=PJjCwCaN0z',
        desc: '3D 人物头像场景编辑创造工具。',
        img: 'images/document_image_rId93.png',
        tags: ['3D', '头像', '设计']
      },
      {
        name: '按颜色查网页设计素材',
        url: 'https://aiyoubucuo.com/202406.html',
        desc: '根据颜色查看网页设计素材。',
        img: 'images/document_image_rId95.png',
        tags: ['配色', '素材']
      },
      {
        name: 'color4bg · 艺术背景生成工具',
        url: 'https://www.color4bg.com/zh-hans/',
        desc: '艺术背景生成工具，生成炫彩动态背景。',
        img: 'images/document_image_rId97.png',
        tags: ['背景生成', '配色']
      },
      {
        name: 'abtest.design · A/B Test结果收集',
        url: 'https://abtest.design/',
        desc: '界面 A/B Test 结果收集与参考。',
        img: 'images/document_image_rId99.png',
        tags: ['AB测试', '设计']
      },
      {
        name: 'GoodUI · A/B Test结果收集',
        url: 'https://goodui.org/',
        desc: '界面 A/B Test 结果收集，设计决策参考。',
        img: 'images/document_image_rId101.png',
        tags: ['AB测试', '设计']
      },
      {
        name: '吆喝科技 A/B Test 案例',
        url: 'https://www.niutoushe.com/tag/%e5%90%86%e5%96%9d%e7%a7%91%e6%8a%80',
        desc: '吆喝科技 AB Test 实战案例收集。',
        img: 'images/document_image_rId103.png',
        tags: ['AB测试', '案例']
      },
      {
        name: '在图片上添加文字 · behind',
        url: 'https://behind.rudrashah.in/dashboard',
        desc: '在图片上添加深度效果文字，生成适合发社交媒体的图片，永久免费。',
        img: 'images/document_image_rId105.png',
        tags: ['图片工具', '文字特效']
      },
      {
        name: 'Postspark · 设备样机截图',
        url: 'https://postspark.app/templates',
        desc: '设备模型和社交平台模型截图样机生成。',
        img: 'images/document_image_rId107.png',
        tags: ['样机', '截图']
      },
      {
        name: 'IconCraft · iOS 26应用图标展示',
        url: 'https://iconcraft.app/app-icon-mockup/',
        desc: '生成美观的 iOS 26 应用图标展示样机。',
        img: 'images/document_image_rId109.png',
        tags: ['iOS', '图标', '样机']
      },
      {
        name: 'better-gradient · 渐变背景生成',
        url: 'https://better-gradient.com/editor',
        desc: '一款好用的渐变背景生成工具，可视化编辑。',
        img: 'images/document_image_rId111.png',
        tags: ['渐变', '背景', '工具']
      }
    ]
  },

  {
    cat: '配色网',
    icon: '🎨',
    sites: [
      {
        name: '全能配色在线工具箱',
        url: 'https://www.ysdaima.com/tools/color-scheme-generator/',
        desc: '全能配色在线工具箱，多种配色方案生成。',
        img: 'images/document_image_rId113.png',
        tags: ['配色', '工具箱']
      },
      {
        name: 'mycolor.space · 主色配色生成',
        url: 'https://mycolor.space/',
        desc: '选取主色即可一键生成优秀的配色方案。',
        img: 'images/document_image_rId115.png',
        tags: ['配色', '生成器']
      },
      {
        name: 'Shades · AI配色方案生成',
        url: 'https://shades.toolstack.run/',
        desc: '基于 AI 的配色方案快速生成工具。',
        img: 'images/document_image_rId117.png',
        tags: ['AI', '配色']
      },
      {
        name: '配色卡 · 智能配色网',
        url: 'https://peiseka.com/zhinengpeise.html',
        desc: '智能配色网，AI 辅助生成专业配色方案。',
        img: 'images/document_image_rId119.png',
        tags: ['配色', 'AI']
      },
      {
        name: 'UIColors · Colors配色网',
        url: 'https://uicolors.app/create',
        desc: 'UI 配色生成工具，快速生成 Tailwind 色板。',
        img: 'images/document_image_rId121.png',
        tags: ['配色', 'Tailwind']
      },
      {
        name: 'GoodPalette · 在线配色生成器',
        url: 'https://goodpalette.io/',
        desc: '在线配色生成器，优质色彩搭配方案。',
        img: 'images/document_image_rId123.png',
        tags: ['配色', '生成器']
      }
    ]
  },

  {
    cat: '字体网',
    icon: '✏️',
    sites: [
      {
        name: '字体天下',
        url: 'https://www.fonts.net.cn/commercial-free/fonts-zh-1.html',
        desc: '免费商用中文字体大全，分类清晰。',
        img: 'images/document_image_rId126.png',
        tags: ['字体', '中文', '免费']
      },
      {
        name: '字库星球',
        url: 'https://www.mfonts.cn/',
        desc: '字库星球，海量字体资源下载站。',
        img: 'images/document_image_rId128.png',
        tags: ['字体', '字库']
      },
      {
        name: '免费可商用字体大全',
        url: 'https://ziyouziti.com/index-index-all.html',
        desc: '自由字体，免费可商用字体合集大全。',
        img: 'images/document_image_rId130.png',
        tags: ['字体', '免费', '商用']
      },
      {
        name: '优设字体导航',
        url: 'https://hao.uisdc.com/font/',
        desc: '优设出品的字体导航，精选字体资源。',
        img: 'images/document_image_rId132.png',
        tags: ['字体', '导航']
      },
      {
        name: '字体搬运工',
        url: 'https://font.sucai999.com/',
        desc: '免费商用字体下载，持续更新。',
        img: 'images/document_image_rId134.png',
        tags: ['字体', '免费']
      },
      {
        name: '识字网 · 图片识字体',
        url: 'https://www.likefont.com/',
        desc: '上传图片自动识别字体名称。',
        img: 'images/document_image_rId136.png',
        tags: ['字体识别', '工具']
      },
      {
        name: '找字体网',
        url: 'https://zfont.cn/',
        desc: '免费商用中文字体合集，快速查找。',
        img: 'images/document_image_rId138.png',
        tags: ['字体', '免费', '中文']
      },
      {
        name: '1001 Fonts · 英文字体库',
        url: 'https://www.1001fonts.com/',
        desc: '超过 1001 款英文字体，免费下载。',
        img: 'images/document_image_rId140.png',
        tags: ['英文字体', '免费']
      },
      {
        name: 'exping · 自定义绘制地图路线',
        url: 'https://exping.world/',
        desc: '在地图上呈现无限可能，自定义绘制地图路线网站。',
        img: 'images/document_image_rId142.png',
        tags: ['地图', '可视化']
      }
    ]
  },

  {
    cat: '效率工具',
    icon: '⚡',
    sites: [
      {
        name: 'ImagesTool · 无需上传的在线图片处理',
        url: 'https://imagestool.com/zh_CN/',
        desc: '无需上传文件也可在线处理图片，保护隐私。',
        img: 'images/document_image_rId144.png',
        tags: ['图片处理', '隐私']
      },
      {
        name: 'Kimi · 文档内容AI总结',
        url: 'https://kimi.moonshot.cn/',
        desc: 'AI 文档助手，快速总结超长文档内容。',
        img: 'images/document_image_rId146.png',
        tags: ['AI', '文档', '总结']
      },
      {
        name: '图片转矢量图',
        url: 'https://img.logosc.cn/vectorize',
        desc: 'AI 一键将位图转为矢量图格式。',
        img: 'images/document_image_rId148.png',
        tags: ['矢量图', 'AI', '工具']
      },
      {
        name: 'Upscale.media · 图片AI放大',
        url: 'https://www.upscale.media/zh/upload',
        desc: 'AI 一键放大图片，提升分辨率。',
        img: 'images/document_image_rId150.png',
        tags: ['图片放大', 'AI']
      },
      {
        name: 'Upscayl · 图片放大工具',
        url: 'https://www.upscayl.org/#download',
        desc: '本地图片一键放大工具，AI 超分辨率。',
        img: 'images/document_image_rId152.png',
        tags: ['图片放大', '本地']
      },
      {
        name: 'iLovePDF · PDF压缩',
        url: 'https://www.ilovepdf.com/zh-cn',
        desc: 'PDF 压缩、合并、转换等多功能工具。',
        img: 'images/document_image_rId163.png',
        tags: ['PDF', '压缩']
      },
      {
        name: 'PDFdo · PDF转图片',
        url: 'http://www.pdfdo.com/pdf-to-image.aspx',
        desc: 'PDF 转图片在线工具，支持多种格式输出。',
        img: 'images/document_image_rId165.png',
        tags: ['PDF', '图片转换']
      },
      {
        name: 'BoolPic Toolkit · 抠图',
        url: 'https://boolpic.fun/background-remover',
        desc: 'AI 一键智能抠图，去除图片背景。',
        img: 'images/document_image_rId167.png',
        tags: ['抠图', 'AI']
      },
      {
        name: '在线视频压缩 · Apowersoft',
        url: 'https://www.apowersoft.cn/compress-video-online',
        desc: '免费在线视频压缩工具，快速减小视频体积。',
        img: 'images/document_image_rId169.png',
        tags: ['视频压缩', '在线']
      },
      {
        name: '设计走查 · 设计日常自查流程',
        url: 'http://dc.uxlib.net/#top',
        desc: '设计走查流程指南，设计日常自检清单。',
        img: 'images/document_image_rId171.png',
        tags: ['设计走查', '流程']
      },
      {
        name: 'Palette · 黑白转彩色',
        url: 'https://palette.fm/',
        desc: '一键将黑白图像转为彩色，AI 上色神器。',
        img: 'images/document_image_rId173.png',
        tags: ['AI上色', '图片处理']
      },
      {
        name: '图标工厂 · 一键生成APP图标',
        url: 'https://icon.wuruihong.com/#/ios',
        desc: '一键生成 APP 所有尺寸的启动图标。',
        img: 'images/document_image_rId175.png',
        tags: ['APP图标', 'iOS']
      },
      {
        name: '像素蒸发 · 免费图片压缩',
        url: 'https://moonvy.com/apps/PxEvapo/',
        desc: '免费在线图片压缩工具，压缩效果出色。',
        img: 'images/document_image_rId177.png',
        tags: ['图片压缩', '免费']
      },
      {
        name: '奇迹秀工具箱 · 设计工具下载',
        url: 'https://www.qijishow.com/down/',
        desc: '设计师的工具全家桶，各类设计软件资源下载。',
        img: 'images/document_image_rId179.png',
        tags: ['工具下载', '设计']
      },
      {
        name: 'TinyPNG · PNG图片压缩',
        url: 'https://tinypng.com/',
        desc: '高质量 PNG 压缩工具，体积小画质好。',
        img: 'images/document_image_rId181.png',
        tags: ['图片压缩', 'PNG']
      },
      {
        name: '找Figma插件 · Moonvy',
        url: 'https://moonvy.com/apps/find-figma/',
        desc: 'Figma 插件搜索发现工具。',
        img: 'images/document_image_rId183.png',
        tags: ['Figma', '插件']
      },
      {
        name: 'MagicEraser · 快速去除画面元素',
        url: 'https://www.magiceraser.io/',
        desc: 'AI 快速去除画面中不需要的元素。',
        img: 'images/document_image_rId185.png',
        tags: ['AI', '去水印', '图片']
      },
      {
        name: 'RPDC · 52个设计原则',
        url: 'https://rpdc.xiaohongshu.com/52-design-principles',
        desc: '小红书出品，52 个设计原则可视化解读。',
        img: 'images/document_image_rId187.png',
        tags: ['设计原则', '学习']
      },
      {
        name: 'hue.tools · 在线配色工具箱',
        url: 'https://hue.tools/?format=hex',
        desc: '快速找到配色灵感与方案，色彩分析工具。',
        img: 'images/document_image_rId189.png',
        tags: ['配色', '工具']
      },
      {
        name: 'Experte · AI抠图',
        url: 'https://www.experte.com/background-remover',
        desc: 'AI 一键去除图片背景抠图工具。',
        img: 'images/document_image_rId191.png',
        tags: ['抠图', 'AI', '免费']
      },
      {
        name: '证件照生成工具 · HivisionID',
        url: 'https://huggingface.co/spaces/TheEeeeLin/HivisionIDPhotos',
        desc: 'AI 证件照在线生成工具，免费使用。',
        img: 'images/document_image_rId193.png',
        tags: ['证件照', 'AI']
      },
      {
        name: '鸭力巨大 · 图片压缩',
        url: 'https://www.yalijuda.com/',
        desc: '即用即走的图片压缩工具，快速高效。',
        img: 'images/document_image_rId195.png',
        tags: ['图片压缩', '工具']
      },
      {
        name: 'Toonme · 照片转卡通风格',
        url: 'https://toonme.com/',
        desc: '照片一键转换卡通风格，AI 画风变换。',
        img: 'images/document_image_rId197.png',
        tags: ['AI', '卡通', '图片']
      },
      {
        name: 'favicon.io · 网站图标生成',
        url: 'https://favicon.io/',
        desc: '网站标题图标生成转换器，多格式支持。',
        img: 'images/document_image_rId199.png',
        tags: ['favicon', '图标生成']
      },
      {
        name: '有籍 · 设计师小册子',
        url: 'https://youji.pro/',
        desc: '帮助设计师提升技能和创新想法的小册子。',
        img: 'images/document_image_rId201.png',
        tags: ['设计', '学习']
      },
      {
        name: 'bodymovin · AE导出lottie教程',
        url: 'https://zhuanlan.zhihu.com/p/34700530',
        desc: 'AE 导出 lottie 动画插件教程指南。',
        img: 'images/document_image_rId203.png',
        tags: ['动效', 'Lottie', 'AE']
      },
      {
        name: 'LookAE · AE插件库',
        url: 'https://www.lookae.com/',
        desc: '下载 AE 用到的插件与资源合集。',
        img: 'images/document_image_rId205.png',
        tags: ['AE插件', '资源']
      },
      {
        name: 'SVGA · 动效文件插件',
        url: 'https://svga.io/intro.html',
        desc: 'SVGA 制作插件与 SVGA 文件预览网。',
        img: 'images/document_image_rId207.png',
        tags: ['动效', 'SVGA']
      },
      {
        name: 'SVG Factory · SVG压缩工具',
        url: 'https://svg-factory.vercel.app/',
        desc: 'SVG 压缩优化工具，减小文件体积。',
        img: 'images/document_image_rId209.png',
        tags: ['SVG', '压缩']
      },
      {
        name: 'PAG · 腾讯动效输出方案',
        url: 'https://pag.art/docs/home.html',
        desc: '腾讯自创动效文件输出解决方案，PAG 格式。',
        img: 'images/document_image_rId211.png',
        tags: ['动效', '腾讯', 'PAG']
      },
      {
        name: 'AI提示词翻译 · Moonvy',
        url: 'https://moonvy.com/apps/ops/',
        desc: '一键翻译 AIGC 提示词，AI 生图所用提示词翻译网站。',
        img: 'images/document_image_rId213.png',
        tags: ['AI', '提示词', '翻译']
      },
      {
        name: '好用网站合集 · ToolLight',
        url: 'https://toolight.cn/data/site',
        desc: '生活趣味、租房、教材等好用网站合集。',
        img: 'images/document_image_rId215.png',
        tags: ['工具', '合集']
      },
      {
        name: '临时邮箱',
        url: 'http://24mail.chacuo.net/',
        desc: '免费临时邮箱，注册账号无需真实邮箱。',
        img: 'images/document_image_rId217.png',
        tags: ['邮箱', '隐私']
      },
      {
        name: '网址转二维码图片',
        url: 'https://qr.windliang.wang',
        desc: '网址转成一张包含二维码、网站标题和简介的图片。',
        img: 'images/document_image_rId219.png',
        tags: ['二维码', '工具']
      },
      {
        name: 'MockupPhone · 免费在线样机',
        url: 'https://mockuphone.com/type/all/',
        desc: '免费的在线设备样机生成工具。',
        img: 'images/document_image_rId221.png',
        tags: ['样机', '免费']
      },
      {
        name: 'MockupWorld · 样机网站',
        url: 'https://www.mockupworld.co/all-mockups/',
        desc: '丰富的设备样机下载，高质量免费素材。',
        img: 'images/document_image_rId223.png',
        tags: ['样机', '素材']
      },
      {
        name: 'Webp转GIF',
        url: 'https://www.webp.to/gif/',
        desc: 'Webp 格式转 GIF 动图在线工具。',
        img: 'images/document_image_rId225.png',
        tags: ['格式转换', 'GIF']
      },
      {
        name: 'Convertio · GIF转Webp',
        url: 'https://convertio.co/zh/',
        desc: 'GIF 转 Webp 等多种格式在线转换。',
        img: 'images/document_image_rId227.png',
        tags: ['格式转换', 'Webp']
      },
      {
        name: 'MNGGifLab · 视频转GIF',
        url: 'https://www.mnggiflab.com/product/video-to-gif',
        desc: '视频转 GIF、压缩 GIF 在线工具。',
        img: 'images/document_image_rId229.png',
        tags: ['视频', 'GIF', '工具']
      },
      {
        name: 'uugai · 一键LOGO在线制作',
        url: 'https://www.uugai.com/',
        desc: '免费的一键 LOGO 在线设计制作工具。',
        img: 'images/document_image_rId231.png',
        tags: ['LOGO', '设计', '免费']
      },
      {
        name: 'C1N · 短链接与二维码',
        url: 'https://www.c1n.cn/',
        desc: '微信小程序链接转二维码、链接转二维码工具。',
        img: 'images/document_image_rId233.png',
        tags: ['短链接', '二维码']
      },
      {
        name: 'Mac读写NTFS开源工具',
        url: 'https://www.ruanyifeng.com/blog/2026/01/weekly-issue-381.html',
        desc: '让 Mac 电脑读写 NTFS 磁盘的开源工具介绍。',
        img: 'images/document_image_rId235.png',
        tags: ['Mac', 'NTFS', '开源']
      }
    ]
  },

  {
    cat: '办公软件',
    icon: '💼',
    sites: [
      {
        name: '通义听悟 · 语音转文字',
        url: 'https://tingwu.aliyun.com/home',
        desc: '阿里语音转文字，可将播客链接实时转为文字稿，识别人声。',
        img: 'images/document_image_rId237.png',
        tags: ['语音转文字', 'AI', '阿里']
      },
      {
        name: '图书下载库',
        url: 'https://book.tmzn.top/',
        desc: '电子图书搜索与下载平台。',
        img: 'images/document_image_rId239.png',
        tags: ['电子书', '下载']
      },
      {
        name: 'LookScanned · PDF转扫描件',
        url: 'https://zh.lookscanned.io/scan',
        desc: 'PDF 转扫描件网站，模拟真实扫描效果。',
        img: 'images/document_image_rId241.png',
        tags: ['PDF', '扫描件']
      }
    ]
  },

  {
    cat: '前端',
    icon: '💻',
    sites: [
      {
        name: 'bi.cool · 实时预览HTML/CSS',
        url: 'https://bi.cool/bi',
        desc: '在线实时预览 HTML、CSS 代码效果工具。',
        img: 'images/document_image_rId243.png',
        tags: ['前端', '在线工具']
      },
      {
        name: 'ChatUI · 对话式交互设计系统',
        url: 'https://chatui.io/components/typing-bubble',
        desc: '达摩院阿里小蜜孵化的对话式界面组件，支持深色模式和响应式布局。',
        img: 'images/document_image_rId245.png',
        tags: ['UI组件', '对话', '阿里']
      },
      {
        name: '在线饼图制作工具',
        url: 'https://33tool.com/chart_pie/',
        desc: '在线饼图制作工具，快速生成图表。',
        img: 'images/document_image_rId247.png',
        tags: ['图表', '工具']
      }
    ]
  },

  {
    cat: '视频剪辑',
    icon: '🎬',
    sites: [
      {
        name: '免费在线字幕工具集合',
        url: 'https://zm.i8k.tv',
        desc: '免费的在线字幕制作工具合集。',
        img: 'images/document_image_rId249.png',
        tags: ['字幕', '视频', '免费']
      }
    ]
  },

  {
    cat: '动画动效',
    icon: '✨',
    sites: [
      {
        name: 'LottieFiles · 开源动画库',
        url: 'https://lottiefiles.com/',
        desc: 'Lottie 开源动画库，海量免费动效资源下载。',
        img: 'images/document_image_rId251.png',
        tags: ['动效', 'Lottie', '开源']
      },
      {
        name: 'Lottie JSON 动画编辑器',
        url: 'https://lottieeditorx.cfd/',
        desc: '上传 JSON 动画可快速删除图层、修改颜色，即开即用。',
        img: 'images/document_image_rId254.png',
        tags: ['动效', 'Lottie', '编辑器']
      }
    ]
  },

  {
    cat: 'AI 工作流',
    icon: '🤖',
    sites: [
      {
        name: '通义 PPT 一键生成',
        url: 'https://tongyi.aliyun.com/efficiency/folders/0',
        desc: '阿里通义 AI 一键生成 PPT，支持论文大纲智能创作。',
        img: 'images/document_image_rId256.png',
        tags: ['AI', 'PPT', '阿里']
      },
      {
        name: 'Tripo · 图片生成3D建模',
        url: 'https://www.tripo3d.ai/app/my',
        desc: '图片生成白膜与 3D 建模，AI 驱动。',
        img: 'images/document_image_rId258.png',
        tags: ['AI', '3D', '建模']
      },
      {
        name: '腾讯混元 3D · 文字生成模型',
        url: 'https://3d.hunyuan.tencent.com/',
        desc: '腾讯混元 3D，文字一键生成 3D 模型。',
        img: 'images/document_image_rId260.png',
        tags: ['AI', '3D', '腾讯']
      },
      {
        name: '即梦 AI',
        url: 'https://jimeng.jianying.com/ai-tool/home',
        desc: '剪映出品 AI 创作平台，文生图、图生视频。',
        img: 'images/document_image_rId262.png',
        tags: ['AI', '生图', '视频']
      },
      {
        name: '可灵 AI · 文字生图',
        url: 'https://klingai.kuaishou.com/',
        desc: '快手出品，文字/图片生成高质量视频与图片。',
        img: 'images/document_image_rId264.png',
        tags: ['AI', '生图', '快手']
      },
      {
        name: 'Lovart AI · 一站式生图',
        url: 'https://www.lovart.ai/zh/home',
        desc: 'AI 一站式图像创作平台，高质量出图。',
        img: 'images/document_image_rId266.png',
        tags: ['AI', '生图']
      },
      {
        name: '字节 AI 协作平台 AnyGen',
        url: 'https://www.anygen.io/home',
        desc: '字节跳动 AI 协作平台，多模态创作。',
        img: 'images/document_image_rId268.png',
        tags: ['AI', '字节', '协作']
      },
      {
        name: 'Google AI Studio · 沉浸式编程',
        url: 'https://aistudio.google.com/apps',
        desc: 'Google AI Studio，Gemini 模型沉浸式编程创作。',
        img: 'images/document_image_rId270.png',
        tags: ['AI', 'Google', 'Gemini']
      },
      {
        name: '扣子空间 · 写作网页编程',
        url: 'https://www.coze.cn/task/7605131665169744162',
        desc: '字节扣子 AI 空间，写作、网页、编程辅助。',
        img: 'images/document_image_rId272.png',
        tags: ['AI', '扣子', '编程']
      },
      {
        name: 'DeepSeek · 最火对话模型',
        url: 'https://chat.deepseek.com/',
        desc: '国内最火 AI 对话模型，推理能力强大。',
        img: 'images/document_image_rId274.png',
        tags: ['AI', '对话', 'DeepSeek']
      },
      {
        name: '绘蛙 · 模特一键试衣',
        url: 'https://www.ihuiwa.com/workspace/ai-image/flat-lay',
        desc: 'AI 衣服模特一键上身试衣，电商必备。',
        img: 'images/document_image_rId276.png',
        tags: ['AI', '电商', '试衣']
      },
      {
        name: 'Gemini 2.0 Flash · 图片处理',
        url: 'https://deepmind.google/technologies/gemini/flash/',
        desc: '谷歌最新 Gemini 2.0 Flash 模型，图片处理神器。',
        img: 'images/document_image_rId278.png',
        tags: ['AI', 'Google', '图片']
      },
      {
        name: 'anything.to.design · 各种格式转Figma',
        url: 'https://anything.to.design/',
        desc: '支持从网页到各专业设计软件文件格式导入 Figma。',
        img: 'images/document_image_rId281.png',
        tags: ['Figma', '格式转换']
      },
      {
        name: 'Raphael · 免费不限量AI生图',
        url: 'https://raphael.app/zh',
        desc: '免费 AI 图像生成器，Flux.1 Dev 驱动，无需登录无限生成，可商用。',
        img: 'images/document_image_rId283.png',
        tags: ['AI', '生图', '免费']
      },
      {
        name: 'AI生成图像提示词 · Kimi',
        url: 'https://kimi.moonshot.cn/',
        desc: 'Kimi AI 辅助生成高质量图像提示词。',
        img: 'images/document_image_rId286.png',
        tags: ['AI', '提示词']
      },
      {
        name: 'Grok 3 · AI创意脚本生成',
        url: 'https://x.ai/',
        desc: 'xAI 出品 Grok 3 模型，生成创意脚本与内容。',
        img: 'images/document_image_rId288.png',
        tags: ['AI', 'Grok', '脚本']
      },
      {
        name: 'AIShort · AI高效提示词',
        url: 'https://www.aishort.top/',
        desc: 'AI 高效使用提示词合集，提升 AI 使用效率。',
        img: 'images/document_image_rId290.png',
        tags: ['AI', '提示词']
      },
      {
        name: 'Reversely.ai · AI识图搜索',
        url: 'https://www.reversely.ai/',
        desc: '以图搜图工具，人脸识别和视频图片匹配技术强大。',
        img: 'images/document_image_rId292.png',
        tags: ['AI', '以图搜图']
      },
      {
        name: 'Atypica · AI生成研究报告',
        url: 'https://atypica.musedam.cc/',
        desc: '提出商业研究问题，AI 长推理给出详尽研究报告，可做用户调研。',
        img: 'images/document_image_rId295.png',
        tags: ['AI', '研报', '用户调研']
      },
      {
        name: 'OpenCode · AI模型工具',
        url: 'https://opencode.ai/download',
        desc: 'AI 模型工具，支持终端与客户端使用。',
        img: 'images/document_image_rId298.png',
        tags: ['AI', '开发', '工具']
      },
      {
        name: 'PackyCode · 模型中转站',
        url: 'https://codex.packycode.com/dashboard',
        desc: 'AI 模型中转站，多模型接口管理。',
        img: 'images/document_image_rId300.png',
        tags: ['AI', '模型', '中转']
      },
      {
        name: 'CC Switch',
        url: 'https://github.com/farion1231/cc-switch',
        desc: 'CC Switch 开源工具项目。',
        img: 'images/document_image_rId302.png',
        tags: ['开源', '工具']
      }
    ]
  },

  {
    cat: 'Figma 插件',
    icon: '🖼️',
    sites: [
      {
        name: 'Ultimate GIF Maker · Figma插件',
        url: 'https://www.figma.com/community/plugin/1435053239583953744/ultimate-gif-maker-free-unlimited-exports',
        desc: '一体化 GIF 制作插件，导入序列帧即可导出 GIF，免费无限次。',
        img: 'images/document_image_rId304.png',
        tags: ['Figma', 'GIF', '免费']
      },
      {
        name: 'Free Vectorizer · Figma图片转矢量',
        url: 'https://www.figma.com/community/plugin/1526280907441235581/free-vectorizer-image-tracer',
        desc: '免费图片转矢量化 Figma 插件，位图转可编辑矢量图。',
        img: 'images/document_image_rId306.png',
        tags: ['Figma', '矢量化', '免费']
      }
    ]
  },

  {
    cat: 'AI提示词图库',
    icon: '🎯',
    sites: [
      {
        name: 'AIART.PICS',
        url: 'https://aiart.pics/',
        desc: 'AI 生图作品展示与提示词收集站。',
        img: 'images/document_image_rId308.png',
        tags: ['AI', '提示词', '图库']
      },
      {
        name: 'OpenNana · 提示词图库',
        url: 'https://opennana.com/awesome-prompt-gallery/',
        desc: 'OpenNana 提示词图库，优质 AI 生图案例。',
        img: 'images/document_image_rId310.png',
        tags: ['AI', '提示词']
      },
      {
        name: 'BestPromptClub',
        url: 'https://www.bestpromptclub.com/',
        desc: '最佳提示词俱乐部，高质量 AI 图片提示词合集。',
        img: 'images/document_image_rId312.png',
        tags: ['AI', '提示词']
      },
      {
        name: 'Nano Banana 案例合集',
        url: 'https://ai.feishu.cn/wiki/S5nowuX3uiHXq4kNPb3c7cPpngh?table=tblJT29vyAEQmZzq&view=vewBBRuwm1',
        desc: 'Nano Banana AI 图片生成案例合集（飞书文档）。',
        img: 'images/document_image_rId314.png',
        tags: ['AI', 'Nano Banana', '案例']
      },
      {
        name: 'Nano Banana Pro · 官方提示词',
        url: 'https://nanobanana.lsshirtai.com/#',
        desc: 'Nano Banana Pro 官方 AI 图片生成提示词站。',
        img: 'images/document_image_rId316.png',
        tags: ['AI', 'Nano Banana', '提示词']
      },
      {
        name: 'Nano Banana 案例集 · GitHub',
        url: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images',
        desc: 'Nano Banana AI 出图案例集，GitHub 开源仓库。',
        img: 'images/document_image_rId318.png',
        tags: ['AI', 'GitHub', '开源']
      }
    ]
  },

  {
    cat: 'AI 模型',
    icon: '🧠',
    sites: [
      {
        name: '通义千问 · 阿里云百炼',
        url: 'https://www.aliyun.com/product/bailian',
        desc: '阿里云百炼大模型平台，通义千问系列模型 API 接入。',
        img: 'images/document_image_rId320.png',
        tags: ['AI模型', '阿里', 'API']
      },
      {
        name: "米醋API",
        url:  "https://www.openclaudecode.cn/",
        desc: "AI模型中转站",
        img:  "images/user/user_1773728950143.png",
        tags: ["模型","AI模型"],
      },
    ]
  },
];

// 统计
const totalSites = workResources.reduce((acc, cat) => acc + cat.sites.length, 0);
const totalCats  = workResources.length;
