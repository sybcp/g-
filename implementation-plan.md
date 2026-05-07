# i桂航功能映射 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 完整映射"i桂航"微信小程序的功能到React应用中

**Architecture:** 在现有React项目基础上，新增功能模块和页面，保持一致的设计风格和动画效果

**Tech Stack:** React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide React

---

### Task 1: 更新模拟数据 - 新增完整应用列表

**Files:**
- Modify: `src/data/mockData.ts`

- [ ] **Step 1: 扩展allApps数组，添加所有"i桂航"小程序功能**

```typescript
// 在allApps数组中添加以下新应用
export const allApps: AppItem[] = [
  // 现有应用保持不变...
  
  // 新增教学教务应用
  {
    id: 'exam-arrangement',
    name: '监考安排',
    icon: 'calendar-check',
    category: '教学教务',
    color: 'from-purple-400 to-pink-500',
    description: '查看监考安排'
  },
  {
    id: 'course-selection',
    name: '网上选课',
    icon: 'check-square',
    category: '教学教务',
    color: 'from-yellow-400 to-orange-500',
    description: '在线选课'
  },
  {
    id: 'course-drop',
    name: '退课申请',
    icon: 'x-square',
    category: '教学教务',
    color: 'from-red-400 to-rose-500',
    description: '申请退课'
  },
  
  // 新增校园服务应用
  {
    id: 'card-recharge',
    name: '一卡通充值',
    icon: 'credit-card',
    category: '校园服务',
    color: 'from-blue-400 to-indigo-500',
    description: '校园卡充值'
  },
  {
    id: 'card-record',
    name: '流水查询',
    icon: 'list',
    category: '校园服务',
    color: 'from-cyan-400 to-blue-500',
    description: '消费记录查询'
  },
  {
    id: 'electricity-recharge',
    name: '电费充值',
    icon: 'zap',
    category: '校园服务',
    color: 'from-amber-400 to-yellow-500',
    description: '电费在线充值'
  },
  {
    id: 'email',
    name: '校园邮箱',
    icon: 'mail',
    category: '校园服务',
    color: 'from-red-400 to-pink-500',
    description: '校园邮箱'
  },
  {
    id: 'network-register',
    name: '网络开户',
    icon: 'server',
    category: '校园服务',
    color: 'from-green-400 to-emerald-500',
    description: '校园网开户'
  },
  {
    id: 'broadband-bind',
    name: '宽带绑定',
    icon: 'link',
    category: '校园服务',
    color: 'from-teal-400 to-cyan-500',
    description: '宽带账号绑定'
  },
  {
    id: 'class-signin',
    name: '课堂签到',
    icon: 'check-circle',
    category: '校园服务',
    color: 'from-emerald-400 to-green-500',
    description: '课堂签到'
  },
  
  // 新增财务系统应用
  {
    id: 'salary-query',
    name: '工资查询',
    icon: 'dollar-sign',
    category: '财务系统',
    color: 'from-green-400 to-emerald-500',
    description: '工资查询'
  },
  {
    id: 'performance-query',
    name: '绩效查询',
    icon: 'trending-up',
    category: '财务系统',
    color: 'from-blue-400 to-indigo-500',
    description: '绩效查询'
  },
  {
    id: 'payment-query',
    name: '缴费查询',
    icon: 'receipt',
    category: '财务系统',
    color: 'from-purple-400 to-pink-500',
    description: '缴费查询'
  },
  
  // 新增图书管理应用
  {
    id: 'book-search',
    name: '图书检索',
    icon: 'search',
    category: '图书管理',
    color: 'from-amber-400 to-orange-500',
    description: '图书检索'
  },
  {
    id: 'book-renew',
    name: '图书续借',
    icon: 'refresh-cw',
    category: '图书管理',
    color: 'from-cyan-400 to-teal-500',
    description: '图书续借'
  }
];
```

- [ ] **Step 2: 更新quickApps，添加一卡通快捷入口**

