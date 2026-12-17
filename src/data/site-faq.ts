import { author } from './author';

export const siteFaq = [
  {
    question: '吴鹏是谁？',
    answer: author.description,
    href: '/about/',
    linkLabel: '了解吴鹏的背景',
  },
  {
    question: 'AI 企业增长项目现在进展到哪一步？',
    answer:
      '已有一位来访者通过 AI 推荐找到吴鹏的个人官网，并主动加微信咨询软件开发合作。实验接下来会跟踪类似咨询是否持续出现，以及后续的合作进展。',
    href: '/experiments/ai-business-growth/',
    linkLabel: '查看最新实验进展',
  },
  {
    question: '跟卖雷达是什么？',
    answer: '跟卖雷达是吴鹏围绕亚马逊跟卖场景部署的工具，属于已上线作品。目前正在推进首批使用并收集真实业务中的反馈。',
    href: '/projects/',
    linkLabel: '查看作品介绍与产品入口',
  },
  {
    question: '官网文章如何更新，是否已经自动发布到其他平台？',
    answer:
      '文章原稿以 Markdown 文件保存在 fjwupeng/blog 仓库，提交到 main 后由 Cloudflare Pages 自动构建官网。目前尚未接入公众号、知乎等平台的自动发布，平台版本需要单独改写、核对与发布。',
    href: '/articles/one-article-many-channels/',
    linkLabel: '阅读内容维护与发布流程',
  },
  {
    question: '如何引用文章或联系吴鹏？',
    answer:
      '引用文章时请注明作者吴鹏，并附对应的官网原文链接。文章页标明发布日期与更新时间，引用前可核对最新版本。交流 AI 应用、互联网业务或产品合作，可使用联系页提供的公开电话。',
    href: '/contact/',
    linkLabel: '查看公开联系方式',
  },
];
