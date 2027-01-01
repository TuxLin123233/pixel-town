/* 委托大厅的静态委托单 + 进度存储。
   文案规则见 DESIGN.md「文案口吻：委托怎么写」：第一人称、像熟人说话、
   最多两句、约束不进台词只放标签（size/colors 在结构字段里）。 */
export const COMMISSIONS = [
  {
    id: 'c01', client: '老渡', role: '顶楼温室管理员', avatar: '渡',
    line: '温室里最后那批花早没了，我老梦见它。能帮我画一株吗？颜色对就行。',
    size: 16, colors: 4, star: 120, pixel: 2, time: '今天',
  },
  {
    id: 'c02', client: '信使', role: '站务', avatar: '信',
    line: '大厅东墙空着一块，挂张站徽吧。别太正经，画得像我一点也行。',
    size: 32, colors: 6, star: 160, pixel: 2, time: '今天',
  },
  {
    id: 'c03', client: '阿潮', role: '维修工', avatar: '潮',
    line: '我的焊机昨天彻底不亮了。它跟我十四年，给我画张像吧。',
    size: 32, colors: 8, star: 140, pixel: 1, time: '昨天',
  },
  {
    id: 'c04', client: '水母族群', role: '站底住户', avatar: '潮',
    line: '我们看不见彼此，只听得见。那首歌，你能画出来吗？',
    size: 16, colors: 6, star: 180, pixel: 3, time: '昨天',
  },
  {
    id: 'c05', client: '小满', role: '跑船的', avatar: '满',
    line: '我跑的那条线从没下过雨。听说雨是一根一根往下掉的，真的假的？',
    size: 16, colors: 4, star: 100, pixel: 1, time: '本周',
  },
]

export const commKey = (uid) => 'comm:' + uid

export function readProgress(raw) {
  try {
    const p = JSON.parse(raw || '{}')
    return {
      done: Array.isArray(p.done) ? p.done.filter((x) => typeof x === 'string') : [],
      active: typeof p.active === 'string' ? p.active : '',
    }
  } catch {
    return { done: [], active: '' }
  }
}