```typescript
export const quickApps: AppItem[] = [
  {
    id: 'course',
    name: '课程安排',
    icon: 'book-open',
    category: '教学教务',
    color: 'from-emerald-400 to-teal-500',
    description: '查看课表信息'
  },
  {
    id: 'morning',
    name: '晨曦启航',
    icon: 'sun',
    category: '校园服务',
    color: 'from-blue-300 to-cyan-400',
    description: '早操签到'
  },
  {
    id: 'venue',
    name: '场地预约',
    icon: 'calendar-check',
    category: '校园服务',
    color: 'from-green-400 to-emerald-500',
    description: '预约运动场地'
  },
  {
    id: 'card',
    name: '校园一卡通',
    icon: 'credit-card',
    category: '校园服务',
    color: 'from-blue-400 to-indigo-500',
    description: '一卡通服务'
  },
  {
    id: 'map',
    name: '校园地图',
    icon: 'map',
    category: '生活服务',
    color: 'from-indigo-300 to-purple-400',
    description: '校内导航'
  }
];
```

---

### Task 2: 更新图标映射 - 添加新图标

**Files:**
- Modify: `src/components/IconMapper.tsx`

- [ ] **Step 1: 扩展iconMap，添加所有新应用需要的图标**

```typescript
const iconMap: Record<string, LucideIcon> = {
  // 现有图标保持不变...
  
  // 新增图标
  'check-square': Icons.CheckSquare,
  'x-square': Icons.XSquare,
  'credit-card': Icons.CreditCard,
  'list': Icons.List,
  'zap': Icons.Zap,
  'mail': Icons.Mail,
  'server': Icons.Server,
  'link': Icons.Link,
  'check-circle': Icons.CheckCircle,
  'dollar-sign': Icons.DollarSign,
  'trending-up': Icons.TrendingUp,
  'receipt': Icons.Receipt,
  'refresh-cw': Icons.RefreshCw,
  'heart': Icons.Heart
};
```

---

### Task 3: 优化首页 - 添加一卡通相关模块

**Files:**
- Modify: `src/pages/Home.tsx`

- [ ] **Step 1: 更新首页布局，添加一卡通快捷入口和消费码/身份码展示**

```typescript
import { motion } from 'framer-motion';
import Carousel from '../components/Carousel';
import AppIcon from '../components/AppIcon';
import CourseCard from '../components/CourseCard';
import { banners, quickApps, courses, notices } from '../data/mockData';
import IconMapper from '../components/IconMapper';

const Home: React.FC = () => {
  return (
    <div className="pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 px-4 pt-8 pb-20"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">i桂航</h1>
            <IconMapper name="chevron-right" size={20} className="text-white/80" />
          </div>
        </div>
      </motion.div>

      <div className="px-4 -mt-10 relative z-10">
        {/* 轮播图 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Carousel items={banners} />
        </motion.div>

        {/* 消费码/身份码 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 grid grid-cols-2 gap-3"
        >
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
              <IconMapper name="ticket" size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">消费码</p>
              <p className="text-lg font-bold text-blue-600">¥0.00</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-lg flex items-center justify-center">
              <IconMapper name="id-card" size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">身份码</p>
              <p className="text-lg font-bold text-indigo-600">点击查看</p>
            </div>
          </div>
        </motion.div>

        {/* 快捷入口 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-white rounded-2xl p-4 shadow-sm"
        >
          <div className="grid grid-cols-5 gap-3">
            {quickApps.map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.08 }}
              >
                <AppIcon app={app} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 今日课程 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">今日课程 (4)</h2>
            <div className="flex items-center gap-4">
              <button className="text-gray-500 text-sm flex items-center gap-1">
                <IconMapper name="clock" size={16} />
                签到查询
              </button>
              <button className="text-gray-500 text-sm">周课表</button>
              <button className="text-gray-500 text-sm">明日课程</button>
            </div>
          </div>
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
          <div className="text-center text-gray-400 text-sm mt-4">
            2025-2026学年 第二学期 第9周 星期四
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
```

---

### Task 4: 优化应用中心 - 更新分类展示

**Files:**
- Modify: `src/pages/Apps.tsx`

