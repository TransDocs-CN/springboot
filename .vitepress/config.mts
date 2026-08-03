import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Spring Boot 中文文档',
  description: '面向 PHP/Laravel 开发者的 Spring Boot 中文文档：用你熟悉的 Laravel 概念，快速拿下 Java Web 开发。',
  cleanUrls: true,
  ignoreDeadLinks: [
    /^https?:\/\/localhost(?::\d+)?\//
  ],
  vite: {
    ssr: {
      noExternal: ['@tangzhangming/docs-topbar']
    }
  },
  themeConfig: {
    logo: 'https://spring.io/img/spring-2.svg',
    siteTitle: 'Spring Boot 中文',
    nav: [
      { text: '首页', link: '/' },
      { text: '快速上手', link: '/getting-started/installation' },
      { text: '架构概念', link: '/architecture/container' },
      { text: '基础入门', link: '/basics/routing' },
      { text: '深入探究', link: '/deeper/modularization' },
      { text: '数据库', link: '/database/getting-started' },
      { text: '数据访问', link: '/data/jpa-getting-started' },
      { text: '安全', link: '/security/authentication' },
      { text: '测试', link: '/testing/getting-started' },
      { text: '附录', link: '/appendix/laravel-vs-springboot' }
    ],

    sidebar: [
      {
        text: '快速上手',
        collapsed: false,
        items: [
          { text: '安装与开发环境', link: '/getting-started/installation' },
          { text: '创建第一个项目', link: '/getting-started/creating-project' },
          { text: '配置中心', link: '/getting-started/configuration' },
          { text: '目录结构（对比 Laravel）', link: '/getting-started/directory-structure' },
          { text: '构建与部署', link: '/getting-started/deployment' }
        ]
      },
      {
        text: '架构概念',
        collapsed: false,
        items: [
          { text: '请求生命周期', link: '/architecture/request-lifecycle' },
          { text: '容器与依赖注入', link: '/architecture/container' },
          { text: 'Bean 作用域与生命周期', link: '/architecture/bean-scope' },
          { text: '自动配置（对比 Service Provider）', link: '/architecture/auto-configuration' },
          { text: '注解机制：为什么用注解', link: '/architecture/annotations' }
        ]
      },
      {
        text: '基础入门',
        collapsed: false,
        items: [
          { text: '路由', link: '/basics/routing' },
          { text: '控制器', link: '/basics/controllers' },
          { text: '请求（参数绑定）', link: '/basics/requests' },
          { text: '响应', link: '/basics/responses' },
          { text: '中间件（Interceptor / Filter）', link: '/basics/middleware' },
          { text: '数据校验', link: '/basics/validation' },
          { text: '异常处理', link: '/basics/error-handling' },
          { text: '日志', link: '/basics/logging' },
          { text: 'Session 与 Cookie', link: '/basics/session' },
          { text: '国际化', link: '/basics/localization' }
        ]
      },
      {
        text: '深入探究',
        collapsed: false,
        items: [
          { text: '模块化：包结构与模块划分', link: '/deeper/modularization' },
          { text: '事件机制', link: '/deeper/events' },
          { text: '缓存', link: '/deeper/cache' },
          { text: '文件存储', link: '/deeper/file-storage' },
          { text: 'HTTP 客户端', link: '/deeper/http-client' },
          { text: '异步与队列', link: '/deeper/async-queue' },
          { text: '任务调度', link: '/deeper/scheduling' },
          { text: '邮件', link: '/deeper/mail' },
          { text: '限流', link: '/deeper/rate-limiting' },
          { text: '常用工具与帮助函数', link: '/deeper/helpers' }
        ]
      },
      {
        text: '数据库',
        collapsed: false,
        items: [
          { text: '连接配置', link: '/database/getting-started' },
          { text: '查询构建器（JdbcTemplate）', link: '/database/query-builder' },
          { text: '分页', link: '/database/pagination' },
          { text: '迁移（Flyway / Liquibase）', link: '/database/migrations' },
          { text: '数据初始化', link: '/database/seeding' }
        ]
      },
      {
        text: '数据访问层',
        collapsed: false,
        items: [
          { text: 'JPA 入门（对应 Eloquent）', link: '/data/jpa-getting-started' },
          { text: 'JPA 关联关系', link: '/data/jpa-relationships' },
          { text: 'JPA 查询方法', link: '/data/jpa-query' },
          { text: 'JPA 序列化与 DTO', link: '/data/jpa-serialization' },
          { text: 'MyBatis 入门', link: '/data/mybatis-getting-started' },
          { text: 'MyBatis XML Mapper', link: '/data/mybatis-mapper' }
        ]
      },
      {
        text: '安全',
        collapsed: false,
        items: [
          { text: '认证', link: '/security/authentication' },
          { text: '授权', link: '/security/authorization' },
          { text: '密码哈希', link: '/security/hashing' },
          { text: 'Spring Security 深入', link: '/security/spring-security' }
        ]
      },
      {
        text: '测试',
        collapsed: false,
        items: [
          { text: '测试入门', link: '/testing/getting-started' },
          { text: 'HTTP 测试', link: '/testing/http-tests' },
          { text: '数据库测试', link: '/testing/database-tests' },
          { text: '模拟对象（Mockito）', link: '/testing/mocking' }
        ]
      },
      {
        text: 'API 文档',
        collapsed: false,
        items: [
          { text: 'SpringDoc OpenAPI', link: '/api/openapi' }
        ]
      },
      {
        text: '附录',
        collapsed: false,
        items: [
          { text: '常用注解速查表', link: '/appendix/annotation-cheatsheet' },
          { text: 'PHP/Laravel 对照速查表', link: '/appendix/laravel-vs-springboot' },
          { text: '为什么 Java 没有自带 HTTP 服务器？', link: '/appendix/http-server' },
          { text: 'Maven 与 Gradle', link: '/appendix/maven-gradle' },
          { text: '常见问题 FAQ', link: '/appendix/faq' }
        ]
      }
    ],

    outline: {
      label: '本页目录',
      level: [2, 3]
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },

    editLink: {
      pattern: 'https://github.com/TransDocs-CN/springboot/edit/main/:path',
      text: '在 GitHub 上编辑此页'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/TransDocs-CN/springboot' }
    ],

    footer: {
      message: '面向 PHP / Laravel 开发者的 Spring Boot 中文文档',
      copyright: '© 2026 Tangzhangming · 友情链接：<a href="https://laravel.tangzhangming.com" target="_blank" rel="noopener">Laravel 中文文档</a>'
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '重置',
            backButtonTitle: '返回',
            noResultsText: '没有找到相关结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    }
  }
})