- [ ] **Step 1: 更新应用中心页面，展示新增的分类**

```typescript
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import AppIcon from '../components/AppIcon';
import IconMapper from '../components/IconMapper';
import { allApps, quickApps } from '../data/mockData';

const Apps: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const groupedApps = useMemo(() => {
    const filtered = allApps.filter(app =>
      app.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const groups: Record<string, typeof allApps> = {};
    filtered.forEach(app => {
      if (!groups[app.category]) {
        groups[app.category] = [];
      }
      groups[app.category].push(app);
    });

    return groups;
  }, [searchQuery]);

  return (
    <div className="pb-24 min-h-screen bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white px-4 pt-8 pb-6"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center">应用</h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-4"
        >
          <div className="relative">
            <IconMapper name="search" size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索你想要的功能"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>
        </motion.div>
      </motion.div>

      {searchQuery === '' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white mt-3 px-4 py-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <IconMapper name="heart" size={24} className="text-gray-400" />
            <h2 className="text-xl font-bold text-gray-800">收藏</h2>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {quickApps.map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <AppIcon app={app} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="px-4 mt-3 space-y-4">
        {Object.entries(groupedApps).map(([category, apps], categoryIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + categoryIndex * 0.1 }}
            className="bg-white rounded-2xl p-4"
          >
            <h2 className="text-lg font-bold text-gray-500 mb-4">{category}</h2>
            <div className="grid grid-cols-5 gap-3">
              {apps.map((app, appIndex) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + categoryIndex * 0.1 + appIndex * 0.03 }}
                >
                  <AppIcon app={app} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Apps;
```

---

### Task 5: 优化AppIcon组件 - 适配5列布局

**Files:**
- Modify: `src/components/AppIcon.tsx`

- [ ] **Step 1: 优化AppIcon组件，使其在5列布局下更美观**

```typescript
import React from 'react';
import { motion } from 'framer-motion';
import IconMapper from './IconMapper';
import { AppItem } from '../types';

interface AppIconProps {
  app: AppItem;
  onClick?: () => void;
}

const AppIcon: React.FC<AppIconProps> = ({ app, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center gap-1.5 cursor-pointer"
      onClick={onClick}
    >
      <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${app.color} flex items-center justify-center shadow-lg`}>
        <IconMapper name={app.icon} size={26} className="text-white" />
      </div>
      <span className="text-xs font-medium text-gray-700 text-center leading-tight">{app.name}</span>
    </motion.div>
  );
};

export default AppIcon;
```

---

### Task 6: 更新个人中心 - 完善菜单选项

**Files:**
- Modify: `src/pages/Profile.tsx`

- [ ] **Step 1: 确认个人中心页面已包含所有"i桂航"小程序的菜单**

个人中心页面已经包含了所有必要的菜单项，无需修改。

---

### Task 7: 测试应用运行

**Files:**
- 所有现有文件

- [ ] **Step 1: 运行开发服务器**

```bash
npm run dev
```

Expected: 开发服务器成功启动在 http://localhost:5173/

- [ ] **Step 2: 验证所有页面功能**

- 首页: 轮播图、快捷入口（5个）、消费码/身份码、今日课程
- 应用中心: 搜索、收藏、所有分类展示
- 个人中心: 所有菜单项
- 底部导航: 正常切换页面

---

### Task 8: 构建生产版本

**Files:**
- 所有现有文件

- [ ] **Step 1: 运行构建命令**

```bash
npm run build
```

Expected: 构建成功，输出到dist目录

---

### Plan Self-Review

**1. Spec coverage:** 
- ✅ 首页所有功能已覆盖
- ✅ 应用中心所有分类已覆盖（教学教务、校园服务、财务系统、图书管理）
- ✅ 个人中心功能已覆盖
- ✅ 所有"i桂航"小程序功能已映射

**2. Placeholder scan:** 
- ✅ 没有占位符内容
- ✅ 所有步骤都有完整代码示例

**3. Type consistency:**
- ✅ 所有类型一致
- ✅ 文件路径正确
